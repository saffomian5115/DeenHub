# DeenHub: Final Report (BSIT Final Year Project)

**Student:** Sarfraz  |  **Department:** BSIT  |  **Supervisor:** ____________

> Is draft ko Word mein paste karke apna naam, roll number, supervisor aur university ka format laga do. Diagrams (ERD, use case, architecture, sequence, wireframes) `DeenHub_SRS_Design.docx` mein hain; wahan se copy karo.

## 1. Abstract
DeenHub aik web-based Islamic knowledge platform hai jo Quran (Arabic, Urdu, English), paanch mashhoor hadith books, 99 Names of Allah (audio ke saath), unified search, bookmarks aur admin panel aik jagah dayta hai. Next.js, React, Tailwind CSS, MongoDB aur NextAuth se banaya gaya hai aur local laptop par chalta hai.

## 2. Introduction
### 2.1 Masla
Quran, hadith aur Names alag alag sites/apps par hain; Urdu aur English translation ke saath aik saaf, tez search aur bookmark system kam milta hai.
### 2.2 Maqsad
Aik jagah par Quran + 5 hadith books + 99 Names, Urdu/English translation, search, bookmarks aur content-management.
### 2.3 Scope
Proposal ke mutabiq: Quran, 5 books (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai), 99 Names, search, login/register, bookmarks, admin panel. Cloud deployment, tafseer aur mobile app scope se bahar hain.
### 2.4 Mojooda system
Mera pehla Asma-ul-Husna page (HTML/CSS/JS, `legacy/`) jis mein sirf 99 names aur audio thi; DeenHub is ka upgrade hai.

## 3. Methodology
Waterfall model: Requirements -> Design -> Implementation -> Testing -> Deployment. Kaam 12 phases mein hua (`TODO.md`), har phase ke baad chala kar check kiya.

## 4. Requirements aur Design
Tafseel `DeenHub_SRS_Design.docx` mein: functional/non-functional requirements, use cases, ERD (User, Bookmark, Name, Surah, Ayah, Book, Chapter, Hadith), architecture, sequence diagrams, wireframes.

## 5. Implementation
| Hissa | Tafseel |
|-------|---------|
| Frontend | Next.js 16 App Router, React 19, Tailwind CSS 4, Urdu Nastaliq / Arabic Amiri fonts (local), RTL, language toggle, font-size control |
| Backend | Route handlers: register, bookmarks, admin CRUD; server components DB se seedha padhte hain |
| Database | Local MongoDB (Mongoose), 8 collections, normalize kiye hue search fields |
| Auth | NextAuth Credentials, JWT, roles user/admin, bcrypt hashing |
| Data | Quran: `quran-api` (Arabic, Urdu Fateh Muhammad Jalandhari, English Umm Muhammad); Hadith: `fawazahmed0/hadith-api`; 114 surah / 6236 ayah; 29,011 hadith |
| 99 Names | Purane project ka data + English meanings; audio timestamps se naam-ba-naam play |
| Search | Arabic (harakat ke baghair), Urdu, English; `2:255` / `bukhari 1` reference; highlight; pagination |
| Admin | Dashboard, users, names, ayah translations (Arabic read-only), hadith add/edit/delete |

### 5.1 Data ki limitations
Dataset mein kuch hadith ki Urdu translation maujood nahi (Bukhari 564, Muslim 23, Nasai 1809) aur Muslim ke 122 records mein Arabic/English nahi. Import mein ye records Arabic/English ke saath rakhe gaye; dekhein `DATA_VERIFICATION.md`. Audio: YouTube se download ki gayi recitation, timestamps khud banaye gaye.

## 6. Testing
37 automated unit tests (normalize, keys, search) sab pass; 35 manual test cases (`TEST_CASES.md`) auth, bookmarks, Quran, Hadith, Names, search, admin aur NFR ke liye. Production build (`next build`) aur `next start` check hua.

## 7. Deployment
Laptop par local MongoDB + `npm run build` + `npm start`; internet ke baghair chalta hai. Setup aur backup: `SETUP_GUIDE.md`.

## 8. Natija
Proposal ke tamam features mukammal hue. Quran, hadith aur names aik search aur bookmark system ke tahat hain; admin content sahi kar sakta hai.

## 9. Mustaqbil ka kaam
Tafseer, qari ki tilawat audio, user notes, hadith grading, cloud deployment, mobile app.

## 10. References
- Quran dataset: github.com/fawazahmed0/quran-api
- Hadith dataset: github.com/fawazahmed0/hadith-api
- Next.js, React, Tailwind CSS, MongoDB, NextAuth, Mongoose documentation
- sunnah.com (hadith ki manual verification)
