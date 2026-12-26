"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { liveDemoPath, liveDemoUrl } from "@/lib/config";
import { t } from "@/lib/i18n";
import { localeWalkthrough } from "@/lib/seo";
import { mainNav } from "@/lib/site";
import { LanguageLinks } from "./LanguageLinks";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  // On the Albanian and Macedonian pages, the demo and the booking form stay in that language.
  const locale = pathname.match(/^\/(sq|mk)(?=\/|$)/)?.[1] as "sq" | "mk" | undefined;
  const demoHref = locale ? liveDemoUrl[locale] : liveDemoPath;

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);

  return (
    <header className={styles.header} data-scrolled={scrolled || open}>
      <div className={`container ${styles.bar}`}>
        <Logo height={36} priority className={styles.logo} />

        <nav aria-label={t.nav.primary} className={styles.desktopNav}>
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <LanguageLinks short className={styles.languages} current={pathname} />
          <a href={demoHref} className="btn btn--small">
            {t.nav.liveDemo}
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
          <span className={styles.toggleIcon} aria-hidden="true" data-open={open} />
        </button>
      </div>

      <div id="mobile-menu" className={styles.mobile} data-open={open} hidden={!open}>
        <nav aria-label={t.nav.primary}>
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageLinks className={styles.mobileLanguages} current={pathname} onNavigate={() => setOpen(false)} />
        <div className={styles.mobileActions}>
          <a href={demoHref} className="btn">
            {t.nav.liveDemo}
          </a>
          <Link href={localeWalkthrough[locale ?? "en"]} className="btn btn--secondary" onClick={() => setOpen(false)}>
            {t.nav.bookWalkthrough}
          </Link>
        </div>
      </div>
    </header>
  );
}
