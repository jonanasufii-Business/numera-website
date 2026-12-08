import {
  Bell,
  Boxes,
  ChartColumn,
  ChartLine,
  ChevronDown,
  CreditCard,
  FileText,
  Globe,
  Handshake,
  LayoutDashboard,
  LogOut,
  NotebookPen,
  PackageSearch,
  PanelLeft,
  Plus,
  Receipt,
  Search,
  Settings,
  Shield,
  Tags,
  Truck,
  Users,
  Wallet,
  CalendarDays,
  Database,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { t } from "@/lib/i18n";
import styles from "./appwindow.module.css";

/**
 * A faithful, simplified replica of the Numera application's layout
 * (sidebar + top bar + page), restyled in the website's palette.
 * All content shown inside is illustrative demo data.
 */

export type NavKey =
  | "dashboard"
  | "operational"
  | "products"
  | "price-list"
  | "smart-ordering"
  | "suppliers"
  | "clients"
  | "deliveries"
  | "invoices"
  | "payments"
  | "expenses"
  | "reports";

const NAV: Array<{ key: NavKey | "data" | "notes" | "settings" | "users"; label: string; Icon: LucideIcon; group?: boolean }> = [
  { key: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { key: "operational", label: "Operational overview", Icon: ChartColumn },
  { key: "data", label: "Data sources", Icon: Database },
  { key: "products", label: "Products", Icon: Boxes },
  { key: "price-list", label: "Price list", Icon: Tags },
  { key: "smart-ordering", label: "Smart ordering", Icon: PackageSearch },
  { key: "suppliers", label: "Suppliers", Icon: Handshake, group: true },
  { key: "clients", label: "Clients", Icon: Users, group: true },
  { key: "deliveries", label: "Order deliveries", Icon: Truck },
  { key: "invoices", label: "Invoices", Icon: Receipt },
  { key: "payments", label: "Payments", Icon: CreditCard },
  { key: "expenses", label: "Expenses", Icon: Wallet },
  { key: "notes", label: "Notes", Icon: NotebookPen },
  { key: "settings", label: "Settings", Icon: Settings },
  { key: "reports", label: "Financial reports", Icon: ChartLine },
  { key: "users", label: "Users", Icon: Shield },
];

export function AppWindow({
  active,
  title,
  subtitle,
  action,
  children,
  className,
}: {
  active: NavKey;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={`${styles.window} ${className ?? ""}`} aria-label={`${title}: illustrative preview of the Numera app`}>
      <aside className={styles.sidebar} aria-hidden="true">
        <div className={styles.brand}>
          <Image src="/brand/numera-wordmark.png" alt="" width={82} height={30} />
        </div>
        <ul>
          {NAV.map(({ key, label, Icon, group }) => (
            <li key={key} data-active={key === active}>
              <Icon size={13} strokeWidth={1.8} />
              <span>{label}</span>
              {group && <ChevronDown size={11} className={styles.chev} />}
            </li>
          ))}
        </ul>
      </aside>

      <div className={styles.main}>
        <div className={styles.topbar} aria-hidden="true">
          <PanelLeft size={14} className={styles.muted} />
          <span className="demo-flag">{t.demo.illustrative}</span>
          <div className={styles.topRight}>
            <Search size={14} className={styles.muted} />
            <span className={styles.bell}>
              <Bell size={14} className={styles.muted} />
              <i>9+</i>
            </span>
            <span className={styles.chip}>
              <CalendarDays size={12} /> This month <ChevronDown size={11} />
            </span>
            <span className={styles.chip}>
              <Globe size={12} /> EN
            </span>
            <span className={`${styles.chip} ${styles.hideSm}`}>
              <FileText size={12} /> New delivery note
            </span>
            <span className={styles.primary}>
              <Plus size={12} /> New invoice
            </span>
            <LogOut size={14} className={`${styles.muted} ${styles.hideSm}`} />
          </div>
        </div>

        <div className={styles.page}>
          <div className={styles.pageHead}>
            <div>
              <div className={styles.pageTitle}>{title}</div>
              {subtitle && <div className={styles.pageSub}>{subtitle}</div>}
            </div>
            {action}
          </div>
          {children}
        </div>
      </div>
    </figure>
  );
}
