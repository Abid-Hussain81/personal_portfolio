import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviceLandings } from "@/data/service-landings";
import { createMetadata } from "@/lib/metadata";
import { serviceLandingContent, type ServiceLandingContent } from "../landing-content";
import { ServiceLandingPage } from "../service-landing-page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceLandings.map(({ slug }) => ({ slug }));
}

async function resolveService(params: Props["params"]) {
  const { slug } = await params;
  const service = serviceLandings.find((landing) => landing.slug === slug);
  if (!service) notFound();
  const content: ServiceLandingContent = serviceLandingContent[service.slug];
  return { service, content };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, content } = await resolveService(params);
  return createMetadata({
    title: content.seoTitle ?? service.title,
    description: content.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { service, content } = await resolveService(params);
  return <ServiceLandingPage service={service} content={content} />;
}
