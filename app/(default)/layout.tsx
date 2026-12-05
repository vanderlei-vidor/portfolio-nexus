import type { Metadata } from "next";
import RootDocument from "@/shared/layout/RootDocument";
import { getLocalizedRootMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = getLocalizedRootMetadata("en");

export default function DefaultRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RootDocument locale="en" routePrefixMode="unprefixed">
      {children}
    </RootDocument>
  );
}
