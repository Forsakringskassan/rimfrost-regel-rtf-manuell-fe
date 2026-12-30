import type { StallningstagenKostnad } from "@forsakringskassan/rimfrost-arende-vue";

type MimerPeriodisering = "DAG" | "VECKA" | "MANAD" | "AR" | "ENGANGS";

/** En ställningstagen kostnad som den ser ut i Mimers datamodell (StallningstagenKostnad). */
export interface MimerKostnad {
  bedomdIKostnadTyp: {
    kod: "boendekostnad" | "forsorjningskostnad";
    id: string;
    version: number;
    namn: string;
  };
  // Stavas "Konstnad" i datamodellen.
  bedomdKonstnadBelopp: number;
  bedomdKostnadDatum: string;
  bedomdKostnadFrom: string;
  bedomdKostnadTom: string;
  periodisering: {
    id: string;
    version: number;
    periodisering: MimerPeriodisering;
  };
}

/** Mockade kostnader i Mimers form, tills BFF:en skickar riktiga kostnader. */
export const mockadeKostnader: MimerKostnad[] = [
  // Samma värden som i datamodellens exempel-JSON (YrkandeExempelJSON.json).
  {
    bedomdIKostnadTyp: {
      kod: "forsorjningskostnad",
      id: "https://data.sfa.se/fk/fk-arende/stallningstagnakostnadstyper/forsorjningskostnad",
      version: 1,
      namn: "Försörjningskostnad",
    },
    bedomdKonstnadBelopp: 1550,
    bedomdKostnadDatum: "2026-11-04T00:00:00+01:00",
    bedomdKostnadFrom: "2026-11-29T00:00:00+01:00",
    bedomdKostnadTom: "2026-12-18T00:00:00+01:00",
    periodisering: {
      id: "01a217f5-0c55-7c25-92f2-ec8df4fc26ca",
      version: 1,
      periodisering: "ENGANGS",
    },
  },
  {
    bedomdIKostnadTyp: {
      kod: "boendekostnad",
      id: "https://data.sfa.se/fk/fk-arende/stallningstagnakostnadstyper/boendekostnad",
      version: 1,
      namn: "Boendekostnad",
    },
    bedomdKonstnadBelopp: 6200,
    bedomdKostnadDatum: "2025-12-15T00:00:00+01:00",
    bedomdKostnadFrom: "2026-01-01T00:00:00+01:00",
    bedomdKostnadTom: "2026-12-31T00:00:00+01:00",
    periodisering: {
      id: "00000000-0000-4000-8000-000000000001",
      version: 1,
      periodisering: "MANAD",
    },
  },
];

// Komponenten har inget värde för år (AR) ännu.
const PERIODISERING: Partial<Record<MimerPeriodisering, StallningstagenKostnad["periodisering"]>> = {
  DAG: "dag",
  VECKA: "vecka",
  MANAD: "månad",
  ENGANGS: "engångs",
};

// Komponenten visar datum som ÅÅÅÅ-MM-DD.
const datum = (zonedDateTime: string) => zonedDateTime.slice(0, 10);

/** Översätter Mimers kostnader till komponentens format. Kostnader per år visas inte ännu. */
export function tillKomponentKostnader(kostnader: MimerKostnad[]): StallningstagenKostnad[] {
  const resultat: StallningstagenKostnad[] = [];
  for (const kostnad of kostnader) {
    const periodisering = PERIODISERING[kostnad.periodisering.periodisering];
    if (!periodisering) continue;
    resultat.push({
      bedomdIKostnadTyp: kostnad.bedomdIKostnadTyp.kod,
      bedomdKostnadBelopp: kostnad.bedomdKonstnadBelopp,
      bedomdKostnadFrom: datum(kostnad.bedomdKostnadFrom),
      bedomdkostnadTom: datum(kostnad.bedomdKostnadTom),
      periodisering,
      bedomdKostnadDatum: datum(kostnad.bedomdKostnadDatum),
    });
  }
  return resultat;
}
