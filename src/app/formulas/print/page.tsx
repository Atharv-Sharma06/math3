import type { Metadata } from "next";
import { PrintView } from "@/components/formulas/print-view";

export const metadata: Metadata = { title: "Printable formula sheet" };

export default function PrintPage() {
  return <PrintView />;
}
