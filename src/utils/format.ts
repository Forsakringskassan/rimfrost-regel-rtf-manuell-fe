import { KonEnum } from "../types";

const KON_TEXT: Record<string, string> = {
  [KonEnum.MAN]: "Man",
  [KonEnum.KVINNA]: "Kvinna",
};

// Unknown values are shown as they are rather than hidden, so nothing the BFF
// sends is silently dropped.
export function formatKon(kon: string | null | undefined): string {
  if (!kon) return "Uppgift saknas";
  return KON_TEXT[kon] ?? kon;
}

export function formatKronor(belopp: number | null | undefined): string {
  if (belopp === null || belopp === undefined) return "Uppgift saknas";
  return `${belopp.toLocaleString("sv-SE")} kr`;
}

export function formatProcent(procent: number | null | undefined): string {
  if (procent === null || procent === undefined) return "Uppgift saknas";
  return `${procent} %`;
}

// sista_anstallningsdag is null for an ongoing employment.
export function formatAnstallningsperiod(
  anstallningsdag: string | null | undefined,
  sistaAnstallningsdag: string | null | undefined,
): string {
  if (!anstallningsdag) return "Uppgift saknas";
  return `${anstallningsdag} – ${sistaAnstallningsdag ?? "tills vidare"}`;
}
