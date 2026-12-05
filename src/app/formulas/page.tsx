import type { Metadata } from "next";
import { FormulasView } from "@/components/formulas/formulas-view";

export const metadata: Metadata = { title: "Formula library" };

export default function FormulasPage() {
  return <FormulasView />;
}
