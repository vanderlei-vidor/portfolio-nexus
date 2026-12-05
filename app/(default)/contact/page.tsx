import type { Metadata } from "next";
import ContactPage from "@/features/home/components/contact_page";
import { getLocalizedPageMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = getLocalizedPageMetadata("en", "contact");

export default function DefaultContactPage() {
  return <ContactPage />;
}
