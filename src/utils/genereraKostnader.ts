import type { StallningstagenKostnad } from "@forsakringskassan/rimfrost-arende-vue";
import type { Ersattning } from "../types";

/**
 * Genererar ställningstagna kostnader från ärendets ersättningar, tills BFF:en
 * skickar riktiga kostnader. En kostnad per ersättning.
 */
export function genereraKostnader(
  ersattningar: Ersattning[],
): StallningstagenKostnad[] {
  return ersattningar.map((ersattning) => ({
    bedomdIKostnadTyp: "boendekostnad",
    bedomdKostnadBelopp: ersattning.belopp,
    bedomdKostnadFrom: ersattning.from,
    bedomdkostnadTom: ersattning.tom,
    periodisering: "månad",
    bedomdKostnadDatum: ersattning.from,
  }));
}
