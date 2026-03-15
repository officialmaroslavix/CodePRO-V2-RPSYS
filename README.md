EADME.md</path>
<parameter name="content"># CodePRO RP System

Pokročilý Discord Roleplay systém pre slovenské servery s kompletným webovým dashboardom a licenčným systémom.

## 🌟 Funkcie

- **Doklady** - Občianske preukazy, vodičské a zbrojné pasy, registrácie vozidiel a dronov
- **Bankovníctvo** - Účty, faktúry, prevody, trvalé príkazy
- **Ekonomika** - Elektráreň, čerpacia stanica, vodárne (konfigurovateľné ceny)
- **Ticket systém** - Pokročilý ticket systém pre podporu a služby
- **Web Dashboard** - Moderný admin panel pre správu servera
- **Viacjazyčná podpora** - Slovenčina a Angličtina
- **Licenčný systém** - BASIC, Základný, Premium, Navždy

## 🛠️ Tech Stack

- **Bot**: Node.js + TypeScript + Discord.js v14
- **API**: Express.js + MongoDB + Mongoose
- **Web**: Next.js 14 + TailwindCSS
- **Databáza**: MongoDB

## 📁 Štruktúra projektu

```
CodePRO - V2 - RP SYSTÉM/
├── apps/
│   ├── bot/           # Discord bot
│   ├── api/           # REST API
│   └── web/           # Next.js web
├── packages/
│   └── shared/        # Zdieľané typy, enums, utils
├── docker-compose.yml
├── package.json
└── README.md
```

## 🚀 Inštalácia

### 1. Klonovanie a závislosti

```bash
# Klonuj repozitár
git clone <repo-url>
cd CodePRO-V2-RP-SYSTEM

# Nainštaluj závislosti
pnpm install
```

### 2. Konfigurácia

```bash
# Skopíruj .env.example a uprav podľa seba
cp .env.example apps/bot/.env
cp .env.example apps/api/.env
cp .env.example apps/web/.env
```

### 3. Spustenie

#### Lokálne (bez Docker)

```bash
# Spusti MongoDB lokálne alebo použi docker-compose nižšie

# Terminal 1: API
cd apps/api && pnpm dev

# Terminal 2: Bot
cd apps/bot && pnpm dev

# Terminal 3: Web
cd apps/web && pnpm dev
```

#### S Docker

```bash
docker-compose up -d
```

Prístup:
- Web: http://localhost:3000
- API: http://localhost:3001
- MongoDB: localhost:27017

## 📝 Discord Bot Príkazy

### Základné
- `/ping` - Zobrazí ping bota
- `/prikazy` - Zoznam všetkých príkazov

### Doklady
- `/moje_doklady` - Zobrazí tvoje doklady
- Vytvorenie občianskeho preukazu (manuálne alebo náhodné údaje)
- Vodičské preukazy (skupiny B, C, D, T)
- Zbrojné preukazy (typ A, B, C, D)
- Psychotesty

### Vozidlá
- `/moje_vozidla` - Zobrazí tvoje vozidlá
- `/registrovat_vozidlo` - Registrácia nového vozidla

### Banka
- `/penazenka` - Zobrazí stav účtu
- `/vlozit_peniaze` - Vloženie peňazí
- `/vybrat_peniaze` - Výber peňazí
- `/prevod` - Prevod na iný účet
- `/vystavit_fakturu` - Vystavenie faktúry

### Ekonomika
- Platba za elektrinu
- Platba za palivo
- Platba za vodu

### Admin
- `/admin panel` - Odoslanie panelu
- `/admin garaz` - Správa garáže
- `/admin peniaze` - Správa peňazí
- `/admin varovat` - Varovanie hráča

## 🌐 Web Dashboard

Po prihlásení cez Discord uvidíš:
- Zoznam serverov kde máš práva
- Dashboard pre každý server
- Nastavenie kanálov, cien, modulov
- Správu licencií (admin)

## 📄 API Endpoints

- `GET /api/health` - Health check
- `POST /api/auth/login` - Discord OAuth login
- `GET /api/guilds` - Zoznam guildov
- `GET /api/guilds/:id/config` - Konfigurácia guildy
- `PUT /api/guilds/:id/config` - Aktualizácia konfigurácie
- `GET /api/licenses` - Zoznam licencií (admin)
- `POST /api/licenses` - Vytvorenie licencie (admin)

## 🎫 Licenčný systém

| Typ | Cena | Funkcie |
|-----|------|---------|
| BASIC | Zadarmo | Limit 25 OP, základné moduly |
| Základný | 4.99€/mes | Neobmedzené OP, web dashboard |
| Premium | 9.99€/mes | Vlastný bot, priorita |
| Navždy | 39€ | Plné vlastníctvo |

## 🤝 Podpora

- Discord: https://discord.gg/uMyKaenmzD
- Email: support@codepro.sk

## 📝 License

© 2024 CodePRO. Všetky práva vyhradené.
