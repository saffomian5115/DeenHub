# DeenHub: Test Cases

**Status key:** PASS = automated test chala aur pass hua. MANUAL = laptop par real MongoDB + browser se tum khud test karo, aur "Actual/Status" column bharo.

## A. Automated tests (`npm test`)

Result: **3 files, 37 tests, sab PASS** (sandbox mein). Ye tests DB ke baghair chalte hain.

| ID | File | Kya check hota hai | Status |
|----|------|--------------------|--------|
| A1 | tests/normalize.test.js | Arabic harakat/tatweel hatna, alef/yeh/kaf/heh forms aik karna | PASS |
| A2 | tests/normalize.test.js | English: lowercase, accents/apostrophe hatna | PASS |
| A3 | tests/normalize.test.js | Arabic script ki pehchan, query normalize, `buildSearch`, `escapeRegex`, `highlightRegex` | PASS |
| A4 | tests/keys.test.js | Bookmark keys (`2:255`, `bukhari:1`, `5`) banana aur `parseKey` (sahi/ghalat input) | PASS |
| A5 | tests/search.test.js | `parseQuery` (`2:255`, `bukhari 1`, 100 chars / 6 words limit) | PASS |
| A6 | tests/search.test.js | `wordRegex` / `buildFilter`: Arabic substring, English word-start ("man" se "mankind" milta hai, "human" nahi), AND across words | PASS |
| A7 | (mutation check) | normalize.js jaan-boojh kar bigaara to 4 tests fail hue, yani tests asli code pakadte hain; wapas theek karke 37/37 pass | PASS |

## B. Manual tests (laptop par, local MongoDB ke saath)

Pehle: `npm run seed:names`, `npm run seed:quran`, `npm run seed:hadith`, `npm run admin`, phir `npm run dev`.

| ID | Area | Steps | Expected | Actual | Status |
|----|------|-------|----------|--------|--------|
| M1 | Auth | /register par naya user banao | Account ban jaye, login ho sake | | |
| M2 | Auth | Wahi email dobara register karo | Error "already exists" | | |
| M3 | Auth | Ghalat password se login | Error dikhe, login na ho | | |
| M4 | Auth | Logout | Navbar guest state mein aa jaye | | |
| M5 | Bookmarks | Login baghair ayah par bookmark dabao | Login par bheje / prompt | | |
| M6 | Bookmarks | Ayah, hadith, name bookmark karo | /bookmarks mein teeno dikhen | | |
| M7 | Bookmarks | Bookmark hatao, page refresh | Hata rahe | | |
| M8 | Quran | /quran | 114 surahs ki list | | |
| M9 | Quran | /quran/2 | Arabic + Urdu + English, 286 ayahs, pagination | | |
| M10 | Quran | Ayah jump `255`, phir `999` | 255 par jaye; 999 reject | | |
| M11 | Quran | Font size badhao, refresh | Size yaad rahe | | |
| M12 | Quran | Language toggle (Urdu/English) | Translation switch ho | | |
| M13 | Hadith | /hadith, har book kholo (5 books) | Chapters ki list | | |
| M14 | Hadith | Chapter kholo | 20 hadith per page | | |
| M15 | Hadith | Jump `bukhari` 1 aur 7000 | Hadith khule; ghalat number par error | | |
| M16 | Hadith | Wo hadith jis ka Urdu nahi | Page crash na ho, Arabic/English dikhe | | |
| M17 | Hadith | 5 hadith sunnah.com se match karo | Arabic aur number match (DATA_VERIFICATION.md mein likho) | | |
| M18 | Names | /names, Play | Audio chale, naam highlight ho | | |
| M19 | Names | Aik naam click | Sirf wahi naam chale aur ruk jaye | | |
| M20 | Names | Pause / Resume / arrow keys / last name | Theek kaam kare | | |
| M21 | Search | "mercy" | Quran, Hadith, Names mein results | | |
| M22 | Search | Arabic word (baghair harakat) | Harakat wale text se bhi mile | | |
| M23 | Search | `2:255`, `bukhari 1` | Seedha wahi reference | | |
| M24 | Search | Khali / bohat lamba query | Graceful message | | |
| M25 | Search | Result par pagination | Agla page theek | | |
| M26 | Admin | Normal user /admin kholay | Access na mile (redirect/403) | | |
| M27 | Admin | Admin login, /admin | Dashboard counts | | |
| M28 | Admin | Name edit, save | Public /names par badlao nazar aaye | | |
| M29 | Admin | Ayah ki translation edit | Badle; Arabic edit na ho sake | | |
| M30 | Admin | Hadith add/edit/delete | Search mein bhi update; delete par uske bookmarks ghayab | | |
| M31 | Admin | /admin/users | Users ki list | | |
| M32 | UI | 390px (mobile) par har page | Layout na toote | | |
| M33 | UI | Ghalat URL (/quran/500, /hadith/xyz) | 404 page | | |
| M34 | NFR | Search ka waqt | 1 second se kam | | |
| M35 | NFR | Internet band karke demo | Sab chale (fonts npm se local hain) | | |

## C. Sandbox mein pehle ho chuki verification (mocks / fake DB ke saath)

| Phase | Kya verify hua |
|-------|----------------|
| 2 | `next build`, home page desktop/mobile, menu toggle |
| 3 | Register validation / 409, role hamesha "user", bookmarks API 401/400/404/201 |
| 4 | Audio player (Playwright): play/pause, single name, arrow keys, `#name-5` |
| 5, 7 | Seed `--check`: Quran 114 / 6236; Hadith 29,011 |
| 6, 8 | Pages aur 404s, ayah/hadith jump (Playwright) |
| 9 | Search asli data par in-memory fake DB ke saath, 51–165 ms |
| 10 | Admin API guards 401/403, CRUD, search recompute, bookmark cleanup |

**Zaroori note:** sandbox mein MongoDB nahi tha, is liye real DB ke saath login, seed writes aur admin pages sirf tumhare laptop par test honge (section B).
