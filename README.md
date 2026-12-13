# DeenHub

**Quran, Hadith aur Allah ke 99 Naam — aik jagah, aik search, aik saaf interface mein.**

DeenHub aik web app hai jo laptop par chalta hai. Is mein Quran (Arabic + Urdu + English), 5 mashhoor Hadith books, aur 99 Names with audio hain. Sath mein unified search, login/register, bookmarks, feedback aur admin panel bhi hai. Poora app **internet ke baghair** chalta hai — fonts aur audio local hain, data pehli baar load hone ke baad apke laptop mein MongoDB ke andar rehta hai.

> Ye README new user ke liye bhi hai aur developer ke liye bhi. Upar se neechay parho: pehle app kya karta hai, phir isay kese chalana hai (step-by-step), phir user manual, phir file structure aur technical details.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites (pehle se kya chahiye)](#prerequisites-pehle-se-kya-chahiye)
- [Quick Start — 5 minute mein app chalao](#quick-start--5-minute-mein-app-chalao)
- [Windows Auto-Run (.bat)](#windows-auto-run-bat)
- [Manual Setup — step by step](#manual-setup--step-by-step)
- [Environment Variables (.env.local)](#environment-variables-envlocal)
- [Data Seed Scripts](#data-seed-scripts)
- [User Manual](#user-manual)
  - [Guest (baghair login)](#guest-baghair-login)
  - [Registered User](#registered-user)
  - [Admin](#admin)
- [Routes ki List](#routes-ki-list)
- [File Structure](#file-structure)
- [Database (Models)](#database-models)
- [Available Commands](#available-commands)
- [Testing](#testing)
- [Backup aur Restore](#backup-aur-restore)
- [Troubleshooting (masle aur unke hal)](#troubleshooting-masle-aur-unke-hal)
- [Data Sources aur Limitations](#data-sources-aur-limitations)
- [Docs Folder](#docs-folder)
- [Project kain? (BSIT FYP)](#project-kain-bsit-fyp)

---

## Features

| Feature | Detail |
|---------|--------|
| **Quran** | 114 Surahs, 6,236 Ayahs. Har ayah Arabic (Uthmani script) + Urdu (Fateh Muhammad Jalandhari) + English (Saheeh International). |
| **Surah reader** | Ayah jump (number likho, seedha wahan), font size bara/chota (yaad rehta hai), language toggle (Urdu / English / dono). |
| **Hadith** | 5 books — Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Jami at-Tirmidhi, Sunan an-Nasai. Kul ~29,011 hadith. Book → chapter → hadith (20 per page), ya hadith number daal kar seedha jump. |
| **99 Names** | Har naam: Arabic, Roman, Urdu aur English meaning. Ek hi audio file se naam-ba-naam play (har naam ke audio timestamps), poori list play, pause/resume, click karne se sirf wahi naam, keyboard arrows se agla/pichla naam. |
| **Unified Search** | Arabic (bina harakat/zer-zabar ke bhi), Urdu ya English likho — Quran, Hadith aur Names teeno mein results, matching lafz **highlight**. Reference bhi chalta hai: `2:255`, `bukhari 1`. |
| **Auth** | Register / Login (email + password, bcrypt hashing, NextAuth JWT session). Do roles: `user` aur `admin`. |
| **Bookmarks** | Har ayah, hadith aur naam par bookmark. Login ke baad saved items `/bookmarks` par aik jagah. |
| **Feedback** | Login user complaint / problem / suggestion bhej sakta hai. Admin panel mein read aur resolve. |
| **Admin Panel** | Dashboard counts, users manage (block/unblock/delete), Names add/edit/delete, Ayah translations edit (Arabic read-only), Hadith add/edit/delete. Badlao foran public pages aur search mein nazar aata hai. |
| **Blocked users** | Admin kisi user ko block kare to wo poori site se ruk jata hai (purane session bhi) — "account blocked" notice dikhta hai. |
| **Offline-ready** | Fonts npm se local, audio local file. Demo internet band karke chal sakta hai. |

Pagination, grid/list view toggle, RTL (right-to-left) Arabic/Urdu text, mobile-friendly layout — ye sab default hai.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | **Next.js 16** (App Router) + **React 19** |
| Styling | **Tailwind CSS 4** (`@tailwindcss/postcss`), custom theme in `globals.css` |
| Database | **MongoDB** (local) + **Mongoose 9** |
| Auth | **NextAuth 4** (Credentials + JWT), **bcryptjs** |
| Fonts (local) | Amiri (Arabic), Noto Nastaliq Urdu, Cormorant Garamond |
| Language | JavaScript (ESM, `"type": "module"`) |
| Testing | **Vitest** (37 tests) |

## Prerequisites (pehle se kya chahiye)

Ye cheezein ek baar install karni hai. Internet sirf is step aur pehli baar data load karne ke liye chahiye.

| Cheez | Version | Kyun chahiye | Check kese karein |
|-------|---------|--------------|-------------------|
| **Node.js LTS** | v20.19 ya zyada (v22 / v24 bhi theek) | Next.js app chalane ke liye | Terminal mein `node -v` |
| **npm** | Node ke sath aata hai | Packages install karne ke liye | `npm -v` |
| **MongoDB Community Server** | koi bhi recent | App ka data yahan rehta hai | Service chal rahi ho: `mongodb://127.0.0.1:27017` |
| **MongoDB Compass** (optional) | — | Data dekhne ke liye GUI | Compass se connect ho jana chahiye |
| **MongoDB Database Tools** (backup ke liye) | — | `mongodump` / `mongorestore` | `mongodump --version` |

**Windows par MongoDB install karte waqt:** installer mein **"Install MongoDB as a Windows Service"** tick rakho aur service autostart rakho. Phir app hamesha isay dhoond lega.

**MongoDB service manually start karna ho** to: `Win + R` → `services.msc` → **MongoDB Server** → Start. Ya terminal mein:

```powershell
net start MongoDB
```

Agar MongoDB nahi chalta, to site khali/error ayegi — pehla check hamesha yehi hai (dekho [Troubleshooting](#troubleshooting-masle-aur-unke-hal)).

## Quick Start — 5 minute mein app chalao

Agar upar wali cheezein pehle se install hain, to sirf ye karo. Terminal kholo, repo ke `web/` folder mein jao:

```bash
cd web
npm install
copy .env.example .env.local
```

Phir `.env.local` kholo, `NEXTAUTH_SECRET` ki jagah **32+ characters ki random string** likh do (template mein placeholder hai — usi ko rehne mat dena). Baqi do lines waise hi rehne do.

Ab data pehli baar load karo (internet chahiye, ~90 MB hadith data download hota hai):

```bash
npm run seed:names
npm run seed:quran
npm run seed:hadith
npm run admin     # admin account banata hai, email/password poochta hai
```

Aur chala do:

```bash
npm run build
npm start
```

Browser mein **http://localhost:3000** kholo. Bas, app chal gaya.

> **Shortcut:** Windows par sirf root folder mein `run-deenhub.bat` double-click karo — wo khud packages, build aur server sambhal kar browser khol dega. Detail neeche hai.

## Windows Auto-Run (.bat)

Repo ke root mein **`run-deenhub.bat`** hai. Is par double-click karte hi:

1. Node.js aur MongoDB check hota hai (na ho to saaf error message).
2. `.env.local` na ho to `.env.example` se ban jata hai (aur secret ke liye yaad dilata hai).
3. `node_modules` na ho to `npm install` khud ho jata hai.
4. **Pehli baar:** production build (`npm run build`) chalti hai. Baad ki dafa `.next` build mojood ho to dobara build nahi hoti — seedha server start hota hai (tez).
5. `npm start` server background mein chalti hai aur **browser automatic http://localhost:3000 khol deta hai**.
6. Band karna ho to window mein koi bhi key dabao — server stop ho jayega.

**Pehli baar chalane se pehle** ye ek baar manually kar lo (warna data khaali hoga): `seed:names`, `seed:quran`, `seed:hadith`, aur `npm run admin`. Warna bat khali database par khulegi aur pages khaali dikhenge.

**Notes:**

- Server window band hone se app band ho jata hai — ye normal hai.
- Development ke liye (code badal kar foran dekhna ho) `npm run dev` use karo; `.bat` production mode ke liye hai (demo/viva ke liye behtar, tez).
- Port 3000 busy ho to bat error dega. Us waqt: purana server band karo, ya `.env.local` mein `NEXTAUTH_URL` badal kar manual tareeqa (neeche Troubleshooting) use karo.
- Agar build purani lage (code badla hai lekin UI purana), `.bat` ko dobara chalane se pehle `web/.next` folder delete kar do — agli dafa fresh build hoga.

## Manual Setup — step by step

### Step 1: Node.js install karo

https://nodejs.org se LTS version download karke install karo. Terminal mein check karo:

```bash
node -v   # v20.19 se zyada hona chahiye
npm -v
```

### Step 2: MongoDB install karo

MongoDB Community Server install karo, installer mein **"Run as Windows Service"** tick rakho. **MongoDB Compass** bhi install karo taake data dekh sako. Compass mein `mongodb://127.0.0.1:27017` se connect karke check karo ke service chal rahi hai.

Backup/restore ke liye **MongoDB Database Tools** bhi install karke PATH mein add karo (`mongodump`, `mongorestore`).

### Step 3: Packages install karo

```bash
cd web
npm install
```

### Step 4: Environment file banao

```bash
copy .env.example .env.local   # Windows
# Mac/Linux: cp .env.example .env.local
```

`.env.local` kholo aur `NEXTAUTH_SECRET` ki jagah 32+ characters ki random string likho. Detail: [Environment Variables](#environment-variables-envlocal).

### Step 5: Data load karo (sirf pehli baar, internet chahiye)

```bash
npm run seed:names    # 99 Names
npm run seed:quran    # 114 Surahs / 6,236 Ayahs
npm run seed:hadith   # 5 books / ~29,011 Hadith (~90 MB download, phir offline cache)
npm run admin         # admin account: email + password poochta hai
```

Data check (database ke baghair):
```bash
node scripts/seed-quran.mjs --check
node scripts/seed-hadith.mjs --check
```

> ⚠️ **Warning:** seed scripts dobara chalane se admin panel mein ki gayi tabdeeliyan (edits) overwrite ho jayengi. Demo ke baad dobara seed mat chalao.

### Step 6: App chalo

```bash
# Development (code change = foran reload)
npm run dev

# Production / Demo (tez, viva ke liye yehi use karo)
npm run build
npm start
```

Browser: **http://localhost:3000**

## Environment Variables (.env.local)

File `web/.env.local` mein hoti hai (git mein nahi jati — `.gitignore` mein hai). Template: `web/.env.example`.

| Variable | Matlab | Default / Example |
|----------|--------|-------------------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/deenhub` |
| `NEXTAUTH_URL` | App ka URL (login redirect isi par banta hai) | `http://localhost:3000` |
| `NEXTAUTH_SECRET` | Session/JWT sign karne ki secret key — **32+ random characters** | khud banao, kisi ko mat batao |

Koi bhi badlo to server restart karo (`npm start` dobara). Port badlo to `NEXTAUTH_URL` bhi matching badlo.

## Data Seed Scripts

`web/scripts/` mein teen seed scripts aur ek admin script hai. Sab `node --env-file=.env.local` se chalte hain (variable `package.json` scripts mein set hai).

| Script | Command | Kya karta hai |
|--------|---------|---------------|
| Seed Names | `npm run seed:names` | `data/names.js` (99 naam, audio timestamps) database mein dalta hai |
| Seed Quran | `npm run seed:quran` | Pehle `data/quran/*.json` cache (repo mein mojood) se, warna `quran-api` se. 114 surah / 6,236 ayah |
| Seed Hadith | `npm run seed:hadith` | `fawazahmed0/hadith-api` se 5 books (Arabic/Urdu/English, chapters, grades) — ~90 MB, `node_modules/.cache/deenhub-hadith` mein cache. Baad mein offline bhi chalega |
| Create Admin | `npm run admin` | Interactive: naam/email/password lekar admin user banata hai |

Data ki saafai (kon se records khaali skipp hue, kis mein Urdu nahi hai waghera) `docs/DATA_VERIFICATION.md` mein table mein di hai.

## User Manual

### Guest (baghair login)

Login **kisi cheez ko dekhne ke liye zaroori nahi**. Sirf bookmark, feedback aur admin ke liye login chahiye.

- **Home (`/`)** — Bismillah, search box, aur Quran / Hadith / 99 Names ke bade cards.
- **Quran (`/quran`)** — 114 surahs ki list (naam Arabic + English, meaning, Makki/Madani, ayah count). Kisi surah par click karo to har ayah Arabic + Urdu + English mein dikhti hai.
  - **Go to ayah:** number likho, seedha us ayah par jump.
  - **Font size A− / A+**: Arabic text bara/chota; pasand browser mein yaad rehti hai.
  - **Language toggle** (navbar): Urdu / English / dono ek sath.
  - Grid/list view toggle bhi hai; pasand yaad rehti hai.
- **Hadith (`/hadith`)** — 5 books (Arabic/Urdu naam, hadith count). Book kholo → chapters list → chapter kholo to **20 hadith per page** (pagination). Ya **"Hadith number"** mein number likh kar seedha us hadith par jao.
  - Jis hadith ki Urdu translation dataset mein nahi, wahaan "translation not available" style mein Arabic/English dikhta hai (crash nahi hota).
  - Kuch books mein grades (sahih/hasan waghera) bhi dikhte hain jahan dataset mein mojood hon.
- **99 Names (`/names`)** — Har naam ka Arabic calligraphy style text, Roman, Urdu khatrab, English meaning.
  - **Play** dabao to poori audio (3.9 MB `audio.mp3`) chalti hai aur current naam highlight hota hai.
  - Kisi naam par click karo to sirf wahi naam audio ka uska hissa chalta hai.
  - **Keyboard:** left/right arrows se agla/pichla naam.
- **Search (`/search`)** — Arabic (zer-zabar ke baghair bhi likho to milta hai), Urdu ya English lafz likho. Results **Quran / Hadith / Names** sections mein aate hain, match hua lafz gold highlight.
  - Type filter: All / Quran / Hadith / Names.
  - Reference search: `2:255` (Surah 2, Ayah 255) ya `bukhari 1` (Bukhari, Hadith 1) seedha wahi kholega.
- **Feedback (`/feedback`)** — login ke baad: type chuno (complaint/problem/suggestion/other), subject aur message likho, bhej do.

### Registered User

- **Register (`/register`)** — naam, email, password. Wahi email dobara register karne par error: "already exists".
- **Login (`/login`)** — email + password. Ghalat password par error; server band nahi hota.
- **Bookmark** — Har ayah card, hadith card aur naam card par bookmark button hai. Login nahi to Likash page par bhej deta hai. Dobara dabane se bookmark hat jata hai.
- **My Bookmarks (`/bookmarks`)** — teeno qisam ke saved items aik page par, wahan se bhi hata sakte ho. Bookmarks server (database) mein save hote hain — doosri machine/browser se bhi milenge.
- **Logout** — navbar se ek click.

### Admin

Admin account `npm run admin` se banta hai. Admin login ke baad navbar mein **Admin** link aata hai (`/admin`). Normal user admin pages nahi khol sakta (redirect `/`).

| Page | Kya hota hai |
|------|--------------|
| **Dashboard** (`/admin`) | Counts: users, names, ayahs, hadith + hadith-per-book breakdown |
| **Users** (`/admin/users`) | Sab users ki list (naam, email, role, status, join date). Khud ko chhor kar kisi ko **block / unblock / delete** karo. Blocked user poori site se ruk jata hai. Delete karne par uske bookmarks aur feedback bhi delete ho jate hain |
| **Names** (`/admin/names`) | Naam add/edit/delete (Arabic, Roman, Urdu, English, audio timestamps). Script check hota hai: Arabic field mein Urdu letters, English mein Urdu letters nahi chalte |
| **Ayahs** (`/admin/ayahs`) | Sirf Urdu/English **translations edit**. Arabic text read-only hai |
| **Hadith** (`/admin/hadith`) | Hadith add/edit/delete (book, chapter, number, Arabic/Urdu/English) |
| **Feedback** (`/admin/feedback`) | Users ke feedback messages; `new` → `resolved` mark karo |

Edit save karte hi public pages aur search mein badlao **foran** nazar aata hai (search fields automatic recompute hote hain). Hadith/Name delete karne par uske bookmarks bhi automatic hat jate hain.

## Routes ki List

### Pages

| Route | Kya hai | Login? |
|-------|---------|--------|
| `/` | Home | nahi |
| `/quran`, `/quran/[surah]` | Surah list / reader | nahi |
| `/hadith`, `/hadith/[book]`, `/hadith/[book]/[chapter]`, `/hadith/[book]/number/[number]` | Books / chapters / chapter page / number jump | nahi |
| `/names` | 99 Names + audio player | nahi |
| `/search` | Unified search | nahi |
| `/register`, `/login` | Auth pages | — |
| `/bookmarks` | Saved items | haan |
| `/feedback` | Feedback bhejna | haan |
| `/admin`, `/admin/users`, `/admin/names`, `/admin/ayahs`, `/admin/hadith`, `/admin/feedback` | Admin panel | sirf admin |

### API Routes

| Route | Methods | Kaam |
|-------|---------|------|
| `/api/register` | POST | Naya user (password bcrypt hash) |
| `/api/auth/[...nextauth]` | GET, POST | NextAuth handler |
| `/api/bookmarks` | GET, POST, DELETE | User ke bookmarks |
| `/api/feedback` | POST | Feedback submit (blocked user ko 403) |
| `/api/admin/names` | POST, PUT, DELETE | Names CRUD |
| `/api/admin/ayahs` | PUT | Ayah translations edit |
| `/api/admin/hadith` | POST, PUT, DELETE | Hadith CRUD |
| `/api/admin/users` | POST | block / unblock / delete |
| `/api/admin/feedback` | POST | Feedback status `resolved` |

## File Structure

```
DeenHub/                          <- repo root
├── README.md                     <- ye file
├── run-deenhub.bat               <- Windows: double-click, app + browser auto-open
├── docs/                         <- project documents
│   ├── SETUP_GUIDE.md            <- setup (windows laptop, offline demo)
│   ├── USER_MANUAL.md            <- user manual
│   ├── TEST_CASES.md             <- 37 automated + 35 manual test cases
│   ├── DATA_VERIFICATION.md      <- hadith/quran data ki checking, missing translations list
│   ├── FINAL_REPORT.md           <- BSIT FYP final report draft
│   ├── FILE_MAP.md               <- har file kab bani, kis phase mein
│   └── DeenHub_SRS_Design.docx   <- SRS + diagrams (ERD, use case, architecture...)
└── web/                          <- asal Next.js app (saara code yahan hai)
    ├── package.json              <- packages + scripts (dev/build/start/seed/admin/test)
    ├── next.config.mjs           <- Next config (reactStrictMode)
    ├── jsconfig.json             <- "@/" alias -> ./src/*
    ├── postcss.config.mjs        <- Tailwind CSS 4 plugin
    ├── .env.example              <- env template (copy karke .env.local banao)
    ├── .env.local                <- aapki asal secrets (git mein NAHI jati)
    ├── .gitignore
    ├── data/
    │   ├── names.js              <- 99 Names ka static data + audio timestamps
    │   └── quran/*.json          <- Quran cache (Arabic/Urdu/English/info) — offline seed ke liye
    ├── public/
    │   ├── logo.png              <- site logo
    │   └── audio.mp3             <- 99 Names recitation audio (3.9 MB)
    ├── scripts/
    │   ├── seed-names.mjs        <- Names DB mein dalo
    │   ├── seed-quran.mjs        <- Quran DB mein dalo (--check bhi hai)
    │   ├── seed-hadith.mjs       <- Hadith DB mein dalo (--check, ~90 MB download pehli baar)
    │   └── create-admin.mjs      <- admin account banao
    ├── tests/
    │   ├── normalize.test.js     <- Arabic/Urdu/English search normalize tests (18)
    │   ├── keys.test.js          <- bookmark keys tests (3)
    │   └── search.test.js        <- search query parsing tests (16)
    └── src/
        ├── app/                  <- Pages + API routes (Next.js App Router)
        │   ├── layout.js         <- root layout: fonts, navbar, footer, blocked-user gate
        │   ├── globals.css       <- green-gold theme, RTL, language toggle CSS
        │   ├── page.js           <- home
        │   ├── not-found.js, error.js
        │   ├── quran/  hadith/  names/  search/
        │   ├── login/  register/  bookmarks/  feedback/
        │   ├── admin/            <- admin pages (layout guard + dashboard + CRUD pages)
        │   └── api/              <- register, bookmarks, feedback, auth, admin APIs
        ├── components/
        │   ├── Navbar.js, Footer.js, Providers.js, BookmarksProvider.js
        │   ├── LanguageToggle.js, ViewToggle.js, Pagination.js, Highlight.js
        │   ├── ReaderControls.js (ayah jump + font size), HadithJump.js
        │   ├── NamesPlayer.js    <- audio player (play/pause/arrows/per-name)
        │   ├── BookmarkButton.js, FeedbackForm.js, BlockedNotice.js
        │   ├── cards/            <- AyahCard, HadithCard, NameCard (har jagah reuse)
        │   └── admin/            <- ContentEditor, UserActions, FeedbackActions
        ├── lib/
        │   ├── db.js             <- MongoDB connection
        │   ├── auth.js           <- NextAuth options, getUser, requireUser, requireAdmin, blocked gate
        │   ├── normalize.js      <- search text normalize (Arabic harakat hatana waghera)
        │   ├── search.js         <- query parse (2:255, bukhari 1), word regex, filter builder
        │   ├── script.js         <- field script validation (Arabic field mein Urdu letters rok)
        │   ├── books.js          <- 5 hadith books ke slug/naam/order
        │   ├── keys.js           <- bookmark keys (ayahKey, hadithKey, nameKey, parseKey)
        │   └── adminApi.js       <- admin API helpers (auth guard, clean text, numbers)
        └── models/               <- Mongoose models (9 collections, neeche dekho)
```

## Database (Models)

MongoDB database ka naam **`deenhub`** hai (default URI: `mongodb://127.0.0.1:27017/deenhub`). 9 collections hain:

| Model | Collection ka kaam | Khas fields |
|-------|-------------------|-------------|
| `User` | Registered users | `name`, `email` (unique), `passwordHash` (select:false), `role` (user/admin), `blocked` |
| `Bookmark` | User ke saved items | `userId`, `type` (ayah/hadith/name), `key` — teeno ka unique index |
| `Feedback` | User feedback | `userId`, `name`/`email` snapshot, `type`, `subject`, `message`, `status` (new/resolved) |
| `Name` | 99 Names | `number` (unique), arabic/roman/urdu/english, `audioStart`/`audioEnd`, search fields |
| `Surah` | 114 Surahs | `number` (unique), names, `revelation`, `ayahCount` |
| `Ayah` | 6,236 Ayahs | `surah`+`ayah` unique, arabic/urdu/english, `searchAr/Ur/En` |
| `Book` | Hadith books meta | `slug` (unique), names, `order`, `hadithCount` |
| `Chapter` | Hadith chapters | `book`+`number` unique, `firstHadith`/`lastHadith` |
| `Hadith` | ~29,011 Hadith | `book`+`number` unique, `chapter`, arabic/urdu/english, `grades[]`, search fields |

**Search fields** (`searchAr`, `searchUr`, `searchEn`) har record par pehle se normalize karke rakhe hote hain, isliye search tez hai. Arabic search harakat (zer/zabar) hata kar match karta hai — `بِسْمِ` aur `بسم` dono milenge.

## Available Commands

Saare commands `web/` folder se chalao:

| Command | Kya karta hai |
|---------|---------------|
| `npm run dev` | Development server (port 3000, live reload) |
| `npm run build` | Production build (`.next/` banti hai) |
| `npm start` | Production server (build ke baad) |
| `npm run seed:names` | 99 Names load karo |
| `npm run seed:quran` | Quran load karo (`--check` flag se sirf check) |
| `npm run seed:hadith` | Hadith load karo (`--check` flag se sirf check) |
| `npm run admin` | Admin account banao (interactive) |
| `npm test` | Vitest: 37 automated tests |

## Testing

```bash
cd web
npm test
```

- **37 automated tests** pass hone chahiye (3 files): `tests/normalize.test.js` (18), `tests/search.test.js` (16), `tests/keys.test.js` (3). Ye DB ke baghair chalte hain.
- **35 manual test cases** `docs/TEST_CASES.md` mein hain (auth, bookmarks, Quran, Hadith, Names, search, admin, UI, NFR). Real MongoDB + browser se khud run karke "Actual/Status" bharo.
- **Data verification**: `node scripts/seed-quran.mjs --check` aur `node scripts/seed-hadith.mjs --check`; manual sunnah.com matching table `docs/DATA_VERIFICATION.md` mein hai.

## Backup aur Restore

**Backup** (MongoDB Database Tools chahiye) — `web/` se:

```bash
mongodump --uri="mongodb://127.0.0.1:27017/deenhub" --out=backup
```

**Restore** (nayi/kharab machine par, MongoDB install karke):

```bash
mongorestore --uri="mongodb://127.0.0.1:27017" --drop backup
```

Backup folder (`backup/`) USB ya Google Drive par rakho. Sirf seed dobara chalane se users/bookmarks/admin edits **wapas nahi** aate — isliye backup hi behtar hai.

## Troubleshooting (masle aur unke hal)

| Masla | Hal |
|-------|-----|
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB service start karo: `services.msc` → MongoDB Server → Start, ya terminal: `net start MongoDB` |
| Login ke baad wapas login par aa jata hai | `.env.local` mein `NEXTAUTH_SECRET` aur `NEXTAUTH_URL` check karo, phir server restart |
| "Account blocked" notice | Admin ne is account ko block kiya hai — admin se unblock karwao (`/admin/users`) |
| Port 3000 masroof / `EADDRINUSE` | Purana server band karo, ya `npm start -- -p 3001` chalao **aur** `.env.local` mein `NEXTAUTH_URL=http://localhost:3001` bhi badlo |
| Pages khali (koi surah/hadith nahi) | Seed scripts nahi chali — `npm run seed:names`, `seed:quran`, `seed:hadith` dobara chalao (internet pehli baar chahiye hoga) |
| Build ke baad purana UI dikhe | `web/.next` folder delete karke `npm run build` dobara, phir `npm start` |
| `node -v` error / command not found | Node.js install nahi — [Prerequisites](#prerequisites-pehle-se-kya-chahiye) dekho, phir naya terminal kholo |
| `.bat` "Node nahi mila" | Node.js install karo ya PATH mein add karo, phir dobara double-click |
| Seed hadith download fail | Internet check karo (pehli baar ~90 MB aata hai, baad mein cache se offline) |
| Search mein kuch nahi milta | Pehle seed chala hai ya nahi check karo; phir chhota lafz try karo (`mercy`, `2:255`) |

## Data Sources aur Limitations

| Data | Source |
|------|--------|
| Quran | [fawazahmed0/quran-api](https://github.com/fawazahmed0/quran-api) — Uthmani Arabic, Urdu: Fateh Muhammad Jalandhari, English: Saheeh International (Umm Muhammad). Repo mein cache `web/data/quran/` mein hai |
| Hadith | [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api) — 5 books, Arabic/Urdu/English editions, chapters aur grades |
| 99 Names audio | Recitation audio file (`public/audio.mp3`), naam-wise timestamps project mein banaye gaye |

**Limitations (maloom hain, chhupaye nahi):**

- Kuch hadith ka **Urdu translation dataset mein maujood nahi** (Bukhari 564, Muslim 23, Nasai 1809 waghera) — un pageon par Arabic/English dikhta hai. Detail: `docs/DATA_VERIFICATION.md`.
- Muslim ke 122 records mein Arabic/English nahi; chapter names sirf English mein hain; grades sirf Abu Dawud/Tirmidhi/Nasai mein hain.
- Hadith numbers dataset ke follow karte hain (kuch `12.2` jaise fractional hain), isliye sunnah.com se numbering farq ho sakta hai — text match karo, sirf number nahi.
- Audio YouTube recitation se liya gaya hai; timestamps khud banaye gaye hain.

## Docs Folder

| File | Kya hai |
|------|---------|
| `docs/SETUP_GUIDE.md` | Windows laptop setup + offline demo checklist + backup |
| `docs/USER_MANUAL.md` | Chhota user manual (guest/user/admin) |
| `docs/TEST_CASES.md` | Automated (37) + manual (35) test cases |
| `docs/DATA_VERIFICATION.md` | Data ki automatic + manual (sunnah.com) checking |
| `docs/FINAL_REPORT.md` | BSIT final report draft (Word mein paste karke format lagana hai) |
| `docs/FILE_MAP.md` | Har file ki phase-wise map |
| `docs/DeenHub_SRS_Design.docx` | SRS document + diagrams (ERD, use case, architecture, sequence, wireframes) |

## Project kain? (BSIT FYP)

DeenHub BSIT final year project hai (student: Sarfraz). Pehle wale Asma-ul-Husna page (sirf 99 names + audio) ka upgrade hai. Tariqa: Waterfall model, 12 phases mein implementation. Scope: Quran + 5 hadith books + 99 names + search + login/bookmarks + admin panel. Scope se bahar: cloud deployment, tafseer, mobile app — ye mustaqbil ka kaam hai. Detail `docs/FINAL_REPORT.md` mein hai.
