// Generated from the BFF contract in rimfrost-regel-rtf-manuell-bff-openapi (npm run generate:api).
// Exported here with readable names; the FE does not define its own copies of the contract.
import type { components } from "./generated/bff";

type Schemas = components["schemas"];

export type GetTaskResponse = Schemas["GetTaskResponse"];
export type Ersattning = Schemas["Ersattning"];
export type PatchErsattningarRequest = Schemas["PatchErsattningarRequest"];
export type Kon = Schemas["Kon"];

// Values for code that needs them at runtime; satisfies keeps them in step with the contract.
export const KonEnum = {
  MAN: "MAN",
  KVINNA: "KVINNA",
} as const satisfies Record<Kon, Kon>;
