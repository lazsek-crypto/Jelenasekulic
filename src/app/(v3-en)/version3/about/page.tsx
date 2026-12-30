import { V3About } from "@/components/version3/about";
import { v3Metadata } from "@/components/version3/document";
import { dictionaries } from "@/lib/i18n";

export const metadata = v3Metadata("en", { title: dictionaries.en.nav.about });

export default function Page() {
  return <V3About locale="en" />;
}
