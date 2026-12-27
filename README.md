# DeenHub

**Quran, Hadith aur Allah ke 99 Naam: aik jagah, aik search, aik saaf interface mein.**

DeenHub aik web app hai jo aap ke apne computer par chalta hai. Is mein Quran (Arabic, Urdu, English), 5 Hadith books, audio ke saath 99 Names, AI-powered search, bookmarks, feedback, admin panel aur do 3D pages (Hajj/Umrah guide aur Hadith library) hain. Data aap ke computer ke MongoDB mein rehta hai.

Ye BSIT Final Year Project hai (Sarfraz).

> **Naye user ho?** Seedha [Setup Guide](#setup-guide) par jao aur steps tarteeb se follow karo. Coding aana zaroori nahi.

## Table of Contents

1. [Features](#features)
2. [Tech Stack](#tech-stack)
3. [Pre-requisites](#pre-requisites)
4. [Setup Guide](#setup-guide)
5. [Rozana App Chalana](#rozana-app-chalana)
6. [AI Search Setup (optional)](#ai-search-setup-optional)
7. [User Manual](#user-manual)
8. [File Structure](#file-structure)
9. [Developer Reference](#developer-reference)
10. [Backup aur Restore](#backup-aur-restore)
11. [Troubleshooting](#troubleshooting)
12. [Data Sources aur Limitations](#data-sources-aur-limitations)

---

## Features

| Feature | Detail |
|---|---|
| **Quran** | 114 Surahs, 6,236 Ayahs: Arabic (Uthmani), Urdu (Fateh Muhammad Jalandhari), English (Saheeh International) |
| **Hadith** | Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Jami at-Tirmidhi, Sunan an-Nasai (taqreeban 29,000 hadith) |
| **99 Names** | Arabic, Roman, Urdu aur English meaning, audio player ke saath |
| **3D Pages** | 3D Hajj aur Umrah guide, aur 3D Hadith library. Dono `three.js` se bante hain aur internet maangte hain |
| **AI Search** | Roman Urdu, Urdu, English ya Arabic mein sawal likho (Google Gemini). AI sirf search ke lafz samajhta hai, dikhaya jane wala har text database se aata hai |
| **Simple Search** | AI ke baghair lafz aur reference search (`2:255`, `bukhari 1`) |
| **Accounts** | Register, login, do roles (`user`, `admin`) |
| **Bookmarks** | Ayah, hadith aur naam save karo |
| **Feedback** | User complaint ya suggestion bheje, admin panel mein dekhe |
| **Admin Panel** | Dashboard, users (block/delete), content edit, feedback |

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Styling | Tailwind CSS 4 |
| Database | MongoDB (local), Mongoose 9 |
| Auth | NextAuth 4, bcryptjs |
| AI | Google Gemini API (optional) |
| Testing | Vitest |

---

## Pre-requisites

Ye cheezein computer par pehle install honi chahiye:

| Software | Zaroori? | Kahan se | Check |
|---|---|---|---|
| **Node.js** (LTS 22.12 ya zyada recommended; app 20.19+ par, `npm test` 22.12+ par) | Haan | https://nodejs.org | `node -v` |
| **MongoDB Community Server** | Haan | https://www.mongodb.com/try/download/community | Compass se connect karke |
| **MongoDB Compass** | Optional | MongoDB installer ke saath | Data dekhne ka GUI |
| **Git** | Optional | https://git-scm.com | `git --version` |
| **MongoDB Database Tools** | Sirf backup ke liye | https://www.mongodb.com/try/download/database-tools | `mongodump --version` |
| **Gemini API key** | Sirf AI search ke liye | https://aistudio.google.com/apikey | - |

**Internet kab chahiye?** Installation, `npm install`, pehli baar data load karne aur AI search ke liye. Baaki app (parhna, audio, simple search) offline chalti hai.

---

## Setup Guide

Commands Windows ke hisab se hain. Mac/Linux mein jahan farq hai wahan likha hai.

### Step 1: Node.js install karo

Website se LTS version download karke install karo, phir **naya** terminal (Command Prompt / PowerShell / VS Code terminal) khol kar check karo:

```bash
node -v
npm -v
```

Dono version number dikhayen to theek hai.

### Step 2: MongoDB install karo

1. MongoDB Community Server install karo.
2. Installer mein **"Install MongoDB as a Service"** tick rehne do.
3. MongoDB Compass khol kar `mongodb://127.0.0.1:27017` par **Connect** karo. Connect ho jaye to MongoDB chal raha hai.

Database khud banana nahi padta, app `deenhub` naam ka database khud bana leti hai.

### Step 3: Project download karo

Git se:

```bash
git clone https://github.com/saffomian5115/DeenHub.git
cd DeenHub
```

Ya GitHub page par **Code → Download ZIP** karke extract karo.

### Step 4: Packages install karo

Saari npm commands `web` folder ke andar se chalti hain:

```bash
cd web
npm install
```

### Step 5: Environment file banao

```bash
copy .env.example .env.local
```

(Mac/Linux: `cp .env.example .env.local`)

`web/.env.local` ko VS Code ya Notepad mein kholo:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/deenhub
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=yahan-32-ya-zyada-random-characters-likho
GEMINI_API_KEY=
```

> Template mein `GEMINI_API_KEY=tumhari-key` likha hota hai. Key nahi hai to `tumhari-key` mita do.

| Variable | Matlab |
|---|---|
| `MONGODB_URI` | Database ka address. Default hi rehne do |
| `NEXTAUTH_URL` | App ka address. Port badlo to ye bhi badlo |
| `NEXTAUTH_SECRET` | Login sessions ki secret key. **Template wali value zaroor badlo** |
| `GEMINI_API_KEY` | AI search ki key. Nahi hai to khali chhor do |
| `GEMINI_MODEL` | Optional. Default: `gemini-3.5-flash-lite` |

Random secret is command se ban sakti hai:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> `.env.local` mein aap ki private keys hain. Isay kisi ko mat bhejo aur GitHub par mat daalo (`.gitignore` isay pehle hi rokta hai).

### Step 6: Data load karo (sirf pehli baar)

MongoDB chal raha ho aur internet on ho:

```bash
npm run seed:names
npm run seed:quran
npm run seed:hadith
```

- Names aur Quran ka data project mein mojood hai, jaldi load ho jata hai.
- Hadith taqreeban 90 MB download karta hai, is liye thoda waqt lagega.

### Step 7: Admin account banao

```bash
npm run admin
```

Email, naam aur password (8 se 72 characters) poochega. Agar email pehle se registered hai to wahi account admin ban jayega.

### Step 8: App chalao

```bash
npm run build
npm start
```

Browser mein **http://localhost:3000** kholo. Setup mukammal.

### Setup check

- [ ] Quran page par 114 surahs dikhti hain
- [ ] Hadith page par 5 books dikhti hain
- [ ] 99 Names page par audio chalti hai
- [ ] 3D icon par click karne se `/3d` page khulta hai aur us par do cards dikhte hain
- [ ] Admin account se login par navbar mein **Admin** icon aata hai

---

## Rozana App Chalana

### Aasan tareeqa (Windows)

Project ke main folder mein **`run-deenhub.bat`** par double-click karo. Ye:

1. Node.js check karta hai aur MongoDB service start karne ki koshish karta hai
2. `.env.local` na ho to bana deta hai
3. Packages na hon to `npm install` chalata hai
4. Build na ho to `npm run build` chalata hai
5. Server start karke browser khol deta hai

Band karne ke liye us window mein **Ctrl + C** dabao.

> Bat file data load nahi karti aur admin nahi banati. Pehli baar Step 6 aur 7 khud karne hain.

### Terminal se

```bash
cd web
npm start
```

Code mein kaam kar rahe ho to `npm run dev` use karo (changes foran nazar aate hain).

> Code badalne ke baad `npm start` ya `.bat` use karne se pehle `npm run build` dobara chalao (ya `web/.next` folder delete karke `.bat` chalao).

---

## AI Search Setup (optional)

1. https://aistudio.google.com/apikey par Google account se login karke API key banao.
2. `web/.env.local` mein likho: `GEMINI_API_KEY=apni-key`
3. Server band karke dobara start karo.

**Kaise kaam karta hai:**

- "pareshan hoon" jaisi query ko AI sabr, sukoon, tawakkul jaise search lafzon mein badalta hai.
- Ayat ya hadith AI se **nahi** aati, sirf database se aati hai.
- Key na ho to app normal lafz search use karti hai.
- Internet na ho, key ghalat ho ya free limit khatam ho to "AI search abhi available nahi" ka note aata hai aur simple search ke results dikhte hain.
- AI search mein aap ki likhi query Google ko jati hai. Ye nahi chahte to **Simple search** chuno.

---

## User Manual

### Guest (baghair login)

Parhne aur search ke liye login zaroori nahi.

**Upar ke menu (navbar) se:** Home, Quran, Hadith, 99 Names, Search, Bookmarks, Feedback, 3D aur Login. Navbar mein sirf icons hain; har icon par mouse le jao to uska naam dikhta hai (mobile par tap karo). Translation language (Urdu + English / Urdu / English) bhi yahin se chunte hain.

#### 3D pages

1. Navbar mein **3D** (cube) icon dabao. `/3d` page khulta hai.
2. Wahan do cards hain: **3D Hajj and Umrah Guide** aur **3D Hadith Library**.
3. Card par click karo. Page naye tab mein khulta hai.

Dono pages internet maangte hain kyunki `three.js` library `cdn.jsdelivr.net` se aati hai. Home page par bhi ye dono cards hain.

#### Quran parhna

1. **Quran** kholo aur surah par click karo.
2. **Go to ayah** mein number likh kar **Go** dabao.
3. **A−** / **A+** se text size chhota ya bara karo.

#### Hadith parhna

1. **Hadith** kholo aur book chuno.
2. Chapter kholo (aik page par 20 hadith).
3. Ya **Go to Hadith number** mein number likh kar seedha jao.

#### 99 Names

| Kaam | Tareeqa |
|---|---|
| Sab naam silsile se sunna | **▶ Play** button ya keyboard **Space** |
| Rokna | **❚❚ Pause** ya **Space** |
| Agla / pichla naam | **›** **‹** buttons ya arrow keys |
| Sirf aik naam sunna | Us naam ke card par click |
| Awaaz | **Volume** slider |

Lists wale pages par grid/list ka icon button bhi hai.

#### Search

1. **Search** kholo aur query likho.
2. Chaho to type chuno: All, Quran, Hadith ya 99 Names.
3. Hadith ke liye khaas book bhi chun sakte ho.
4. **AI search** ya **Simple search** chuno, phir **Search** dabao.

| Misaal | Kya milega |
|---|---|
| `pareshani me kya parhun` | Mutaliqa ayaat aur ahadith (AI search) |
| `maa baap ke huqooq` | Waalidain ke baare mein results (AI search) |
| `صبر` | Jin mein ye lafz hai |
| `mercy` | English translation mein search |
| `2:255` | Surah 2, Ayah 255 |
| `bukhari 1` | Sahih al-Bukhari, Hadith 1 |

"All" mein har section ke 5 results dikhte hain, baaqi ke liye **View all** dabao.

### Registered User

| Kaam | Tareeqa |
|---|---|
| Account banana | **Login** → **Register**: naam, email, password (8+ characters) |
| Bookmark karna | Kisi ayah, hadith ya naam par **☆ Bookmark** |
| Bookmark hatana | **★ Saved** par dobara click |
| Saved items dekhna | **Bookmarks** page |
| Feedback bhejna | **Feedback**: type chuno, message likho, **Send to admin** |
| Logout | Navbar mein **Logout** |

### Admin

Admin account se login karo, navbar mein **Admin** par click karo.

| Tab | Kya kar sakte ho |
|---|---|
| **Dashboard** | Users, bookmarks, content aur naye feedback ki ginti |
| **Users** | Block, unblock ya delete karo (apne aap ko nahi). Delete karne par us user ke bookmarks aur feedback bhi mit jate hain |
| **Feedback** | New / Resolved messages: resolve, reopen ya delete |
| **Names** | Naam add, edit, delete |
| **Quran translations** | Sirf Urdu/English translation edit. Arabic text badla nahi ja sakta |
| **Hadith** | Book aur number se dhoondo, edit ya delete karo; **Add a Hadith** se naya daalo |

Har field sirf apni language leta hai (misaal: Urdu field mein English letters type nahi hote). Save karte hi badlao site aur search mein nazar aata hai.

**Blocked user** ko poori site ki jagah "Account blocked" ki screen dikhti hai.

---

## File Structure

```
DeenHub/
├── README.md                  # Ye file
├── run-deenhub.bat            # Windows auto-run
├── docs/                      # Project documents (SRS, test cases, report waghera)
└── web/                       # Asal application
    ├── package.json           # Dependencies aur commands
    ├── .env.example           # Environment file ka template
    ├── next.config.mjs        # Next.js config
    ├── jsconfig.json          # "@/" = src/ shortcut
    ├── postcss.config.mjs     # Tailwind setup
    ├── data/
    │   ├── names.js           # 99 Names aur audio timestamps
    │   └── quran/             # Quran ki JSON files
    ├── public/
    │   ├── logo.png, audio.mp3
    │   └── 3d/                # Do 3D HTML pages aur assets/page-turn.mp3 (static files)
    ├── scripts/
    │   ├── seed-names.mjs     # Names database mein daalta hai
    │   ├── seed-quran.mjs     # Quran database mein daalta hai
    │   ├── seed-hadith.mjs    # Hadith download karke daalta hai
    │   └── create-admin.mjs   # Admin account
    ├── tests/                 # ai, keys, normalize, search tests
    └── src/
        ├── app/               # Pages aur API routes
        │   ├── page.js        # Home
        │   ├── layout.js      # Navbar, footer, blocked-user check
        │   ├── globals.css    # Theme aur styles
        │   ├── quran/  hadith/  names/  search/
        │   ├── login/  register/  bookmarks/  feedback/
        │   ├── 3d/            # /3d page: do 3D cards
        │   ├── admin/         # Admin panel pages
        │   └── api/           # auth, register, bookmarks, feedback, admin
        ├── components/        # Navbar, player, toggles, buttons
        │   ├── cards/         # AyahCard, HadithCard, NameCard
        │   └── admin/         # ContentEditor, UserActions, FeedbackActions
        ├── lib/
        │   ├── db.js          # MongoDB connection
        │   ├── auth.js        # Login aur permissions
        │   ├── ai.js          # Gemini se query samajhna
        │   ├── search.js      # Search logic
        │   ├── normalize.js   # Arabic/Urdu/English text saaf karna
        │   ├── script.js      # Admin fields ki language checking
        │   ├── books.js       # 5 Hadith books ki list
        │   ├── keys.js        # Bookmark keys
        │   └── adminApi.js    # Admin API helpers
        └── models/            # Database models
```

---

## Developer Reference

### Commands (`web/` folder se)

| Command | Kaam |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Production server |
| `npm test` | Automated tests (45) |
| `npm run seed:names` | Names load |
| `npm run seed:quran` | Quran load |
| `npm run seed:hadith` | Hadith load |
| `npm run admin` | Admin banana |

Database mein daale baghair data check karna: `node scripts/seed-quran.mjs --check` ya `node scripts/seed-hadith.mjs --check`

> **Khabardar:** seed scripts dobara chalane se admin panel ke edits overwrite ho jate hain.

### Database collections

| Model | Kya rakhta hai |
|---|---|
| `User` | Naam, email, password hash, role, blocked |
| `Bookmark` | User ke saved items |
| `Feedback` | Users ke messages aur status |
| `Name` | 99 Names |
| `Surah`, `Ayah` | Quran |
| `Book`, `Chapter`, `Hadith` | Hadith data |

### API routes

| Route | Kaam |
|---|---|
| `/api/register` | Naya account |
| `/api/auth/[...nextauth]` | Login / logout / session |
| `/api/bookmarks` | Bookmarks dekhna, add, remove |
| `/api/feedback` | Feedback bhejna |
| `/api/admin/*` | `users`, `feedback`, `names`, `ayahs`, `hadith` (sirf admin) |

---

## Backup aur Restore

MongoDB Database Tools chahiye.

**Backup:**

```bash
mongodump --uri="mongodb://127.0.0.1:27017/deenhub" --out=backup
```

**Restore** (maujooda data replace ho jata hai):

```bash
mongorestore --uri="mongodb://127.0.0.1:27017" --drop backup
```

Users, bookmarks aur admin edits sirf backup se wapas aate hain, seed scripts se nahi.

---

## Troubleshooting

| Masla | Hal |
|---|---|
| `node` command not found | Node.js install karo, phir naya terminal kholo |
| `ECONNREFUSED 127.0.0.1:27017` | `services.msc` kholo → **MongoDB Server** → Start |
| Pages khali hain | Step 6 wali seed commands chalao |
| `.env.local` not found | `web` folder mein Step 5 karo |
| Login nahi tikta | `NEXTAUTH_SECRET` aur `NEXTAUTH_URL` check karo, server restart karo |
| Port 3000 busy | `npm start -- -p 3001` chalao aur `.env.local` mein `NEXTAUTH_URL=http://localhost:3001` karo |
| "AI search abhi available nahi" | Internet, `GEMINI_API_KEY` aur free limit check karo, ya Simple search use karo |
| Code badla magar UI purana | `web/.next` delete karke `npm run build` |
| Hadith download fail | Internet check karke `npm run seed:hadith` dobara chalao |
| 3D page khali ya kala | Internet check karo. 3D pages `three.js` ko `cdn.jsdelivr.net` se load karte hain |
| 3D page par sound nahi | Check karo ke `web/public/3d/assets/page-turn.mp3` mojood hai |
| Audio nahi chalti | Check karo ke `web/public/audio.mp3` mojood hai aur browser tab mute nahi |

---

## Data Sources aur Limitations

| Data | Source |
|---|---|
| Quran | [fawazahmed0/quran-api](https://github.com/fawazahmed0/quran-api) |
| Hadith | [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api) |
| 99 Names audio | YouTube recitation, timestamps project mein banaye gaye |
| 3D pages | Project ke saath aaye do standalone HTML files (`web/public/3d/`) |

- Kuch hadith ka **Urdu translation** source data mein nahi hai. Detail: [docs/DATA_VERIFICATION.md](docs/DATA_VERIFICATION.md).
- Hadith numbering source dataset ke mutabiq hai, sunnah.com se farq ho sakta hai.
- AI search ke results ki relevance hamesha perfect nahi hoti. Deeni masail ke liye kisi aalim se ruju karein.
- 3D pages project ki apni 2 HTML files hain. In ka code jaan boojh kar nahi badla gaya, is liye ye `three.js` CDN par depend karte hain aur offline nahi chalte.
- Abhi sirf local computer par chalane ke liye hai; cloud deployment scope mein nahi.
