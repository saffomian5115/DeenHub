# DeenHub: User Manual

## Guest (baghair login)
- **Home:** Quran, Hadith, 99 Names aur Search ke shortcuts.
- **Quran** (`/quran`): 114 surahs ki list. Surah kholo to Arabic, Urdu aur English translation milti hai. "Go to ayah" mein number likh kar seedha ayah par jao. Font size A+ / A- se badlo (yaad rehta hai). Urdu/English toggle se translation chuno.
- **Hadith** (`/hadith`): Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasai. Book -> chapter -> hadith, ya "Hadith number" daal kar seedha. Jis hadith ki Urdu translation dataset mein nahi, us ka Arabic/English dikhta hai.
- **99 Names** (`/names`): har naam ka Arabic, Urdu, English meaning. "Play" se poori audio, kisi naam par click se sirf wahi naam. Keyboard arrows se agla/pichla naam.
- **Search** (`/search`): Arabic (zer-zabar ke baghair bhi), Urdu ya English likho. Reference bhi chalta hai: `2:255`, `bukhari 1`. Results Quran / Hadith / Names ke sections mein, matching lafz highlight.
- **3D** (`/3d`): navbar ke cube icon se khulta hai. Do cards: 3D Hajj and Umrah Guide aur 3D Hadith Library. Card par click se page naye tab mein khulta hai. Home page par bhi ye cards hain. Dono pages internet maangte hain.

## Registered user
- **Register** (`/register`) aur **Login** (`/login`) naam, email, password se.
- Har ayah, hadith aur naam par **bookmark** button. Login ke baghair bookmark nahi hota.
- **My Bookmarks** (`/bookmarks`): sab saved items aik jagah; dobara dabane se hat jate hain.
- Logout navbar se.

## Admin
Admin account `npm run admin` se banta hai. Login ke baad navbar mein **Admin** (shield) icon aata hai (`/admin`).
- **Dashboard:** Users, Names, Ayahs, Hadith ki ginti.
- **Users:** sab users ki list.
- **Names:** naam ki meanings add / edit / delete.
- **Ayahs:** sirf translations (Urdu/English) edit. **Arabic text read-only** hai.
- **Hadith:** add / edit / delete (Arabic, Urdu, English, chapter, number).
- Edit ke baad public pages aur search mein badlao foran nazar aata hai. Hadith/Name delete karne par uske bookmarks bhi hat jate hain.

## Hadith ke baare mein note
Hadith ka data open dataset (`fawazahmed0/hadith-api`) se hai. Kuch hadith ki Urdu translation us dataset mein maujood nahi (report: `docs/DATA_VERIFICATION.md`). Admin panel se ye baad mein bharay ja sakte hain.
