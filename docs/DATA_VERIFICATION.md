# DeenHub: Data Verification

Hadith source: `fawazahmed0/hadith-api` (Arabic, Urdu, English editions of five books).
Quran source: `fawazahmed0/quran-api` (Uthmani Arabic, Fateh Muhammad Jalandhry Urdu, Saheeh International English).

## 1. Automatic checks (`node scripts/seed-hadith.mjs --check`)

| Book | In source | Skipped (empty in all languages) | Imported | Chapters | No Arabic | No Urdu | No English | With grades | Chapter guessed |
|---|---|---|---|---|---|---|---|---|---|
| Sahih al-Bukhari | 7589 | 6 | 7583 | 97 | 3 | 564 | 3 | 0 | 6 |
| Sahih Muslim | 7564 | 82 | 7482 | 57 | 122 | 23 | 122 | 0 | 0 |
| Sunan Abu Dawud | 5274 | 0 | 5274 | 43 | 2 | 1 | 2 | 5274 | 0 |
| Jami at-Tirmidhi | 3998 | 9 | 3989 | 49 | 65 | 58 | 63 | 3952 | 0 |
| Sunan an-Nasai | 5765 | 82 | 5683 | 51 | 4 | 1809 | 4 | 5676 | 0 |
| **Total** | 29190 | 179 | 29011 | | | | | | |

Quran (`node scripts/seed-quran.mjs --check`): 114 Surahs, 6236 Ayahs, no empty Arabic, Urdu or English text; the Ayah count of every Surah matches the source index.

How to read the table:
- **Skipped:** records with no text in any language are not imported.
- **No Urdu / No Arabic / No English:** imported records where that language is empty in the source. The application shows "translation not available" for them.
- **Chapter guessed:** records where the source gave no usable chapter; they take the chapter of the previous Hadith.
- Chapter names are available in English only. Grades are available only for Abu Dawud, Tirmidhi and Nasai.
- Hadith numbers follow the source dataset. Some numbers are fractional (for example 12.2), so they are stored as numbers, not integers.

## 2. Manual check against sunnah.com

Open each Hadith in DeenHub (Phase 8) and on sunnah.com, and compare the beginning of the English text. The numbering of Sahih Muslim on sunnah.com can differ from this dataset, so compare the text, not only the number.

| Book | Hadith no. | Starts with | Link | Matches? |
|---|---|---|---|---|
| Sahih al-Bukhari | 1 | Narrated 'Umar bin Al-Khattab: I heard Allah's Messenger (ﷺ) saying | https://sunnah.com/bukhari:1 | |
| Sahih al-Bukhari | 3776 | Narrated Ghailan bin Jarir: I asked Anas | https://sunnah.com/bukhari:3776 | |
| Sahih al-Bukhari | 7563 | Narrated Abu Huraira: The Prophet (ﷺ) said, "(There are) two words | https://sunnah.com/bukhari:7563 | |
| Sahih Muslim | 3 | Zuhayr bin Harb narrated to me | https://sunnah.com/muslim:3 | |
| Sahih Muslim | 3802 | Abu Huraira (Allah be pleased with him) reported like this | https://sunnah.com/muslim:3802 | |
| Sunan Abu Dawud | 1 | Narrated Mughirah ibn Shu'bah: When the Prophet (ﷺ) went | https://sunnah.com/abudawud:1 | |
| Sunan Abu Dawud | 2638 | Narrated Salamah ibn al-Akwa' | https://sunnah.com/abudawud:2638 | |
| Jami at-Tirmidhi | 1 | Ibn `Umar narrated that: the Prophet said: "Salat will not be accepted | https://sunnah.com/tirmidhi:1 | |
| Jami at-Tirmidhi | 2013 | Abu Ad-Darda narrated that the Messenger of Allah said | https://sunnah.com/tirmidhi:2013 | |
| Sunan an-Nasai | 1 | It was narrated from Abu Hurairah that the Prophet (ﷺ) said | https://sunnah.com/nasai:1 | |
| Sunan an-Nasai | 2841 | It was narrated from Ibn Abbas: That the Prophet married Maimunah | https://sunnah.com/nasai:2841 | |

For the Quran, compare 3 or 4 Ayahs (for example 1:1, 2:255, 36:1, 112:1) with Tanzil.net or Quran.com.

Result of the manual check (fill in after checking): ______________________
