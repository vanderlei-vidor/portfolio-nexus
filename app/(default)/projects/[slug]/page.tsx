import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedProjectView from "@/features/projects/components/LocalizedProjectView";
import { getProjectBySlug, projectsList } from "@/features/projects/registry";
import { getLocalizedProjectMetadata } from "@/shared/seo/metadata";

interface DefaultProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsList.map((project) => ({
    slug: project.slug,
  }));
}

export default async function DefaultProjectPage({ params }: DefaultProjectPageProps) {
  const { slug } = await params;

  return <LocalizedProjectView slug={slug} locale="en" prefixLocaleRoutes={false} />;
}

export async function generateMetadata({ params }: DefaultProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return getLocalizedProjectMetadata("en", project);
}
