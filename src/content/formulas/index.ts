import type { Formula } from "@/lib/formulas/types";
import { FORMULAS as U1 } from "./u1";
import { FORMULAS as U2 } from "./u2";
import { FORMULAS as U3 } from "./u3";
import { FORMULAS as U4 } from "./u4";
import { FORMULAS as U5 } from "./u5";
import { FORMULAS as U6 } from "./u6";
import { FORMULAS as U7 } from "./u7";
import { FORMULAS as U8 } from "./u8";

export const FORMULAS: Formula[] = [...U1, ...U2, ...U3, ...U4, ...U5, ...U6, ...U7, ...U8];

const byId = new Map(FORMULAS.map((f) => [f.id, f]));

export function getFormula(id: string): Formula | undefined {
  return byId.get(id);
}
