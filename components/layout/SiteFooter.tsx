import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { t } from "@/lib/i18n";
import { footerNav } from "@/lib/site";
import { LanguageLinks } from "./LanguageLinks";
import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo height={30} />
          <p>{t.footer.tagline}</p>
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title} className={styles.col}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((link) =>
                "external" in link && link.external ? (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
        ))}
      </div>
      <div className={`container ${styles.base}`}>
        <p>© {year} Numera</p>
        <LanguageLinks className={styles.languages} />
      </div>
    </footer>
  );
}
