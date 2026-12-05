import type { Metadata } from "next";
import HomePage from "@/features/home/components/HomePage";
import { getLocalizedPageMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = getLocalizedPageMetadata("en", "home");

export default function DefaultHomePage() {
  return <HomePage />;
}
