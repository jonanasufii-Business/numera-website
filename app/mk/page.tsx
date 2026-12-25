import { LocaleLanding } from "@/components/ui/LocaleLanding";
import { landing } from "@/content/landing";
import { homeLanguages, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: landing.mk.metaTitle,
  description: landing.mk.metaDescription,
  path: "/mk",
  locale: "mk",
  languages: homeLanguages,
});

export default function Page() {
  return <LocaleLanding locale="mk" />;
}
