// Paanch Hadith books. slug hadith-api ke edition naam se match karta hai (ara-bukhari, urd-bukhari, eng-bukhari).
export const BOOKS = [
  { slug: "bukhari", order: 1, name: "Sahih al-Bukhari", nameArabic: "صحيح البخاري", nameUrdu: "صحیح بخاری" },
  { slug: "muslim", order: 2, name: "Sahih Muslim", nameArabic: "صحيح مسلم", nameUrdu: "صحیح مسلم" },
  { slug: "abudawud", order: 3, name: "Sunan Abu Dawud", nameArabic: "سنن أبي داود", nameUrdu: "سنن ابو داؤد" },
  { slug: "tirmidhi", order: 4, name: "Jami at-Tirmidhi", nameArabic: "جامع الترمذي", nameUrdu: "جامع ترمذی" },
  { slug: "nasai", order: 5, name: "Sunan an-Nasai", nameArabic: "سنن النسائي", nameUrdu: "سنن نسائی" },
];

export const getBook = (slug) => BOOKS.find((book) => book.slug === slug) ?? null;
