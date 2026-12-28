# Krav — RTF Manuell Frontend (RTFF)

## Bakgrund och syfte

RTF Manuell Frontend är en mikrofrontend som implementerar handläggarens manuella granskningsformulär för ärendetypen "kontrollera frånvaro från arbete" inom RTF-flödet. För varje ersättningsperiod en kund begärt ersättning för under en period av anställning tar handläggaren ställning till om ersättningen ska godkännas eller avslås, och avslutar därefter uppgiften. Den finns för att en handläggare ska kunna hantera denna specifika uppgiftstyp direkt i handläggarportalen, utan att lämna den.

---

## Intressenter och aktörer

| Aktör | Roll |
|---|---|
| Handläggare | Enda användarrollen; granskar och beslutar om ersättningsperioder |
| Handläggarportalen (värdapplikation) | Laddar in denna mikrofrontend och förmedlar uppgiftens identifierare och handläggarens token |
| RTF Manuell BFF | Enda bakomliggande tjänst denna mikrofrontend anropar |

---

## Funktionella krav

### RTFF-FR-01 — Visa ärendeunderlag

- **RTFF-FR-01.1** Vid öppning av uppgiften ska gränssnittet hämta och visa kundens
  anställnings- och ersättningsunderlag för den angivna handläggningen.
- **RTFF-FR-01.2** Gränssnittet ska visa varje ersättningsperiod med tidsintervall och
  omfattning, oavsett tidigare beslutsstatus.
- **RTFF-FR-01.3** Om underlaget inte kan hämtas ska ett tydligt felmeddelande visas istället
  för formuläret.
- **RTFF-FR-01.4** Handläggaren ska kunna öppna en hjälptext som beskriver uppgiftstypen.
- **RTFF-FR-01.5** Gränssnittet ska visa alla kund- och sakuppgifter som RTF Manuell BFF
  returnerar: kundens namn och kön, arbetsgivarens namn och organisationsnummer,
  arbetstid och anställningsperiod, samt för varje ersättningsperiod belopp och, när de finns,
  beräkningsgrund och avslagsanledning. Tekniska id:n (handläggnings-, ersättnings- och
  ersättningstyp-id) visas inte. (DBG-FR-05.1, FKPOC-1575)
- **RTFF-FR-01.6** Svarar BFF:en 403 när uppgiften hämtas ska gränssnittet försöka igen med
  stigande intervall i upp till 10 s och under tiden visa att uppgiften laddas, eftersom regeln
  direkt efter "Hämta ny uppgift" ännu inte har fått tilldelningen från OUL. Består 403 efter
  10 s visas felmeddelandet enligt RTFF-FR-01.3. 401 visas direkt, utan nya försök.
  (DBG-FR-08.1, DBG-FR-08.2, FKPOC-1580)
- **RTFF-FR-01.7** Gränssnittet ska visa handläggningens ställningstagna kostnader i en tabell
  med komponenten `VisaStallningstagnaKostnader` från `rimfrost-arende-vue`. Tills RTF Manuell
  BFF skickar kostnader visas mockade kostnader i Mimers datamodellform. Kostnader med
  periodisering år (AR) visas inte ännu, eftersom komponenten saknar det värdet. (FKPOC-1657)

### RTFF-FR-02 — Besluta om ersättningsperioder

- **RTFF-FR-02.1** Handläggaren ska för varje ersättningsperiod kunna välja mellan godkänd
  eller avslag.
- **RTFF-FR-02.2** Ett beslut ska krävas för samtliga visade ersättningsperioder innan uppgiften
  kan slutföras.
- **RTFF-FR-02.3** Vid slutförande ska samtliga beslut skickas till bakomliggande tjänst i ett
  och samma anrop.
- **RTFF-FR-02.4** Om slutförandet misslyckas ska handläggaren informeras och uppgiften ska
  förbli öppen för ett nytt försök.
- **RTFF-FR-02.5** Vid lyckat slutförande ska handläggarportalen meddelas att uppgiften är klar,
  så att den kan tas bort från handläggarens uppgiftslista.

---

## Icke-funktionella krav

### RTFF-NFR-01 — Integrerbarhet

- **RTFF-NFR-01.1** Mikrofrontenden ska kunna laddas in dynamiskt i handläggarportalen och ta
  emot uppgiftens identifierare som indata från värdapplikationen.
- **RTFF-NFR-01.2** All backup mot bakomliggande tjänst (t.ex. reservdata vid otillgänglighet)
  ska hanteras av RTF Manuell BFF, inte av denna mikrofrontend.
- **RTFF-NFR-01.3** Mikrofrontenden ska ta emot den inloggade handläggarens token från
  värdapplikationen och skicka den oförändrad i `Authorization`-headern på alla anrop till
  RTF Manuell BFF.
- **RTFF-NFR-01.4** Saknas token ska inget anrop göras till BFF:en. Saknas token, eller avvisar
  BFF:en den (401), ska ett begripligt felmeddelande visas i stället för ärendeunderlaget.

### RTFF-NFR-02 — FKUI-version och delade beroenden

- **RTFF-NFR-02.1** Mikrofrontenden ska ange alla `@fkui/*`-paket (utom `@fkui/user-lib-design`,
  som har egen versionsserie) med exakt samma version som handläggarportalen (i dag `6.65.0`)
  och `vue` `^3.5.40`, så att det som byggs och testas här är samma version som körs i portalen.
- **RTFF-NFR-02.2** Module federation-konfigurationen ska dela `@fkui/vue` som singleton med
  `requiredVersion` `^6.65.0` och `vue` med `requiredVersion` `^3.5.40`.
- **RTFF-NFR-02.3** Knappen "Klarmarkera" ska ange `size` och `variant`, som FKUI kräver sedan
  6.52, och se ut som tidigare (medium, primary).

---

## API-gränssnitt (översikt)

| API | Målgrupp | Specifikationsartefakt |
|---|---|---|
| RTF Manuell BFF REST-API | Denna mikrofrontend | `rimfrost-regel-rtf-manuell-bff-openapi` |

---

## Integration med RTF Manuell BFF

Mikrofrontenden talar uteslutande med sin dedikerade BFF. Den har ingen kännedom om
bakomliggande regeltjänst eller ramverk — allt sådant döljs av BFF:n.
