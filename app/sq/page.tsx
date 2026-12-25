import { LocaleLanding } from "@/components/ui/LocaleLanding";
import { landing } from "@/content/landing";
import { homeLanguages, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: landing.sq.metaTitle,
  description: landing.sq.metaDescription,
  path: "/sq",
  locale: "sq",
  languages: homeLanguages,
});

export default function Page() {
  return <LocaleLanding locale="sq" />;
}
