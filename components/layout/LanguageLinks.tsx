import Link from "next/link";
import { localeNames, publishedLocales, t } from "@/lib/i18n";
import { localeHome } from "@/lib/seo";

type Props = { className?: string; onNavigate?: () => void; current?: string; short?: boolean };

/** Links to the homepage in each language. `short` shows EN, SQ, MK. */
export function LanguageLinks({ className, onNavigate, current, short }: Props) {
  return (
    <nav aria-label={t.footer.languages} className={className}>
      {publishedLocales.map((locale) => (
        <Link
          key={locale}
          href={localeHome[locale]}
          hrefLang={locale}
          lang={locale}
          aria-current={current === localeHome[locale] ? "page" : undefined}
          aria-label={short ? localeNames[locale] : undefined}
          onClick={onNavigate}
        >
          {short ? locale.toUpperCase() : localeNames[locale]}
        </Link>
      ))}
    </nav>
  );
}
