import styles from "./pages.module.css";

export function PageHeader({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <header className={styles.pageHeader}>
      <div className="container">
        <h1 className={`display-1 ${styles.pageTitle}`}>{title}</h1>
        {lead && <p className={`lead ${styles.pageLead}`}>{lead}</p>}
        {children}
      </div>
    </header>
  );
}
