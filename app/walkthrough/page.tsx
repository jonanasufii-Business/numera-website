import { WalkthroughPage } from "@/components/ui/WalkthroughPage";
import { walkthrough } from "@/content/walkthrough";
import { pageMetadata, walkthroughLanguages } from "@/lib/seo";

export const metadata = pageMetadata({
  title: walkthrough.en.metaTitle,
  description: walkthrough.en.metaDescription,
  path: walkthrough.en.path,
  locale: "en",
  languages: walkthroughLanguages,
});

export default function Page() {
  return <WalkthroughPage locale="en" />;
}
