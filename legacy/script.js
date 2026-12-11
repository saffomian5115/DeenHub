// Format: "Arabic|Roman|Urdu"
const raw = `الرَّحْمَنُ|Ar-Rahman|بہت مہربان
الرَّحِيمُ|Ar-Raheem|نہایت رحم کرنے والا
الْمَلِكُ|Al-Malik|بادشاہ
الْقُدُّوسُ|Al-Quddus|نہایت پاک
السَّلَامُ|As-Salam|سلامتی دینے والا
الْمُؤْمِنُ|Al-Mu'min|امن دینے والا
الْمُهَيْمِنُ|Al-Muhaymin|نگہبان
الْعَزِيزُ|Al-Azeez|غالب
الْجَبَّارُ|Al-Jabbar|زبردست
الْمُتَكَبِّرُ|Al-Mutakabbir|بڑائی والا
الْخَالِقُ|Al-Khaliq|پیدا کرنے والا
الْبَارِئُ|Al-Bari|وجود بخشنے والا
الْمُصَوِّرُ|Al-Musawwir|صورت بنانے والا
الْغَفَّارُ|Al-Ghaffar|بہت بخشنے والا
الْقَهَّارُ|Al-Qahhar|سب پر غالب
الْوَهَّابُ|Al-Wahhab|بہت عطا کرنے والا
الرَّزَّاقُ|Ar-Razzaq|رزق دینے والا
الْفَتَّاحُ|Al-Fattah|کھولنے والا
الْعَلِيمُ|Al-Aleem|سب کچھ جاننے والا
الْقَابِضُ|Al-Qabid|تنگی دینے والا
الْبَاسِطُ|Al-Basit|کشادگی دینے والا
الْخَافِضُ|Al-Khafid|پست کرنے والا
الرَّافِعُ|Ar-Rafi|بلند کرنے والا
الْمُعِزُّ|Al-Mu'izz|عزت دینے والا
الْمُذِلُّ|Al-Mudhill|ذلت دینے والا
السَّمِيعُ|As-Samee|سب سننے والا
الْبَصِيرُ|Al-Baseer|سب دیکھنے والا
الْحَكَمُ|Al-Hakam|فیصلہ کرنے والا
الْعَدْلُ|Al-Adl|سراپا انصاف
اللَّطِيفُ|Al-Lateef|باریک بین مہربان
الْخَبِيرُ|Al-Khabeer|باخبر
الْحَلِيمُ|Al-Haleem|بردبار
الْعَظِيمُ|Al-Azeem|عظمت والا
الْغَفُورُ|Al-Ghafoor|بخشنے والا
الشَّكُورُ|Ash-Shakoor|قدر دان
الْعَلِيُّ|Al-Ali|بلند مرتبہ
الْكَبِيرُ|Al-Kabeer|سب سے بڑا
الْحَفِيظُ|Al-Hafeez|حفاظت کرنے والا
الْمُقِيتُ|Al-Muqeet|روزی پہنچانے والا
الْحَسِيبُ|Al-Haseeb|حساب لینے والا
الْجَلِيلُ|Al-Jaleel|جلال والا
الْكَرِيمُ|Al-Kareem|کرم کرنے والا
الرَّقِيبُ|Ar-Raqeeb|نگران
الْمُجِيبُ|Al-Mujeeb|دعا قبول کرنے والا
الْوَاسِعُ|Al-Wasi|وسعت والا
الْحَكِيمُ|Al-Hakeem|حکمت والا
الْوَدُودُ|Al-Wadood|محبت کرنے والا
الْمَجِيدُ|Al-Majeed|بزرگی والا
الْبَاعِثُ|Al-Ba'ith|دوبارہ زندہ کرنے والا
الشَّهِيدُ|Ash-Shaheed|ہر چیز پر گواہ
الْحَقُّ|Al-Haqq|سچا
الْوَكِيلُ|Al-Wakeel|کارساز
الْقَوِيُّ|Al-Qawiyy|طاقتور
الْمَتِينُ|Al-Mateen|مضبوط
الْوَلِيُّ|Al-Waliyy|مددگار دوست
الْحَمِيدُ|Al-Hameed|تعریف کے لائق
الْمُحْصِي|Al-Muhsi|شمار کرنے والا
الْمُبْدِئُ|Al-Mubdi|ابتدا کرنے والا
الْمُعِيدُ|Al-Mu'eed|دوبارہ لوٹانے والا
الْمُحْيِي|Al-Muhyi|زندگی دینے والا
الْمُمِيتُ|Al-Mumeet|موت دینے والا
الْحَيُّ|Al-Hayy|ہمیشہ زندہ
الْقَيُّومُ|Al-Qayyum|سب کو قائم رکھنے والا
الْوَاجِدُ|Al-Wajid|سب کچھ پانے والا
الْمَاجِدُ|Al-Majid|شان والا
الْوَاحِدُ|Al-Wahid|یکتا
الْأَحَدُ|Al-Ahad|ایک
الصَّمَدُ|As-Samad|بے نیاز
الْقَادِرُ|Al-Qadir|قدرت والا
الْمُقْتَدِرُ|Al-Muqtadir|کامل قدرت والا
الْمُقَدِّمُ|Al-Muqaddim|آگے کرنے والا
الْمُؤَخِّرُ|Al-Mu'akhkhir|پیچھے کرنے والا
الْأَوَّلُ|Al-Awwal|سب سے پہلے
الْآخِرُ|Al-Akhir|سب کے بعد
الظَّاهِرُ|Az-Zahir|ظاہر
الْبَاطِنُ|Al-Batin|پوشیدہ
الْوَالِي|Al-Wali|کارساز حاکم
الْمُتَعَالِي|Al-Muta'ali|نہایت بلند
الْبَرُّ|Al-Barr|احسان کرنے والا
التَّوَّابُ|At-Tawwab|توبہ قبول کرنے والا
الْمُنْتَقِمُ|Al-Muntaqim|بدلہ لینے والا
الْعَفُوُّ|Al-Afuww|معاف کرنے والا
الرَّءُوفُ|Ar-Ra'uf|نہایت شفیق
مَالِكُ الْمُلْكِ|Malik-ul-Mulk|بادشاہی کا مالک
ذُو الْجَلَالِ وَالْإِكْرَامِ|Dhul-Jalali wal-Ikram|جلال اور اکرام والا
الْمُقْسِطُ|Al-Muqsit|انصاف کرنے والا
الْجَامِعُ|Al-Jami|جمع کرنے والا
الْغَنِيُّ|Al-Ghani|بے نیاز
الْمُغْنِي|Al-Mughni|غنی کرنے والا
الْمَانِعُ|Al-Mani|روکنے والا
الضَّارُّ|Ad-Darr|نقصان پہنچانے والا
النَّافِعُ|An-Nafi|نفع دینے والا
النُّورُ|An-Nur|نور
الْهَادِي|Al-Hadi|ہدایت دینے والا
الْبَدِيعُ|Al-Badee|بے مثال بنانے والا
الْبَاقِي|Al-Baqi|ہمیشہ باقی رہنے والا
الْوَارِثُ|Al-Warith|وارث
الرَّشِيدُ|Ar-Rasheed|راہ دکھانے والا
الصَّبُورُ|As-Sabur|نہایت صبر والا`;

const names = raw.split("\n").map(l => { const [arabic, roman, urdu] = l.split("|"); return { arabic, roman, urdu }; });

// Har naam kis waqt shuru hota hai (mm:ss.d). Aakhri mark = audio ka end.
// 99 marks = 98 alag audio hisse + end (2:46.8).
// Al-Wahid aur Al-Ahad aik hi hisse me hain (dono aik voice me), is liye unka
// alag mark nahi — neeche SHARED list me unka index dalkar handle hota hai.
const TIMESTAMPS = `0:18
0:19.5
0:21
0:22.4
0:24
0:26
0:27.8
0:29
0:30.8
0:32
0:34.5
0:36.2
0:38
0:39.5
0:40.8
0:42.5
0:44.2
0:46
0:47.6
0:49.4
0:51.2
0:53
0:54.3
0:56.4
0:57.5
0:58.7
1:0.4
1:1.8
1:2.9
1:3.6
1:4.8
1:6.4
1:7.7
1:9.3
1:10.4
1:12
1:13.4
1:14.4
1:15.5
1:17.2
1:18.4
1:20
1:21.2
1:22.8
1:24.5
1:26
1:27
1:28.5
1:30
1:32
1:33.6
1:34.4
1:36
1:37
1:38.7
1:40.4
1:41.6
1:42.7
1:43.5
1:45.1
1:46.2
1:47.6
1:48.8
1:50.2
1:52
1:53.8
1:55.3
1:56.7
1:58
1:59.4
2:1
2:2.7
2:4
2:5.2
2:6.9
2:8.4
2:10.2
2:11.4
2:12.1
2:13.6
2:14.9
2:16.4
2:17.5
2:19.8
2:23.7
2:24.8
2:26.5
2:27.8
2:29
2:31
2:35
2:36.5
2:37.8
2:39
2:40.5
2:41.9
2:43.7
2:45.4
2:46.8`;

const toSeconds = v => {
  const [m, s] = v.trim().split(":");
  return parseInt(m, 10) * 60 + parseFloat(s);
};

const marks = TIMESTAMPS.trim().split(/\s+/).map(toSeconds);

// Jin naamon ka apna alag audio hissa nahi (pichhle naam ke sath hi bola gaya ho).
// 0-based index: 66 = 67th naam (Al-Ahad), jo Al-Wahid ke sath aik hi voice me hai.
const SHARED = [66];

// Har mark se agle mark tak aik audio hissa.
const segments = marks.slice(0, -1).map((t, k) => ({ start: t, end: marks[k + 1] }));

if (marks.length !== names.length - SHARED.length + 1) {
  console.warn(`Timestamps ${marks.length} hain, lekin ${names.length - SHARED.length + 1} chahiye (${names.length - SHARED.length} start + 1 end).`);
}

// Naamon ko audio hisson se jodo; shared hisse ko naamon me barabar baant dete hain.
const groups = [];
let g = -1;
names.forEach((_, i) => {
  if (!SHARED.includes(i)) g++;
  (groups[g] = groups[g] || []).push(i);
});

groups.forEach((idxs, k) => {
  const seg = segments[k] || segments[segments.length - 1];
  const step = (seg.end - seg.start) / idxs.length;
  idxs.forEach((ni, j) => {
    names[ni].start = seg.start + step * j;
    names[ni].end = seg.start + step * (j + 1);
    names[ni].shared = idxs.length > 1;
  });
});

const FIRST = names[0].start;
const AUDIO_END = names[names.length - 1].end;

const $ = id => document.getElementById(id);
const card = $("card"), audio = $("audio"), playBtn = $("play"), clockEl = $("time");
const fill = $("fill"), curEl = $("cur"), arabicEl = $("arabic"), romanEl = $("roman"), urduEl = $("urdu");

let idx = 0;         // kaunsa naam
let shown = -1;      // jo naam screen pe hai (dobara animate na ho)
let playing = false;
let raf = null;
let audioOK = true;  // audio chal na sake to clock khud chalta hai
let virtualT0 = 0;

const fmt = t => {
  t = Math.max(0, t);
  const m = Math.floor(t / 60), s = Math.floor(t % 60);
  return m + ":" + String(s).padStart(2, "0");
};

/* ---------- screen ---------- */

function paint(i, animate = true) {
  idx = i;
  shown = i;
  const n = names[i];
  arabicEl.textContent = n.arabic;
  romanEl.textContent = n.roman;
  urduEl.textContent = n.urdu;
  curEl.textContent = i + 1;
  card.setAttribute("aria-label", n.roman + " — " + n.urdu);
  if (animate) {
    // Sirf naam badalne pe animation, dobara reset nahi hoti
    card.classList.remove("in");
    void card.offsetWidth;
    card.classList.add("in");
  }
}

function progress(t) {
  const pct = ((t - FIRST) / (AUDIO_END - FIRST)) * 100;
  fill.style.width = Math.max(0, Math.min(100, pct)) + "%";
  clockEl.textContent = fmt(t) + " / " + fmt(AUDIO_END);
}

/* ---------- audio clock ---------- */

const time = () => (audioOK ? audio.currentTime : (performance.now() - virtualT0) / 1000);

function indexAt(t) {
  let i = 0;
  for (let k = 1; k < names.length; k++) if (t >= names[k].start) i = k;
  return i;
}

function seek(t) {
  if (audioOK) { try { audio.currentTime = t; } catch (_) {} }
  else virtualT0 = performance.now() - t * 1000;
}

function tick() {
  if (!playing) return;
  const t = time();
  if (t >= AUDIO_END) { finish(); return; }
  const i = indexAt(t);
  if (i !== shown) paint(i);            // slide apne timestamp pe badalti hai
  progress(t);
  raf = requestAnimationFrame(tick);
}

function play() {
  playing = true;
  playBtn.textContent = "❚❚ Pause";
  if (audioOK) {
    if (audio.currentTime >= AUDIO_END - 0.15) {   // pichhli baar khatam hui thi
      paint(0);
      audio.currentTime = names[0].start;
    } else if (audio.currentTime < names[idx].start) {
      audio.currentTime = names[idx].start;        // intro skip, seedha pehle naam se
    }
    audio.play().catch(err => {
      console.warn("Audio play nahi hui, sirf slides chalengi:", err);
      audioOK = false;
      virtualT0 = performance.now() - names[idx].start * 1000;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    });
  } else {
    virtualT0 = performance.now() - names[idx].start * 1000;
  }
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(tick);
}

function pause() {
  playing = false;
  playBtn.textContent = "▶ Play";
  cancelAnimationFrame(raf);
  raf = null;
  if (audioOK) audio.pause();
}

function finish() {
  cancelAnimationFrame(raf);
  raf = null;
  playing = false;
  playBtn.textContent = "▶ Play";
  if (audioOK) audio.pause();
  progress(AUDIO_END);
  // Aakhri naam screen pe hi rehta hai, reset nahi hota
}

/* ---------- controls ---------- */

function go(i) {
  const target = Math.max(0, Math.min(names.length - 1, i));
  paint(target);
  seek(names[target].start);
  progress(names[target].start);
  if (playing) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
}

playBtn.onclick = () => (playing ? pause() : play());
$("next").onclick = () => go(idx + 1);
$("prev").onclick = () => go(idx - 1);
$("vol").oninput = e => { audio.volume = e.target.value; };
audio.volume = 0.8;

audio.addEventListener("ended", finish);
audio.addEventListener("error", () => {
  audioOK = false;
  console.warn("assets/audio.mp3 load nahi hui — slides bina audio chalengi");
});

document.addEventListener("keydown", e => {
  const tag = e.target.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
  if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
  else if (e.code === "Space") { e.preventDefault(); playBtn.click(); }
});

paint(0, false);
progress(FIRST);
