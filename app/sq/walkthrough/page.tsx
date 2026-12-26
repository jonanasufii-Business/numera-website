import { WalkthroughPage } from "@/components/ui/WalkthroughPage";
import { walkthrough } from "@/content/walkthrough";
import { pageMetadata, walkthroughLanguages } from "@/lib/seo";

export const metadata = pageMetadata({
  title: walkthrough.sq.metaTitle,
  description: walkthrough.sq.metaDescription,
  path: walkthrough.sq.path,
  locale: "sq",
  languages: walkthroughLanguages,
});

export default function Page() {
  return <WalkthroughPage locale="sq" />;
}
