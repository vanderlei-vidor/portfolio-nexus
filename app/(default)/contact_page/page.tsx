import { permanentRedirect } from "next/navigation";

export default function LegacyContactRedirectPage() {
  permanentRedirect("/contact");
}
