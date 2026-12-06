import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { auditFormSchema } from "@/lib/audit-form";

const ContactSchema = z.object({
  type: z.literal("project").optional(),
  name: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message cannot be empty"),
  _gotcha: z.string().optional(),
});

const AuditSchema = auditFormSchema.extend({ type: z.literal("audit") });

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const parseResult = body && typeof body === "object" && "type" in body && body.type === "audit"
    ? AuditSchema.safeParse(body)
    : ContactSchema.safeParse(body);
  if (!parseResult.success) {
    return NextResponse.json({ error: "Invalid input", details: parseResult.error.format() }, { status: 400 });
  }
  const submission = parseResult.data;

  // Honeypot check – if filled, silently succeed
  if (submission._gotcha) return NextResponse.json({ ok: true }, { status: 200 });

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return NextResponse.json({ error: "Message delivery is temporarily unavailable." }, { status: 503 });
  }


  // Nodemailer transport (Gmail SMTP)
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const submittedAt = new Date().toISOString();
  const content = submission.type === "audit"
    ? {
      subject: "New Free Website Audit Request",
      text: [
        `New website audit request (${submittedAt})`,
        "",
        `Website: ${submission.website}`,
        `Work email: ${submission.email}`,
        ...(submission.role ? [`Role: ${submission.role}`] : []),
      ].join("\n"),
    }
    : {
      subject: "New Portfolio Contact Form Submission",
      text: `New contact form submission (${submittedAt}):\n\nName: ${submission.name}\nEmail: ${submission.email}\nSubject: ${submission.subject}\nMessage:\n${submission.message}\n`,
    };

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: submission.email,
    ...content,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
