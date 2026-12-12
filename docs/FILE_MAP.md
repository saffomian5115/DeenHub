# DeenHub File Map

Har file sirf ek phase me banegi. Sab paths `web/` ke andar hain. Language: JavaScript.

**Packages (Phase 2 me hi sab):** @fontsource/cormorant-garamond, next 16, react 19, mongoose 9, next-auth 4, bcryptjs, @fontsource/amiri, @fontsource/noto-nastaliq-urdu, tailwindcss 4, @tailwindcss/postcss, vitest

## Phase 2A: Config, database, auth core
| File | Kaam |
|---|---|
| `package.json` | packages aur scripts (dev, build, start, seed, admin, test), `"type": "module"` |
| `next.config.mjs`, `jsconfig.json`, `postcss.config.mjs` | config, `@/` alias |
| `.env.example`, `.gitignore` | MONGODB_URI, NEXTAUTH_SECRET, NEXTAUTH_URL |
| `src/lib/db.js` | MongoDB connection |
| `src/lib/auth.js` | NextAuth options, `getUser`, `requireUser`, `requireAdmin` |
| `src/lib/normalize.js` | Arabic / Urdu / English search text, regex escape |
| `src/lib/books.js` | 5 books ke slug, naam, order |
| `src/lib/keys.js` | bookmark keys |
| `src/models/User.js`, `Bookmark.js`, `Name.js`, `Surah.js`, `Ayah.js`, `Book.js`, `Chapter.js`, `Hadith.js` | 8 models |
| `src/app/api/auth/[...nextauth]/route.js` | auth handler |

`models/` aur `lib/` me relative imports with `.js` (seed scripts Node se direct chalti hain).

## Phase 2B: UI foundation
| File | Kaam |
|---|---|
| `src/app/globals.css` | green-gold theme, fonts, RTL, buttons, cards, forms, tables, language toggle CSS |
| `src/app/layout.js`, `page.js`, `not-found.js`, `error.js` | layout, home, error pages |
| `src/components/Navbar.js`, `Footer.js` | sare links (Admin link sirf admin ko) |
| `src/components/Providers.js`, `BookmarksProvider.js` | session aur bookmarks state (bookmarks ek hi baar load) |
| `src/components/LanguageToggle.js` | Urdu / English / dono |
| `src/components/Pagination.js` | page numbers |
| `src/components/Highlight.js` | search wala lafz highlight |

## Phase 3: Login aur Bookmarks
- `src/app/register/page.js`, `src/app/login/page.js`
- `src/app/api/register/route.js`
- `src/app/api/bookmarks/route.js` (GET, POST, DELETE)
- `src/app/bookmarks/page.js`
- `src/components/BookmarkButton.js`
- `src/components/cards/AyahCard.js`, `HadithCard.js`, `NameCard.js` (bookmarks, content aur search teeno me use)
- `scripts/create-admin.mjs`

## Phase 4: 99 Names
- `data/names.js` (Arabic, Roman, Urdu, English, audio timestamps)
- `scripts/seed-names.mjs`
- `src/app/names/page.js`
- `src/components/NamesPlayer.js`
- `public/audio.mp3` (`legacy/assets/` se copy)

## Phase 5: Quran data
- `scripts/seed-quran.mjs`

## Phase 6: Quran pages
- `src/app/quran/page.js`, `src/app/quran/[surah]/page.js`
- `src/components/ReaderControls.js` (ayah jump, font size)

## Phase 7: Hadith data
- `scripts/seed-hadith.mjs`
- `docs/DATA_VERIFICATION.md`

## Phase 8: Hadith pages
- `src/app/hadith/page.js`
- `src/app/hadith/[book]/page.js`
- `src/app/hadith/[book]/[chapter]/page.js`
- `src/app/hadith/[book]/number/[number]/page.js`
- `src/components/HadithJump.js`

## Phase 9: Search
- `src/lib/search.js`
- `src/app/search/page.js`

Cards `highlight` prop Phase 3 se hi lenge, isliye dobara nahi khulenge.

## Phase 10: Admin
- `src/app/admin/layout.js` (admin check), `page.js` (dashboard)
- `src/app/admin/users/page.js`, `names/page.js`, `ayahs/page.js`, `hadith/page.js`
- `src/components/admin/ContentEditor.js`
- `src/lib/adminApi.js` (admin API routes ke common helpers)
- `src/app/api/admin/names/route.js`, `ayahs/route.js`, `hadith/route.js`

## Phase 11: Testing
- `tests/normalize.test.js`, `tests/search.test.js`
- `docs/TEST_CASES.md`

## Phase 12: Demo
- `docs/SETUP_GUIDE.md`, `docs/USER_MANUAL.md`, final report, slides
