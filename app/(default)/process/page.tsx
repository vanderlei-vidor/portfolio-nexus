import type { Metadata } from "next";
import ProcessExperience from "@/features/process/components/ProcessExperience";
import { getLocalizedPageMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = getLocalizedPageMetadata("en", "process");

export default function DefaultProcessPage() {
  return <ProcessExperience />;
}
