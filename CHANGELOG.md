# rimfrost-regel-rtf-manuell-fe changelog

Changelog of rimfrost-regel-rtf-manuell-fe.

## 0.2.0 (2026-12-30)

### Features

-  använd genererade typer från BFF:ens kontrakt i stället för en handskriven types.ts (FKPOC-1585) ([f92c8](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/f92c8fbcae1e6ac) julolsso)  
-  upgrade FKUI to 6.65.0 and vue to ^3.5.40 (FKPOC-1646) ([317af](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/317aff4cf6b016b) LisaWedin_Ductus)  

### Bug Fixes

-  **deps**  update @fkui packages to v6.66.1 (#65) ([9390e](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/9390e2912975bcf) renovate[bot])  
-  generera package-lock.json på Linux så att sass finns med och npm ci går igenom (FKPOC-1585) ([2732a](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/2732a9a29d53a5d) julolsso)  

### Dependency updates

- update dependency @vitejs/plugin-vue to ^6.1.2 (#63) ([a9b1b](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/a9b1b5a155151aa) renovate[bot])  
- update dependency vite to ^7.3.1 (#62) ([a5365](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/a53652b1f07b50c) renovate[bot])  
- update dependency sass-embedded to ^1.109.0 (#49) ([fce77](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/fce7771962130e1) renovate[bot])  
- update dependency @types/node to ^24.19.5 (#47) ([34905](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/34905c45d4a9032) renovate[bot])  
- update dependency @playwright/test to ^1.63.0 (#50) ([21920](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/21920c7f288d204) renovate[bot])  
- update dependency @module-federation/vite to ^1.26.1 (#46) ([6bad0](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/6bad0f1de2826b0) renovate[bot])  
- update forsakringskassan/.github digest to 28e041c (#54) ([7210b](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/7210beb9f857e64) renovate[bot])  
### Other changes


## 0.1.0 (2026-12-08)

### Features

-  show all fields the BFF sends about the customer and ersättning (FKPOC-1575) ([2ddb6](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/2ddb68db92cbf21) LisaWedin_Ductus)  

### Bug Fixes

-  try the task again on 403 right after tilldelning (FKPOC-1580) ([e298b](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/e298b79379fca82) LisaWedin_Ductus)  
-  address review comments (FKPOC-1575) ([8b502](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/8b5021771d1a680) LisaWedin_Ductus)  

### Other changes

**Merge branch 'feat/FKPOC-1575-visa-alla-bff-falt' into fix/FKPOC-1580-forsok-igen-vid-403**

* # Conflicts: 
* #	docs/krav.md 

[614b8](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/614b82641e217a6) LisaWedin_Ductus *2026-12-07 13:30:50*


## rimfrost-1_3 (2026-11-24)

## 0.0.6 (2026-11-24)

### Bug Fixes

-  show the missing-token message when the description call is rejected (FKPOC-1495) ([4d499](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/4d499303d818376) LisaWedin_Ductus)  
-  address review comments (FKPOC-1495) ([dd204](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/dd2044ab25d3652) LisaWedin_Ductus)  
-  send the portal's token as Authorization to the BFF (FKPOC-1495) ([09f44](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/09f44f227784ef1) LisaWedin_Ductus)  

### Other changes


## 0.0.5 (2026-11-23)

### Bug Fixes

-  trigger 1.3 release ([a43da](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/a43da8973569f8d) Ulf Slunga)  

### Other changes


## rimfrost-1_2 (2026-09-17)

## 0.0.4 (2026-09-17)

### Bug Fixes

-  self-load runtime-config.js when running as a Module Federation remote ([f0f75](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/f0f7534e1a56893) LisaWedin_Ductus)  

### Other changes

**Merge branch 'main' of https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe**


[51fd2](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/51fd2ffc832fc6a) LisaWedin_Ductus *2026-09-17 06:23:38*


## 0.0.3 (2026-09-15)

### Bug Fixes

-  namespace the runtime-config global per app ([2bf04](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/2bf04935fe287ca) LisaWedin_Ductus)  

## 0.0.2 (2026-09-15)

### Bug Fixes

-  lowercase the npm package name for GHCR image tagging ([99a0d](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/99a0dd4433563db) LisaWedin_Ductus)  

### Other changes

**Bump version from 0.0.0 to 0.0.1**


[c33d1](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/c33d19f221b16b5) LisaWedin-Ductus *2026-09-15 10:46:02*


## 0.0.1 (2026-09-14)

### Features

-  add Playwright e2e smoke suite ([9f082](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/9f08201b09a60bd) LisaWedin_Ductus)  
-  adds krav docs ([62cfa](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/62cfa8232254d0d) LisaWedin_Ductus)  
-  update field names to match snake_case api response from bff ([ecd5a](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/ecd5ace2269370a) LisaWedin_Ductus)  
-  adds error messages ([57928](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/57928e06529a62f) LisaWedin_Ductus)  
-  migrates to module federations vite package ([6a8d7](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/6a8d72cd762f006) LisaWedin_Ductus)  
-  updates env handling and paths with ids as props ([e005d](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/e005db91342b8f6) LisaWedin_Ductus)  
-  added loaders to tooltip and arendeinformation ([731a7](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/731a761a0271d31) julolsso)  
-  adds simplified paths to bff, changes env, changes ersattning in array ([e369d](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/e369d2a763f63cd) LisaWedin_Ductus)  
-  update fetchUppgiftInformation and transformBackendResponse ([79ad7](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/79ad7b17ff2d2fe) julolsso)  
-  update VardAvHusdjur component and fetchUppgiftsbeskrivning utility ([42901](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/429011cdc6b4130) julolsso)  
-  cleanup in general, removing redundant functions ([6c0fd](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/6c0fd5c2f2699f9) LisaWedin_Ductus)  
-  removes redundant files and changes look of date approval box, and removes dev buttons ([7c17a](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/7c17a333f23925c) LisaWedin_Ductus)  
-  changes naming for done function and moves logic to BFF ([e2c7d](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/e2c7df9cc7d023f) LisaWedin_Ductus)  
-  added fetchUppgiftsinformation ([8a9cf](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/8a9cf00b6ed119e) julolsso)  
-  FKPOC/255 fetch task information from BE ([8ef20](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/8ef20a4f4a3edfe) Julia Olsson)  
-  updates readme and adds mock regeltyp and kundbehovsflodeid as fallback ([258c9](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/258c9d36ee40dc7) Lisa)  
-  wip ([51d41](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/51d41a7996f20b4) Lisa Wedin)  
-  initial setup for moving fetch functionality out from fe ([adc22](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/adc227c282722ab) Julia Olsson Ductus)  

### Bug Fixes

-  updates doc ([0f37f](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/0f37feb33229000) LisaWedin_Ductus)  
-  bugfix ([d8afe](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/d8afe16f89b68d9) LisaWedin_Ductus)  
-  refactors endpoints toward fe to match be endpoints ([cd7db](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/cd7dbc375a40b57) LisaWedin_Ductus)  
-  changed error message when no selection has been done ([933c1](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/933c1203bee939a) julolsso)  
-  updates types and paths from be, updates done event to portal ([f4fa3](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/f4fa31b01924b29) LisaWedin_Ductus)  
-  adds remote update of portal when a task is done ([4a2ab](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/4a2ab81c75ec12c) LisaWedin_Ductus)  
-  added delay = true to loaders for tooltip and arendeinformation ([f89d7](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/f89d7a0c57557a5) julolsso)  
-  adds handling of / at position 0 in string ([58f83](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/58f833af05302d9) Lisa)  
-  adds envs for url and mock fallback strings ([15c26](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/15c268abd26b229) Lisa)  

### Dependency updates

- add renovate.json ([9cd20](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/9cd2036474353ac) renovate[bot])  
### Other changes

**wip**


[65fbb](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/65fbb000aa46f04) LisaWedin_Ductus *2026-03-11 14:39:46*

**Merge branch 'development' into feat/more-cleanup**


[f5227](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/f5227ec26980a17) LisaWedin_Ductus *2026-03-11 09:57:22*

**wip**


[688b7](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/688b77158b794bd) LisaWedin_Ductus *2026-03-11 07:03:24*

**Merge branch 'development' into feature/Data-formatting-FE**


[01464](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/0146426fc671275) julolsso *2026-03-10 14:32:52*

**Merge branch 'development' into feature/FKPOC-256-task-description-FE-work**


[8de9c](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/8de9c223fefc263) LisaWedin-Ductus *2026-03-04 14:08:23*

**wip löser merge konflikt**


[e6418](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/e64183b79c16bff) julolsso *2026-02-25 14:53:54*

**Merge branch 'development' of https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe into development**


[b67b6](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/b67b627c3caf5b3) julolsso *2026-02-24 14:26:02*

**merge**


[579e5](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/579e58f1f802794) Lisa Wedin *2026-02-03 14:12:19*

**wip**


[f6d1e](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/f6d1e3c95450fed) Lisa Wedin *2026-02-03 12:54:28*

**wip**


[8ebcb](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/8ebcb8e3e121284) Lisa Wedin *2026-02-03 12:24:42*

**pushar till lisas felsök**


[3e82e](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/3e82e769aeb0f59) Julia Olsson Ductus *2026-02-03 12:17:38*

**Julia testar frontend-BFF**


[02735](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/0273580e4f6f1a9) Julia Olsson Ductus *2026-01-29 14:43:30*

**adds old version**


[3fb79](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/3fb792df957692d) Lisa Wedin *2026-01-29 09:44:52*

**initial commit**


[7b4a6](https://github.com/Forsakringskassan/rimfrost-regel-rtf-manuell-fe/commit/7b4a6c8863d752a) Lisa Wedin *2025-11-13 10:15:41*


