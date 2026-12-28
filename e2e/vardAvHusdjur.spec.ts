import type { Page } from "@playwright/test";
import {
  devAuthorization,
  expect,
  gotoApp,
  mockBffApis,
  mockUppgiftData,
  mockUppgiftDataAllaFalt,
  setDevAuthorization,
  test,
} from "./fixtures";

const SAKNAR_BEHORIGHET =
  "Kunde inte identifiera dig som handläggare. Logga in i handläggarportalen igen och öppna uppgiften på nytt.";

// Standalone smoke tests for the rtf-manuell MFE, run directly against its own
// preview server (no Module Federation host) using VITE_DEV_HANDLAGGNING_ID as
// the fallback handlaggningId. Covers all three of the app's own BFF endpoints:
// GET /api/task/{id}, GET /api/uppgiftsbeskrivning/{typ}, POST /api/{id}/patchErsattningar.
test.describe("VardAvHusdjur", () => {
  test("laddar och visar kunduppgifter", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);

    await expect(
      page.getByText("Kontrollera frånvaro från arbete", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Lisa Tass")).toBeVisible();
    await expect(page.getByText("Region Dalarna")).toBeVisible();
    await expect(page.locator(".error-message")).not.toBeVisible();
  });

  // FKPOC-1575: every field the BFF sends that a handläggare needs is shown.
  test("visar kön, anställning och ersättningens belopp", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);

    const kundinfo = page.locator(".arende-information");
    await expect(kundinfo.getByText("Kön", { exact: true })).toBeVisible();
    await expect(kundinfo.getByText("Kvinna", { exact: true })).toBeVisible();
    await expect(kundinfo.getByText("123456-7890")).toBeVisible();
    await expect(kundinfo.getByText("Arbetstid", { exact: true })).toBeVisible();
    await expect(kundinfo.getByText("100 %", { exact: true })).toBeVisible();
    await expect(kundinfo.getByText("2022-09-10 – tills vidare")).toBeVisible();

    const ersattning = page.locator(".ersattning-info-container");
    await expect(ersattning.getByText(/^40\s000 kr$/)).toBeVisible();
    // Not calculated yet, and not rejected, so neither row is shown
    await expect(ersattning.locator('[data-label="Beräkningsgrund:"]')).toHaveCount(0);
    await expect(ersattning.locator('[data-label="Avslagsanledning:"]')).toHaveCount(0);
    // Technical ids are not shown
    await expect(page.getByText(mockUppgiftData.ersattningar[0].ersattningstyp)).toHaveCount(0);
    await expect(page.getByText(mockUppgiftData.handlaggning_id)).toHaveCount(0);
  });

  test("visar beräkningsgrund, avslagsanledning och sista anställningsdag när de finns", async ({
    page,
  }) => {
    await mockBffApis(page, mockUppgiftDataAllaFalt);
    await gotoApp(page);

    const kundinfo = page.locator(".arende-information");
    await expect(kundinfo.getByText("Man", { exact: true })).toBeVisible();
    await expect(kundinfo.getByText("2022-09-10 – 2026-06-30")).toBeVisible();

    const ersattning = page.locator(".ersattning-info-container");
    await expect(ersattning.locator('[data-label="Beräkningsgrund:"]')).toHaveCount(1);
    await expect(ersattning.getByText(/^1\s250 kr$/)).toBeVisible();
    await expect(ersattning.getByText("Djuret var inte sjukt under perioden")).toBeVisible();
  });

  // FKPOC-1657: costs are mocked in Mimer's datamodel shape, until the BFF sends them.
  test("visar mockade kostnader i Mimers form", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);

    await expect(
      page.getByRole("heading", { name: "Ställningstagna kostnader", exact: true }),
    ).toBeVisible();
    const kostnader = page.locator('[data-test="kostnader-tabell"]');
    await expect(kostnader.locator("tbody tr")).toHaveCount(2);
    await expect(kostnader.getByRole("gridcell", { name: /^1\s550$/ })).toBeVisible();
    await expect(kostnader.getByRole("gridcell", { name: "Engångskostnad" })).toBeVisible();
    await expect(kostnader.getByRole("gridcell", { name: "Boendekostnad" })).toBeVisible();
  });

  test("hämtar uppgiftsbeskrivning vid tooltip-klick", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);

    const descriptionRequest = page.waitForRequest("**/api/uppgiftsbeskrivning/VAH");
    await page.getByRole("button", { name: /Läs mer om uppgiften/ }).click();
    await descriptionRequest;
    await expect(
      page.getByText("Kontrollerar frånvaro från arbete under perioden."),
    ).toBeVisible();
  });

  test("visar felmeddelande om beskrivningen inte kan hämtas", async ({ page }) => {
    await mockBffApis(page);
    await page.route("**/api/uppgiftsbeskrivning/VAH", async (route) => {
      await route.fulfill({ status: 500 });
    });
    await gotoApp(page);

    await page.getByRole("button", { name: /Läs mer om uppgiften/ }).click();
    await expect(
      page.getByText("Kunde inte hämta uppgiftsbeskrivningen."),
    ).toBeVisible();
  });

  test("klarmarkerar uppgiften och skickar patchErsattningar", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);

    // FKUI's radio input sits under a styled decorator; clicking the visible
    // label text is more reliable than targeting the (visually zero-size) input.
    await page.getByText("Avslag", { exact: true }).click();

    const patchRequest = page.waitForRequest(
      (req) =>
        req.url().includes(`/api/${mockUppgiftData.handlaggning_id}/patchErsattningar`) &&
        req.method() === "POST",
    );
    await page.getByRole("button", { name: "Klarmarkera" }).click();
    const request = await patchRequest;
    const body = request.postDataJSON();
    expect(body.ersattningar).toEqual([
      {
        ersattningId: mockUppgiftData.ersattningar[0].ersattning_id,
        beslutsutfall: "NEJ",
        avslagsanledning: null,
      },
    ]);
  });

  // FKPOC-1646: FKUI 6.52+ kräver size/variant på FButton, annars tappar knappen stilen.
  // Utseendet ska vara som före uppgraderingen: medium primary, radioknapparna på en rad.
  test("visar Klarmarkera som FKUI-knapp och radioknapparna på en rad", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);

    const klarmarkera = page.getByRole("button", { name: "Klarmarkera" });
    await expect(klarmarkera).toHaveClass(/\bbutton--primary\b/);
    await expect(klarmarkera).toHaveClass(/\bbutton--medium\b/);

    const godkand = await page.getByText("Godkänd", { exact: true }).boundingBox();
    const avslag = await page.getByText("Avslag", { exact: true }).boundingBox();
    expect(godkand).not.toBeNull();
    expect(avslag).not.toBeNull();
    expect(Math.abs(godkand!.y - avslag!.y)).toBeLessThan(2);
    expect(avslag!.x).toBeGreaterThan(godkand!.x);
  });

  test("visar felmeddelande när patchErsattningar misslyckas", async ({ page }) => {
    await mockBffApis(page);
    await gotoApp(page);
    await page.route("**/api/*/patchErsattningar", async (route) => {
      await route.fulfill({ status: 500 });
    });

    await page.getByText("Godkänd", { exact: true }).click();
    await page.getByRole("button", { name: "Klarmarkera" }).click();
    await expect(
      page.getByText("Kunde inte spara ersättningar. Försök igen senare."),
    ).toBeVisible();
  });

  test("visar felmeddelande när uppgiftsdata inte kan hämtas", async ({ page }) => {
    await mockBffApis(page, { status: 500 });
    await page.goto("/");

    await expect(
      page.getByText("Kunde inte hämta uppgiftsdata. Försök igen senare."),
    ).toBeVisible({ timeout: 10_000 });
  });

  // RTFF-FR-01.6: direkt efter "Hämta ny uppgift" svarar BFF:en 403 tills regeln har
  // fått tilldelningen från OUL. MFE:n försöker igen i upp till 10 s.
  test.describe("403 direkt efter tilldelning", () => {
    // Svarar 403 på de `antal403` första GET /api/task och sedan med uppgiften.
    async function mockTask403(page: Page, antal403: number) {
      let anrop = 0;
      await page.route("**/api/task/**", async (route) => {
        anrop += 1;
        if (anrop <= antal403) {
          await route.fulfill({ status: 403 });
        } else {
          await route.fulfill({ json: mockUppgiftData });
        }
      });
      return () => anrop;
    }

    test("försöker igen och visar uppgiften utan felmeddelande", async ({ page }) => {
      await mockBffApis(page);
      const antalAnrop = await mockTask403(page, 2);
      await page.goto("/");

      await expect(page.getByText("Lisa Tass")).toBeVisible({ timeout: 10_000 });
      expect(antalAnrop()).toBe(3);
      await expect(page.locator(".error-message")).toHaveCount(0);
    });

    test("visar felmeddelandet när 403 består i 10 s", async ({ page }) => {
      // Riktig tid: väntetiderna (500+1000+2000+3000+3500 ms) gör att testet tar ~10 s.
      test.setTimeout(30_000);
      await mockBffApis(page);
      const antalAnrop = await mockTask403(page, Number.POSITIVE_INFINITY);
      const start = Date.now();
      await page.goto("/");

      // Mitt i väntan: ännu inget fel, fler försök har gjorts.
      await expect.poll(antalAnrop, { timeout: 5_000 }).toBeGreaterThanOrEqual(3);
      await expect(page.locator(".error-message")).toHaveCount(0);

      await expect(
        page.getByText("Kunde inte hämta uppgiftsdata. Försök igen senare."),
      ).toBeVisible({ timeout: 15_000 });
      expect(Date.now() - start).toBeGreaterThanOrEqual(10_000);
      expect(antalAnrop()).toBe(6);
      await expect(page.getByText("Lisa Tass")).not.toBeVisible();
    });

    test("visar 401 direkt utan nya försök", async ({ page }) => {
      await mockBffApis(page, { status: 401 });
      let anrop = 0;
      page.on("request", (req) => {
        if (new URL(req.url()).pathname.startsWith("/api/task/")) anrop += 1;
      });
      await page.goto("/");

      await expect(page.getByText(SAKNAR_BEHORIGHET)).toBeVisible();
      await page.waitForTimeout(1_000);
      expect(anrop).toBe(1);
    });
  });

  test.describe("Authorization till BFF:en", () => {
    test("skickar handläggarens token på alla tre BFF-anrop", async ({ page }) => {
      await mockBffApis(page);
      const authByPath = new Map<string, string | undefined>();
      page.on("request", (req) => {
        const path = new URL(req.url()).pathname;
        if (path.startsWith("/api/")) {
          authByPath.set(`${req.method()} ${path}`, req.headers()["authorization"]);
        }
      });
      await gotoApp(page);

      const descriptionResponse = page.waitForResponse("**/api/uppgiftsbeskrivning/VAH");
      await page.getByRole("button", { name: /Läs mer om uppgiften/ }).click();
      await descriptionResponse;

      await page.getByText("Godkänd", { exact: true }).click();
      const patchResponse = page.waitForResponse("**/api/*/patchErsattningar");
      await page.getByRole("button", { name: "Klarmarkera" }).click();
      await patchResponse;

      expect(Object.fromEntries(authByPath)).toEqual({
        [`GET /api/task/${mockUppgiftData.handlaggning_id}`]: devAuthorization,
        "GET /api/uppgiftsbeskrivning/VAH": devAuthorization,
        [`POST /api/${mockUppgiftData.handlaggning_id}/patchErsattningar`]: devAuthorization,
      });
    });

    test("visar begripligt fel och anropar inte BFF:en när token saknas", async ({ page }) => {
      await mockBffApis(page);
      await setDevAuthorization(page, "");
      const bffRequests: string[] = [];
      page.on("request", (req) => {
        if (new URL(req.url()).pathname.startsWith("/api/")) bffRequests.push(req.url());
      });
      await page.goto("/");

      await expect(page.getByText(SAKNAR_BEHORIGHET)).toBeVisible({ timeout: 10_000 });
      await expect(page.getByText("Lisa Tass")).not.toBeVisible();

      await page.getByRole("button", { name: /Läs mer om uppgiften/ }).click();
      await expect(page.getByText("Kunde inte hämta uppgiftsbeskrivningen.")).toBeVisible();
      expect(bffRequests).toEqual([]);
    });

    test("visar begripligt fel när beskrivningsanropet svarar 401", async ({ page }) => {
      await mockBffApis(page);
      await page.route("**/api/uppgiftsbeskrivning/VAH", async (route) => {
        await route.fulfill({ status: 401 });
      });
      await gotoApp(page);
      await expect(page.getByText("Lisa Tass")).toBeVisible();

      await page.getByRole("button", { name: /Läs mer om uppgiften/ }).click();
      await expect(page.getByText(SAKNAR_BEHORIGHET)).toBeVisible();
      await expect(page.getByText("Kunde inte hämta uppgiftsbeskrivningen.")).toBeVisible();
      await expect(page.getByText("Lisa Tass")).not.toBeVisible();
    });

    test("visar begripligt fel när BFF:en svarar 401", async ({ page }) => {
      await mockBffApis(page, { status: 401 });
      await page.goto("/");

      await expect(page.getByText(SAKNAR_BEHORIGHET)).toBeVisible({ timeout: 10_000 });
      await expect(page.getByText("Lisa Tass")).not.toBeVisible();
    });
  });
});
