import { z } from "zod";

export const auditRoles = [
  "Business Owner",
  "In-House Team",
  "Digital Agency / Partner",
  "Hotel / Resort Owner",
  "Travel-Tech Company",
  "Other",
] as const;

const invalidWebsite = "Enter a valid website URL, such as example.com.";
const websiteHostname = /^(?:[\da-z](?:[\da-z-]*[\da-z])?\.)+[\da-z](?:[\da-z-]*[\da-z])?\.?$/i;

export const auditFormSchema = z.object({
  website: z.string().trim().min(1, "Enter your website URL.").max(2048).transform((value, context) => {
    const address = /^[a-z][\da-z+.-]*:\/\//i.test(value) ? value : `https://${value}`;
    let url: URL | undefined;
    try {
      url = new URL(address);
    } catch {
      // Use the field's validation message when parsing fails.
    }

    if (
      url && (url.protocol === "https:" || url.protocol === "http:") &&
      !url.username && !url.password && websiteHostname.test(url.hostname) &&
      !value.startsWith("/") && !/[\s\\<>]/u.test(value)
    ) {
      return url.href;
    }

    context.addIssue({ code: z.ZodIssueCode.custom, message: invalidWebsite });
    return z.NEVER;
  }),
  email: z.string().trim().max(254).email("Enter a valid work email address."),
  role: z.enum(auditRoles).or(z.literal("")).optional(),
  _gotcha: z.string().optional(),
});
