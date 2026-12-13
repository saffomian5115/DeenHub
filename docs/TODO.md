# DeenHub: Final Year Project TODO

**Goal:** Purane Asma-ul-Husna page ko poora DeenHub platform banana: Quran, 5 Hadith books, 99 Names, search, bookmarks, admin panel.

**Repo:** github.com/saffomian5115/DeenHub  
**Proposal:** `proposal/DeenHub_Proposal.pdf`

## Final faisle

- Requirements: sirf proposal wali, koi extra feature nahi
- Chalega sirf laptop pe (localhost). Vercel deploy nahi
- Database: **local MongoDB** (Atlas nahi), `mongodb://127.0.0.1:27017/deenhub`
- Hadith: Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai (`fawazahmed0/hadith-api`)
- Translation: Quran aur Hadith dono me **Urdu + English**
- Stack: Next.js (App Router), Tailwind CSS, Route Handlers, NextAuth v4, MongoDB
- Deadline ki pabandi nahi

## Rule: har file ek hi baar, poori

1. Phase 1 me **file map** banega: har file ka naam, kaam, aur kis phase me banegi.
2. Phase 2 me sari shared cheezen ek saath: packages, DB models, theme, navbar (sare links), common components.
3. Login aur Bookmark button content pages se **pehle** banenge, taake pages baad me dobara na kholne pade.
4. Har phase apni nayi files banaye. Adhoori file ya "baad me add karenge" wala code nahi.
5. Purani file sirf bug fix ke liye khulegi; aisa ho to poori file replace hogi.

## Kaam ka tareeqa

1. Nayi chat me likho: **"TODO.md padho aur Phase N karo"**
2. Ek chat me ek phase. Limit beech me khatam ho to likhna: "Phase N ki ye files ban gayi hain, baqi karo".
3. Laptop pe chala ke "Done jab" check karo.
4. GitHub pe commit + push karo (`.env.local` nahi), phir `[x]` lagao.

---

## Phase 0: Setup
- [x] Node.js LTS, Git, VS Code
- [x] MongoDB Community Server (Windows service ke taur pe) + MongoDB Compass
- [x] Repo me folders: `legacy/` (purana `code/`), `web/` (naya app), `docs/`

**Done jab:** `node -v` chale aur Compass `mongodb://127.0.0.1:27017` se connect ho.

## Phase 1: Requirements aur Design (Waterfall) ✅
- [x] SRS, use case, ERD, architecture, sequence diagrams, wireframes (`docs/DeenHub_SRS_Design.docx`)
- [x] File map (`docs/FILE_MAP.md`): har phase ki files wahan se dekhni hain
- [x] Local deployment ka note SRS me

**Done jab:** dono files `docs/` me push hon aur supervisor ko dikhayi ja sakein.

## Phase 2A: Config, database, auth core
- [x] `package.json` (sare packages), config files, `.env.example`
- [x] DB connection, 8 models, search normalize helper
- [x] NextAuth setup

**Done jab:** `npm install` bina error ke ho jaye.

## Phase 2B: UI foundation
- [x] Layout, navbar, footer, home page, theme, fonts, RTL
- [x] Session / bookmarks providers, Urdu-English toggle, pagination

**Done jab:** Home page mobile aur desktop size pe theek khule. (Baqi links abhi 404 denge.)

## Phase 3: Login aur Bookmarks
- [x] Register, login, logout pages (password hashed)
- [x] Pehla admin banane ki script
- [x] Bookmark API, `BookmarkButton`, content cards, "My Bookmarks" page

**Done jab:** Register / login chale aur "My Bookmarks" page khule.

## Phase 4: 99 Names
- [x] Purane `script.js` ka data DB me seed (English meaning bhi)
- [x] Audio player aur timestamps React component me
- [x] Grid view, bookmark button
- [x] Audio file ka source note karna

**Done jab:** Purane page ka har feature naye app me chale.

## Phase 5: Quran data
- [x] Seed script: Arabic + Urdu + English
- [x] Search ke liye bina zer-zabar wala Arabic field
- [x] Verify: 114 surahs, 6236 ayaat

**Done jab:** Counts match karein.

## Phase 6: Quran pages
- [x] Surah list, reading page, ayah number se jump
- [x] Agla / pichla surah, font size, bookmark button

**Done jab:** Koi bhi ayah 2-3 clicks me khul jaye aur bookmark ho.

## Phase 7: Hadith data
- [x] 5 books ka seed script: Arabic + Urdu + English
- [x] Missing records ki report
- [x] Har book ke kuch hadith sunnah.com se milana

**Done jab:** 5 books import hon aur verification note `docs/` me ho.

## Phase 8: Hadith pages
- [x] Books, chapters, hadith list (pagination)
- [x] Hadith number se seedha open, grade (jahan data me ho), bookmark button

**Done jab:** "Book + number" se sahi hadith mile.

## Phase 9: Search
- [x] Quran, Hadith, Names me ek search
- [x] Arabic (bina harakat), Urdu, English
- [x] Filters, highlight, pagination

**Done jab:** Aam lafz ka result 2 second se kam me aaye.

## Phase 10: Admin panel
- [x] Dashboard (counts), users list
- [x] Hadith, translations, Names ka add / edit / delete
- [x] Quran ka Arabic text read-only

**Done jab:** Admin ka edit public page pe nazar aaye.

## Phase 11: Testing
- [x] Test cases table, unit tests, manual tests
- [x] Bugs fix

**Done jab:** Sab test cases pass hon.

## Phase 12: Demo aur final docs
- [x] `npm run build` + `npm start`, internet band karke demo check
- [x] Database backup (laptop kharab ho to restore ho sake)
- [x] Setup guide, final report, user manual, slides, viva practice

**Done jab:** Poora demo offline chale aur report + slides tayyar hon.
