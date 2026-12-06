import Image from "next/image";
import { t } from "@/lib/i18n";
import styles from "./product.module.css";

type Props = {
  title: string;
  crumb?: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Label for assistive tech describing what the preview shows. */
  label?: string;
};

/**
 * Window used for every illustrative product preview.
 * Always carries the "Illustrative data" flag so demo content is never
 * mistaken for real customer records.
 */
export function AppFrame({ title, crumb, children, className, bodyClassName, label }: Props) {
  return (
    <figure
      className={`${styles.frame} ${className ?? ""}`}
      aria-label={label ?? `${title} — illustrative product preview`}
      style={{ margin: 0 }}
    >
      <div className={styles.frameBar}>
        <Image src="/brand/numera-mark.png" alt="" width={22} height={22} className={styles.frameMark} />
        <div className={styles.frameTitle}>
          {crumb && <span className={styles.frameCrumb}>{crumb} / </span>}
          {title}
        </div>
        <span className={`demo-flag ${styles.frameFlag}`}>{t.demo.illustrative}</span>
      </div>
      <div className={`${styles.frameBody} ${bodyClassName ?? ""}`}>{children}</div>
    </figure>
  );
}
