# Texnik talablar (TZ) — "Geometriya olami" ta'limiy sayti

> **Hujjat maqsadi:** ushbu texnik topshiriq Claude Code (Claude Opus 4.8) yordamida saytni noldan yozish uchun mo'ljallangan. Hujjat to'liq, aniq va bir ma'noli yozilgan. Tahrirlanadigan qismlarni belgilab, keyin Claude Code'ga uzating.
>
> **Versiya:** 1.0 · **Til:** O'zbekcha (lotin) · **Asos:** ishlab chiqilgan ishchi prototip tahlili

---

## 0. Claude Code uchun bajarish ko'rsatmalari (eng muhim bo'lim)

Quyidagilarga qat'iy amal qil:

1. **To'liq, ishlaydigan loyihani yarat** — bo'sh joy, "TODO", yarim-tayyor funksiya qoldirma. Yetkazib beriladigan natija — birinchi ishga tushirishdayoq to'liq ishlaydigan sayt.
2. **Arxitektura:** §3 da ko'rsatilgan stekdan chetga chiqma. Framework, build-tool, paket menejeri yoki tashqi runtime kutubxonalaridan **foydalanma**.
3. **Mazmun manbai:** barcha testlar va matnlar §11-ilovadagi savol bankidan olinadi. Savollarni o'ylab topma — ilovadagilarni aynan ishlat (faqat imlo/uslubni yaxshilashing mumkin).
4. **Aniqlik:** agar biror talab to'sib qo'yadigan darajada noaniq bo'lsa — **avval savol ber**, taxmin qilib davom etma. Aks holda hujjatga sodiq qol.
5. **Tugatgandan so'ng:** §10 dagi qabul qilish mezonlari (checklist) bo'yicha o'zingni tekshir va qaysi bandlar bajarilganini qisqacha hisobot qil. Fayl daraxtini (file tree) ko'rsat.
6. **Kod sifati:** o'qiladigan, izohli (kalit joylarda), semantik HTML, toza CSS (o'zaro bekor qilmaydigan selektorlar). Funksiyalar nomi tushunarli bo'lsin.
7. **O'zgartirish kiritma:** ushbu hujjatda yo'q yangi funksiya qo'shma (masalan ro'yxatdan o'tish, server, tashqi API). Ko'lam (scope) §9 bilan cheklangan.

---

## 1. Loyiha haqida umumiy ma'lumot

**Mahsulot:** boshlang'ich sinf matematikasidagi geometriya va fazoviy tasavvur mavzusiga bag'ishlangan interaktiv ta'limiy veb-sayt.

**Konteks:** sayt magistrlik dissertatsiyasining ("Boshlang'ich sinf o'quvchilarida geometriyaga oid fazoviy tasavvurlarni rivojlantirish") amaliy natijasidir. Shu sababli u oddiy, ko'rgazmali, mustaqil ishlaydigan va himoyada namoyish qilish uchun qulay bo'lishi shart.

**Asosiy g'oya:** o'quvchi (1) qisqacha ma'lumot bilan tanishadi → (2) mavzu bo'yicha testni yechadi → (3) har bir javobdan keyin darhol interaktiv izoh oladi → (4) yakunda rag'batlantiruvchi natijani ko'radi.

---

## 2. Maqsad va muvaffaqiyat mezonlari

| № | Maqsad | Muvaffaqiyat o'lchovi |
|---|--------|----------------------|
| G1 | O'quvchining geometrik tushunchalarni o'zlashtirishiga yordam berish | Har bir noto'g'ri javobda to'g'ri javob va sababi tushuntiriladi |
| G2 | Fazoviy tasavvurni mashq orqali rivojlantirish | Kamida 3 mavzu, 14+ savol, rasmli (vizual) topshiriqlar |
| G3 | Bolaning qiziqishini ushlab turish (7–11 yosh) | Sokin animatsiya, yulduzli rag'bat, do'stona til |
| G4 | Ustozga darsda qulay vosita berish | Bir faylda/papkada, internetsiz, interaktiv doskada ochiladi |
| G5 | Milliy ruhni aks ettirish | O'zbek koshin ranglari va geometrik *shamsa* naqshi |

---

## 3. Texnologiya steki va arxitektura

**Tanlov asosi (BA tavsiyasi):** hozirgi holat (kichik ta'limiy demo, oson namoyish) uchun **build-siz, framework-siz statik sayt** eng maksimal effekt beradi — murakkablik minimal, portativlik maksimal.

- **Til/texnologiya:** faqat **HTML5 + CSS3 + Vanilla JavaScript (ES6+)**.
- **Framework yo'q:** React, Vue, jQuery, Tailwind, Bootstrap va h.k. **ishlatilmaydi**.
- **Build yo'q:** Webpack/Vite/npm va hokazo **kerak emas**. Loyiha shunchaki brauzerda ochilishi kerak.
- **Server yo'q:** sayt to'liq **klient tomonda** ishlaydi.
- **Offline ishlash:** sayt `file://` orqali (faylni ikki marta bosib) ham, istalgan statik hostingda ham ishlashi shart.
  - Shu sababli JS fayllari **klassik `<script>` teglari** orqali ulanadi (`type="module"` **ishlatilmasin** — `file://` da CORS muammosi keltirib chiqaradi).
- **Saqlash:** progress/ball faqat **JavaScript xotirasida** (o'zgaruvchilarda) saqlanadi. `localStorage`/`sessionStorage` **shart emas**; agar ishlatilsa, u faqat qo'shimcha bo'lib, yo'qligida ham sayt ishlashi kerak.
- **Shrift:** Google Fonts (`Fredoka` — sarlavha, `Nunito` — matn) `<link>` orqali, lekin internet bo'lmasa ishlaydigan **tizim shrifti fallback** majburiy (`system-ui, sans-serif`).
- **Grafika:** barcha geometrik shakllar va illyustratsiyalar **inline SVG** sifatida kod ichida chiziladi (tashqi rasm fayllari **yo'q**). Bu offline ishlash va aniqlikni ta'minlaydi.

### Fayl tuzilishi (tavsiya etiladigan)
```
geometriya-olami/
├── index.html          # barcha ekranlar (sahifa-bo'limlar) shu yerda
├── css/
│   └── styles.css      # dizayn, tokenlar (CSS o'zgaruvchilari), animatsiya, responsive
└── js/
    ├── shapes.js       # SVG shakllar kutubxonasi (funksiyalar)
    ├── data.js         # mavzular va savollar banki (kontent — oson tahrirlanadi)
    └── app.js          # navigatsiya, test logikasi, natija, render
```
> **Eslatma:** muqobil sifatida hammasini bitta `index.html` faylga jamlash mumkin (USB/email orqali ulashishga eng qulay). Standart variant — yuqoridagi 3-papkali tuzilma (kontentni tahrirlash osonroq). Qaysi birini tanlashni foydalanuvchi belgilaydi; ko'rsatma berilmasa — **ko'p fayllik variant**ni tanla.

---

## 4. Funksional talablar (ekranlar va xulq-atvor)

Sayt **bir sahifali (SPA)** bo'lib, ekranlar JavaScript orqali almashtiriladi (haqiqiy sahifa yuklash yo'q). Quyidagi 5 ta ekran bo'ladi:

### FR-1. Bosh sahifa (Home)
- Sarlavha "Geometriya olami", qisqa tavsif, "7–11 yoshli o'quvchilar uchun" yorlig'i.
- Ikkita asosiy tugma: **"O'rganish"** (→ Learn) va **"Testni boshlash"** (→ Topics).
- 3 ta mini-karta: Yassi shakllar / Fazoviy munosabat / Hajmli jismlar (har birida kichik SVG).
- Ustozlar uchun qisqa eslatma bloki.
- Orqa fonda sekin aylanadigan *shamsa* medalyoni (past shaffoflik, dekorativ).

### FR-2. O'rganish (Learn)
- "Bosh sahifa" ga qaytish tugmasi.
- 4 ta ma'lumot kartasi (§11.A): har birida SVG illyustratsiya + sodda tushuntirish (kalit so'zlar **qalin**).
- Pastda "Tayyorman — testni boshlash →" tugmasi (→ Topics).

### FR-3. Mavzu tanlash (Topics)
- "Bosh sahifa" ga qaytish tugmasi.
- 3 ta mavzu kartasi + 1 ta "Aralash test" kartasi. Har kartada: mavzu nomi, qisqa tavsif, **savollar soni**, dekorativ SVG.
- Karta bosilganda tegishli test boshlanadi. "Aralash test" — barcha savollarni ketma-ket beradi.

### FR-4. Test (Quiz)
- Yuqorida: "Mavzular" ga qaytish, progress chizig'i, "savol N / jami", yig'ilgan yulduzlar soni.
- Savol bloki: savol matni, (ixtiyoriy) katta SVG illyustratsiya, javob variantlari (matnli yoki SVG-li, katta tugmalar).
- **Javob bosilganda (eng muhim mexanika — §8 ga qarang):**
  - To'g'ri variant **yashil** bo'ladi; tanlangan noto'g'ri variant **qizil**; qolganlar so'nadi (dim).
  - Variantlar bloklanadi (qayta bosib bo'lmaydi).
  - Pastda izoh paneli ochiladi: to'g'ri bo'lsa rag'bat + tushuntirish; noto'g'ri bo'lsa to'g'ri javob va **nega aynan shu** ekani tushuntiriladi.
  - To'g'ri javobda yulduz hisobi +1 va qisqa animatsiya (uchuvchi yulduzlar).
  - "Keyingi savol →" tugmasi paydo bo'ladi (oxirgi savolda "Natijani ko'rish 🎉").

### FR-5. Natija (Result)
- Shamsa-nishon ichida to'g'ri javoblar soni.
- "Ajoyib! / Barakalla! / Yaxshi harakat! / Hechqisi yo'q!" kabi natijaga mos sarlavha.
- "N tadan M ta to'g'ri" + 0–3 ta yulduzli baho.
- Rag'batlantiruvchi xabar (hech qachon kamsituvchi emas — §8.4).
- Tugmalar: "Qaytadan yechish" (xuddi shu testni qayta boshlaydi) va "Boshqa mavzu" (→ Topics).

---

## 5. Mazmun (kontent) talablari

- **Til:** sodda, 7–11 yoshga mos o'zbekcha. Lotin yozuvi. Apostrof belgisi izchil ishlatilsin (`o'`, `g'`).
- **Mavzular (3 ta):**
  1. **Yassi shakllar** — uchburchak, kvadrat, to'rtburchak, doira (5 savol).
  2. **Fazoviy munosabat** — ichida/tashqarida, yuqori/past, chap/o'ng, orasida (4 savol).
  3. **Hajmli jismlar** — kub, shar, silindr, konus (5 savol).
- **Jami:** 14 ta savol + "Aralash test" = barchasi.
- To'liq savol matni, variantlar, to'g'ri javob va izohlar **§11-ilovada** keltirilgan.
- Kontent `data.js` da aniq, strukturalangan ma'lumot modelida saqlanadi (§7), shunda ustoz keyin oson tahrirlay oladi.

---

## 6. Dizayn va UI talablari

- **Uslub:** O'zbek koshin (sopol kafel) san'ati + bolalarbop, do'stona, lekin tartibli (sinfga mos).
- **Rang palitrasi (CSS o'zgaruvchilarida belgilansin):**
  | Nom | HEX | Vazifa |
  |-----|-----|--------|
  | Feruza | `#159FB0` | Asosiy aksent |
  | Feruza-quyuq | `#0E7585` | Hover/qatlam |
  | Kobalt | `#1E4E8C` | Sarlavha/kontur |
  | Oltin | `#E3A52B` | Ikkilamchi aksent, yulduz |
  | Anor (qizil) | `#C8462F` | Noto'g'ri javob/aksent |
  | Barg (yashil) | `#4C9A53` | To'g'ri javob |
  | Krem | `#FBF5E9` | Fon |
- **Tipografika:** sarlavha — `Fredoka`; matn — `Nunito`. Tizim fallback majburiy.
- **Milliy signatura:** geometrik **8 burchakli yulduz (shamsa)** naqshi — bosh sahifa medalyoni, nishon va kartalardagi bezak. (Naqshning geometriyadan tuzilishi mavzuga bog'lanadi — "Naqsh ham geometriya" kartasi.)
- **Komponentlar:** katta yumaloq tugmalar (≥48px balandlik), aniq ko'rinadigan fokus halqasi, yumshoq soyalar.
- **Animatsiya (sokin, OVOZSIZ):**
  - Ekranlar almashganda yumshoq paydo bo'lish (fade/slide).
  - To'g'ri javobda variant "pop" + bir nechta uchuvchi yulduz.
  - Noto'g'ri javobda variant yengil "shake".
  - **Ovozli effekt YO'Q** (sinfga qulay bo'lishi uchun).
- **`prefers-reduced-motion`** sozlamasi qo'llab-quvvatlansin (animatsiya kamaytirilsin).

---

## 7. Ma'lumotlar modeli (savol sxemasi)

`data.js` quyidagi tuzilmaga ega bo'lsin (Claude Code shu sxemaga rioya qilsin):

```js
// Bitta mavzu
{
  id: "yassi",                 // unikal kalit
  name: "Yassi shakllar",
  desc: "Uchburchak, kvadrat, doira",
  questions: [ /* Savollar massivi */ ]
}

// Bitta savol
{
  prompt: "Bu qanday shakl?",      // savol matni
  media: "<svg>…</svg>" | null,    // katta illyustratsiya (ixtiyoriy)
  options: [                       // 2–4 variant
    { t: "Uchburchak" },           //  matnli variant
    { svg: "<svg>…</svg>" }        //  yoki SVG-li variant
  ],
  cols: false,                     // variantlarni 2 ustunda ko'rsatishmi?
  correct: 0,                      // to'g'ri variant indeksi (0 dan)
  ok: "To'g'ri! …",                // to'g'ri javobdagi izoh
  no: "Bu — … . Sababi …"          // noto'g'ri javobdagi tushuntirish
}
```

---

## 8. Test mexanikasi — batafsil (kritik talab)

1. **Darhol qaytarma (instant feedback):** javob bosilishi bilanoq, alohida "tekshirish" tugmasisiz natija ko'rsatiladi.
2. **To'g'ri javob har doim ko'rsatiladi:** foydalanuvchi xato qilsa ham, to'g'ri variant yashil rangda belgilanadi.
3. **Ta'limiy izoh majburiy:** har savolda `ok` (to'g'ri) va `no` (noto'g'ri) izohlari bo'ladi. `no` izohi **nega** aynan shu javob to'g'ri ekanini bolaga tushuntiradi.
4. **Bola psixologiyasi:** matnlar hech qachon kamsituvchi bo'lmasin. Noto'g'ri javobda yumshoq, qo'llab-quvvatlovchi ohang ("Keling, birga ko'ramiz"). Xato — o'rganishning bir qismi sifatida taqdim etiladi.
5. **Qayta bosishning oldi olinadi:** javob berilgach variantlar bloklanadi.
6. **Hisob:** har to'g'ri javob = +1 yulduz; jonli yangilanadi.
7. **Navigatsiya:** faqat "Keyingi" tugmasi orqali oldinga. Orqaga qaytib javobni o'zgartirish **kerak emas**.

---

## 9. Ko'lam (scope): kiritiladi / kiritilmaydi

**Kiritiladi (MVP):** 5 ekran, 3 mavzu + aralash test, 14 savol, SVG grafika, izohlar, natija, animatsiya, responsive, milliy dizayn.

**KiritilMAYDI (out of scope):** foydalanuvchi ro'yxati/login, backend/server, ma'lumotlar bazasi, ko'p til, tashqi API, ovoz/musiqa, admin-panel, natijani saqlash/eksport, ustoz statistikasi. *(Bularni qo'shma — kerak bo'lsa keyingi bosqichda alohida belgilanadi.)*

---

## 10. Qabul qilish mezonlari (acceptance checklist)

Sayt tayyor hisoblanadi, agar:

- [ ] `index.html` ni brauzerda (shu jumladan `file://` orqali) ochganda hech qanday server/build kerak bo'lmasa.
- [ ] 5 ta ekran ham ishlasa va o'zaro to'g'ri navigatsiya qilinsa.
- [ ] 3 mavzu + aralash test mavjud, jami 14 savol §11 dagidek.
- [ ] Har bir savolda to'g'ri/noto'g'ri javobda izoh chiqsa; noto'g'rida to'g'ri javob ko'rsatilsa.
- [ ] Yulduz hisobi va progress chizig'i to'g'ri ishlasa; natija ekrani to'g'ri ball va bahoni ko'rsatsa.
- [ ] Barcha shakllar SVG sifatida aniq chizilsa (tashqi rasmsiz).
- [ ] Dizayn §6 dagi rang/shrift/naqsh talablariga mos kelsa.
- [ ] Telefon (≈360px), planshet va kompyuter ekranlarida buzilmasdan ko'rinsa (responsive).
- [ ] Internet bo'lmasa ham (shrift fallback bilan) to'liq ishlasa.
- [ ] Klaviatura bilan harakatlanish va ko'rinadigan fokus halqasi mavjud bo'lsa; `prefers-reduced-motion` hurmat qilinsa.
- [ ] Konsolda (DevTools) JavaScript xatosi bo'lmasa.

---

## 11. Ilova — kontent banki (aynan ishlatilsin)

### 11.A. "O'rganish" kartalari (4 ta)
1. **Yassi shakllar** (uchburchak SVG) — Uchburchakning 3 ta tomoni, kvadratning 4 ta teng tomoni, doiraning esa umuman burchagi yo'q. Atrofingizdagi narsalardan ularni topib ko'ring!
2. **Hajmli jismlar** (kub SVG) — Kub (o'yin zari), shar (to'p), silindr (stakan) va konus (muzqaymoq) — bular fazoda joy egallaydigan jismlardir.
3. **Fazoviy munosabat** (qutidagi to'p SVG) — Narsa ichida yoki tashqarisida, chapda yoki o'ngda, yuqorida yoki pastda bo'lishi mumkin. Bu — fazoda mo'ljal olish.
4. **Naqsh ham geometriya** (shamsa SVG) — O'zbek naqshlari uchburchak, kvadrat va yulduzlardan tuziladi. Demak, geometriya bizning san'atimizda ham yashaydi!

### 11.B. Test savollari

**Mavzu 1 — Yassi shakllar (5 savol)**

| # | Savol | Variantlar | To'g'ri | Izoh (to'g'ri / noto'g'ri) |
|---|-------|-----------|---------|----------------------------|
| 1 | Bu qanday shakl? *(uchburchak rasmi)* | Uchburchak / Kvadrat / Doira | Uchburchak | "To'g'ri! Uchburchakning 3 ta tomoni va 3 ta burchagi bor." / "Bu uchburchak. Uning 3 ta tomoni va 3 ta burchagi bor." |
| 2 | Qaysi shaklning 4 ta teng tomoni bor? *(SVG variantlar)* | Kvadrat / To'rtburchak / Uchburchak | Kvadrat | "Barakalla! Kvadratning 4 ta tomoni ham teng." / "Bu — kvadrat. To'rtburchakda esa qarama-qarshi tomonlar teng." |
| 3 | Bu shakl nechta tomonga ega? *(to'g'ri to'rtburchak rasmi)* | 3 ta / 4 ta / 5 ta | 4 ta | "To'g'ri! To'g'ri to'rtburchakning 4 ta tomoni bor." / "To'g'ri to'rtburchakning 4 ta tomoni bo'ladi." |
| 4 | Qaysi shaklda umuman burchak yo'q? *(SVG variantlar)* | Doira / Uchburchak / Kvadrat | Doira | "To'g'ri! Doira — burchaksiz, silliq shakl." / "Doirada burchak yo'q." |
| 5 | Ortiqcha shaklni toping *(SVG: 3 kvadrat + 1 doira)* | kvadrat / kvadrat / doira / kvadrat | Doira | "Zo'r! Uchtasi kvadrat, faqat doira boshqacha." / "Doira ortiqcha edi — qolgan uchtasi kvadrat." |

**Mavzu 2 — Fazoviy munosabat (4 savol)**

| # | Savol | Variantlar | To'g'ri | Izoh (to'g'ri / noto'g'ri) |
|---|-------|-----------|---------|----------------------------|
| 6 | To'p qutining qayerida? *(qutidagi to'p rasmi)* | Ichida / Tashqarisida / Ustida | Ichida | "To'g'ri! To'p qutining ichida turibdi." / "To'p qutining ichida joylashgan." |
| 7 | Qush daraxtning qayerida? *(daraxt ustidagi qush rasmi)* | Yuqorisida / Pastida / Ichida | Yuqorisida | "Barakalla! Qush daraxtning yuqorisida." / "Qush daraxtning yuqorisida turibdi." |
| 8 | Quyon uyning qaysi tomonida? *(uyning o'ngidagi quyon rasmi)* | Chap tomonida / O'ng tomonida / Ustida | O'ng tomonida | "To'g'ri! Quyon uyning o'ng tomonida." / "Quyon uyning o'ng tomonida joylashgan." |
| 9 | O'rtada (orasida) qaysi shakl turibdi? *(doira–yulduz–kvadrat qatori)* | Doira / Yulduz / Kvadrat | Yulduz | "To'g'ri! Doira bilan kvadrat orasida yulduz." / "Doira va kvadrat orasida — o'rtada yulduz." |

**Mavzu 3 — Hajmli jismlar (5 savol)**

| # | Savol | Variantlar | To'g'ri | Izoh (to'g'ri / noto'g'ri) |
|---|-------|-----------|---------|----------------------------|
| 10 | Bu qanday jism? *(kub rasmi)* | Kub / Shar / Konus | Kub | "To'g'ri! Kubning 6 ta yog'i bor." / "Bu — kub. 6 ta yog'i kvadrat shaklida." |
| 11 | Muzqaymoq qaysi jismga o'xshaydi? *(konus rasmi)* | Konus / Silindr / Shar | Konus | "Barakalla! Muzqaymoq — konusga o'xshaydi." / "Muzqaymoq konusga o'xshaydi: pastdan keng, yuqoriga torayadi." |
| 12 | To'p qaysi jismga o'xshaydi? *(shar rasmi)* | Shar / Kub / Silindr | Shar | "To'g'ri! To'p — shar shaklida." / "To'p sharga o'xshaydi — silliq va dumaloq." |
| 13 | Stakan qaysi jismga o'xshaydi? *(silindr rasmi)* | Silindr / Konus / Kub | Silindr | "To'g'ri! Stakan — silindrga o'xshaydi." / "Stakan silindrga o'xshaydi: ikki uchi doira." |
| 14 | Qaysi jismning burchagi va qirrasi yo'q? *(SVG: shar / kub / konus)* | Shar / Kub / Konus | Shar | "Zo'r! Sharning qirrasi ham, burchagi ham yo'q." / "Shar — burchaksiz va qirrasiz, silliq jism." |

### 11.C. Kerakli SVG shakllar ro'yxati (`shapes.js`)
Uchburchak, kvadrat, to'g'ri to'rtburchak, doira, 8-burchakli yulduz (shamsa), kub, shar (radial gradient bilan hajmli), silindr, konus, qutidagi to'p (ichida), daraxt ustidagi qush, uy va uning o'ngidagi quyon, "doira–yulduz–kvadrat" qatori. Barchasi sodda, yorqin, kobalt konturli, bolalar uchun aniq tanib olinadigan bo'lsin.

---

## 12. Tahrirlash uchun belgilanadigan qismlar (foydalanuvchiga)

Quyidagilarni ko'rib chiqing va xohlasangiz o'zgartiring (keyin Claude Code'ga uzating):
- Fayl tuzilishi: bitta fayl **yoki** 3-papkali (§3).
- Savollar soni va matni (§11.B) — qo'shish/olib tashlash mumkin.
- Rang palitrasi (§6) — masalan maktab ranglariga moslash.
- Maktab nomi/logotipi qo'shilsinmi? (hozir yo'q).
- Mavzular soni (hozir 3 ta).

---

*Hujjat tugadi. Tasdiqlangach, Claude Code'ga: "Ushbu TZ asosida loyihani to'liq yoz" deb bering.*