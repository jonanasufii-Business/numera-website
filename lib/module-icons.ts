import {
  ChartColumn,
  FileText,
  Handshake,
  LayoutDashboard,
  PackageSearch,
  Boxes,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/** One icon per product module, used everywhere a module is named. */
export const MODULE_ICONS: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  inventory: Boxes,
  customers: Users,
  sales: FileText,
  suppliers: Handshake,
  deliveries: Truck,
  finance: Wallet,
  reports: ChartColumn,
  "smart-ordering": PackageSearch,
};

/** Custom event that lets other sections open a module in the explorer. */
export const OPEN_MODULE_EVENT = "numera:open-module";
