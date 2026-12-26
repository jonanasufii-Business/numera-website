import { WalkthroughPage } from "@/components/ui/WalkthroughPage";
import { walkthrough } from "@/content/walkthrough";
import { pageMetadata, walkthroughLanguages } from "@/lib/seo";

export const metadata = pageMetadata({
  title: walkthrough.mk.metaTitle,
  description: walkthrough.mk.metaDescription,
  path: walkthrough.mk.path,
  locale: "mk",
  languages: walkthroughLanguages,
});

export default function Page() {
  return <WalkthroughPage locale="mk" />;
}
