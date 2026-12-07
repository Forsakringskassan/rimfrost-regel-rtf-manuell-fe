import { type Page, expect, test as base } from "@playwright/test";

export { expect };

// The standalone app (App.vue) falls back to VITE_DEV_HANDLAGGNING_ID from .env
// when no handlaggningId prop is passed in (i.e. when not embedded via Module
// Federation) — see src/App.vue and src/config/env.ts.
export const devHandlaggningId = "00be1ee0-5ffd-4394-bec2-4634770d9351";

// Stands in for the token the portal passes as the `authorization` prop. The
// standalone app reads it from RUNTIME_DEV_AUTHORIZATION — see src/App.vue.
export const devAuthorization = "Bearer test-typ:test-varde";

// Serves this app's runtime-config.js with the given dev token, so a test
// decides whether there is a token regardless of the developer's .env
// ("" means none). Must be called before page.goto.
export async function setDevAuthorization(page: Page, authorization: string) {
  await page.route("**/runtime-config.js", async (route) => {
    await route.fulfill({
      contentType: "application/javascript",
      body: `window.__RTF_MANUELL_FE_ENV__ = ${JSON.stringify({
        RUNTIME_DEV_AUTHORIZATION: authorization,
      })};`,
    });
  });
}

// GetTaskResponse from rtf-manuell-bff (snake_case, see the BFF's OpenAPI and
// GetTaskResponseMapper): kon is MAN/KVINNA, sista_anstallningsdag is null for
// an ongoing employment, and berakningsgrund is null until the amount has been
// calculated. ersattningstyp is an id, not a name.
export const mockUppgiftData = {
  handlaggning_id: devHandlaggningId,
  kund: {
    fornamn: "Lisa",
    efternamn: "Tass",
    kon: "KVINNA",
    anstallning: {
      organisationsnummer: "123456-7890",
      organisationsnamn: "Region Dalarna",
      arbetstid_procent: 100,
      anstallningsdag: "2022-09-10",
      sista_anstallningsdag: null as string | null,
    },
  },
  ersattningar: [
    {
      ersattning_id: "8e4c207b-6fdc-4f4d-9084-53455eb459dd",
      ersattningstyp: "042bd313-d5ef-4886-97c5-e0a1c828baca",
      omfattning_procent: 100,
      belopp: 40000,
      berakningsgrund: null as number | null,
      from: "2025-12-01",
      tom: "2025-12-31",
      beslutsutfall: "FU",
      avslagsanledning: null as string | null,
    },
  ],
};

// The optional fields filled in: an ended employment, a calculated amount and
// an earlier rejection.
export const mockUppgiftDataAllaFalt: typeof mockUppgiftData = {
  ...mockUppgiftData,
  kund: {
    ...mockUppgiftData.kund,
    kon: "MAN",
    anstallning: {
      ...mockUppgiftData.kund.anstallning,
      sista_anstallningsdag: "2026-06-30",
    },
  },
  ersattningar: [
    {
      ...mockUppgiftData.ersattningar[0],
      berakningsgrund: 1250,
      beslutsutfall: "NEJ",
      avslagsanledning: "Djuret var inte sjukt under perioden",
    },
  ],
};

export async function mockBffApis(
  page: Page,
  data: typeof mockUppgiftData | { status: number } = mockUppgiftData,
) {
  await setDevAuthorization(page, devAuthorization);
  await page.route("**/api/task/**", async (route) => {
    if ("status" in data) {
      await route.fulfill({ status: data.status });
    } else {
      await route.fulfill({ json: data });
    }
  });
  await page.route("**/api/uppgiftsbeskrivning/VAH", async (route) => {
    await route.fulfill({
      json: { beskrivning: "Kontrollerar frånvaro från arbete under perioden." },
    });
  });
  await page.route("**/api/*/patchErsattningar", async (route) => {
    await route.fulfill({ status: 204 });
  });
}

export async function gotoApp(page: Page) {
  const ready = page.waitForResponse("**/api/task/**");
  await page.goto("/");
  await ready;
}

export const test = base.extend<{ setupMocks: Page }>({
  setupMocks: async ({ page }, use) => {
    await mockBffApis(page);
    await gotoApp(page);
    await use(page);
  },
});
