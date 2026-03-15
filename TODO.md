# CodePRO RP Systém - TODO

## Hotové / Completed

### Základná štruktúra (Monorepo)
- [x] package.json (pnpm workspaces)
- [x] pnpm-workspace.yaml
- [x] tsconfig.base.json
- [x] docker-compose.yml
- [x] README.md
- [x] .gitignore
- [x] .env.example súbory (bot, api, web)
- [x] deploy-commands.ts

### packages/shared
- [x] package.json, tsconfig.json
- [x] enums (LicenseType, DrivingLicenseGroup, WeaponPermitType, FuelType, WaterType, InvoiceStatus, FineStatus, Language)
- [x] types (ILicense, IGuildConfig, IPlayer, IBankAccount, IVehicle, IInvoice, ITicket, atď.)
- [x] i18n (sk.ts, en.ts, index.ts)
- [x] utils (license.ts, helpers.ts)

### apps/bot (Discord.js v14+)
- [x] config.ts, client.ts
- [x] Modely (14x Mongoose): Player, BankAccount, Transaction, Vehicle, Invoice, Ticket, CriminalRecord, Fine, Warning, Property, Shift, Weapon, Drone, MedicalRecord, License, GuildConfig
- [x] Handlers: commandHandler, eventHandler, buttonHandler, modalHandler, selectMenuHandler
- [x] Deploy commands script

### Commands (17 modulov)
- [x] utility: ping, prikazy, ostatne (zatvorit, otvorit, dostih, try, pouzivatelove_informacie, garaz)
- [x] admin: panel, peniaze (pridat/odobrat), garaz (pridat/odobrat)
- [x] banka: penazenka, vlozit, vybrat, faktura
- [x] vozidla: moje_vozidla
- [x] reputacia: rep (plus/minus/info)
- [x] inventar: inventar, pridat_item, dat_item
- [x] ticket: ticket_panel, create_ticket, close_ticket
- [x] hazard: blackjack, hraci_automat
- [x] komunikacia: email, cislo
- [x] policia: trestny_register, pokuty, blacklist
- [x] ekonomika: elektrarena, cerpacia_stanica, vodarenska
- [x] nehnutelnosti: list_vlastnictva, prepis, vyhladanie
- [x] sichty: moje_sichty, nastupit_na_sichtu
- [x] zdravotnictvo: spis_o_pacientovi, zapis_o_pacientovi
- [x] zbrane: moje_zbrane, registratia, odstranenie
- [x] drony: moje_drony, registratia, odstranenie
- [x] ostatne: zatvorit, otvorit, dostih, try, pouzivatelove_informacie, garaz

### apps/api (Express)
- [x] package.json, tsconfig.json
- [x] config.ts
- [x] routes: auth (/login, /callback, /me), guilds (CRUD)
- [x] index.ts (Express server)
- [x] .env.example

### apps/web (Next.js 14 + TailwindCSS)
- [x] package.json, tsconfig.json, next.config.js
- [x] tailwind.config.ts (Navy Blue #001F5C)
- [x] globals.css
- [x] layout.tsx
- [x] page.tsx (Landing page)
- [x] pricing/page.tsx
- [x] faq/page.tsx
- [x] dashboard/page.tsx
- [x] .env.example

## Čo zostáva / Remaining
- [ ] pnpm install
- [ ] Skopírovať .env.example na .env a nastaviť hodnoty
- [ ] Spustiť MongoDB (docker-compose up -d mongodb)
- [ ] Deploy commands: npx ts-node apps/bot/src/deploy-commands.ts
- [ ] Spustiť bota: pnpm --filter @codepro/bot dev

## Spustenie
```bash
# Inštalácia závislostí
pnpm install

# Bot
pnpm --filter @codepro/bot dev

# API  
pnpm --filter @codepro/api dev

# Web
pnpm --filter @codepro/web dev
