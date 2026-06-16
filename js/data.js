/* =========================================================
   data.js — Kontent banki
   Mavzular va savollar (TZ §11 ga muvofiq).
   Ustoz keyinchalik bu faylni oson tahrirlay oladi.
   ========================================================= */

/* "O'rganish" bo'limidagi 4 ta ma'lumot kartasi — har biri batafsil darsga olib boradi */
const LEARN = [
  {
    lessonId: "yassi",
    svg: SHAPE.uchburchak(),
    title: "Yassi shakllar",
    text: "<b>Uchburchak</b>ning 3 ta tomoni, <b>kvadrat</b>ning 4 ta teng tomoni, <b>doira</b>ning esa umuman burchagi yo'q. Atrofingizdagi narsalardan ularni topib ko'ring!"
  },
  {
    lessonId: "hajm",
    svg: SHAPE.kub(),
    title: "Hajmli jismlar",
    text: "<b>Kub</b> (o'yin zari), <b>shar</b> (to'p), <b>silindr</b> (stakan) va <b>konus</b> (muzqaymoq) — bular fazoda joy egallaydigan jismlardir."
  },
  {
    lessonId: "fazo",
    svg: SHAPE.topQutiIchida(),
    title: "Fazoviy munosabat",
    text: "Narsa <b>ichida</b> yoki <b>tashqarisida</b>, <b>chap</b>da yoki <b>o'ng</b>da, <b>yuqori</b>da yoki <b>past</b>da bo'lishi mumkin. Bu — fazoda mo'ljal olish."
  },
  {
    lessonId: "naqsh",
    svg: SHAPE.yulduz(),
    title: "Naqsh ham geometriya",
    text: "O'zbek <b>naqsh</b>lari — uchburchak, kvadrat va yulduzlardan tuziladi. Demak, geometriya bizning san'atimizda ham yashaydi!"
  },
];

/* =========================================================
   Mavzular (3 ta) + 14 savol jami
   ========================================================= */
const TOPICS = [
  {
    id: 'yassi',
    name: "Yassi shakllar",
    desc: "Uchburchak, kvadrat, doira",
    cls: 't-yassi',
    co: SHAPE.kvadrat('#ffffff'),
    questions: [
      {
        prompt: "Bu qanday shakl?",
        media: SHAPE.uchburchak(),
        options: [{t:"Uchburchak"}, {t:"Kvadrat"}, {t:"Doira"}],
        correct: 0,
        ok: "To'g'ri! Uchburchakning 3 ta tomoni va 3 ta burchagi bor.",
        no: "Bu — uchburchak. Uning 3 ta tomoni va 3 ta burchagi bor."
      },
      {
        prompt: "Qaysi shaklning 4 ta teng tomoni bor?",
        options: [
          { svg: SHAPE.kvadrat() },
          { svg: SHAPE.tortburchak() },
          { svg: SHAPE.uchburchak() }
        ],
        correct: 0,
        cols: true,
        ok: "Barakalla! Kvadratning 4 ta tomoni ham bir-biriga teng.",
        no: "Bu — kvadrat. Uning 4 ta tomoni teng. To'g'ri to'rtburchakda esa faqat qarama-qarshi tomonlar teng."
      },
      {
        prompt: "Bu shakl nechta tomonga ega?",
        media: SHAPE.tortburchak(),
        options: [{t:"3 ta"}, {t:"4 ta"}, {t:"5 ta"}],
        correct: 1,
        ok: "To'g'ri! To'g'ri to'rtburchakning 4 ta tomoni bor.",
        no: "To'g'ri to'rtburchakning 4 ta tomoni bo'ladi: ikkitasi uzun, ikkitasi qisqa."
      },
      {
        prompt: "Qaysi shaklda umuman burchak yo'q?",
        options: [
          { svg: SHAPE.doira() },
          { svg: SHAPE.uchburchak() },
          { svg: SHAPE.kvadrat() }
        ],
        correct: 0,
        cols: true,
        ok: "To'g'ri! Doira — burchaksiz, silliq shakl.",
        no: "Doirada burchak yo'q. U markazidan bir xil masofadagi nuqtalardan tuziladi."
      },
      {
        prompt: "Ortiqcha shaklni toping",
        options: [
          { svg: SHAPE.kvadrat() },
          { svg: SHAPE.kvadrat(C.feruzaDeep) },
          { svg: SHAPE.doira() },
          { svg: SHAPE.kvadrat(C.feruzaLite) }
        ],
        correct: 2,
        cols: true,
        ok: "Zo'r! Uchtasi kvadrat, faqat doira boshqacha.",
        no: "Doira ortiqcha edi — chunki qolgan uchtasi kvadrat shaklida."
      },
      {
        prompt: "Uchburchakning nechta burchagi bor?",
        options: [{t:"2 ta"}, {t:"3 ta"}, {t:"4 ta"}],
        correct: 1,
        ok: "To'g'ri! Uchburchakning 3 ta burchagi bor — uning nomi ham shundan: \"uch + burchak\".",
        no: "Uchburchakda 3 ta burchak bo'ladi. Uning nomi ham \"uch burchak\" so'zidan kelib chiqqan."
      },
      {
        prompt: "Bu qanday shakl?",
        media: SHAPE.kvadrat(),
        options: [{t:"Doira"}, {t:"Kvadrat"}, {t:"Uchburchak"}],
        correct: 1,
        ok: "Barakalla! Bu — kvadrat. 4 ta teng tomoni va 4 ta to'g'ri burchagi bor.",
        no: "Bu — kvadrat. Uning hamma tomoni teng va hamma burchagi to'g'ri burchakdir."
      },
      {
        prompt: "Doiraning markazidan chetigacha bo'lgan masofa qanday ataladi?",
        options: [{t:"Radius"}, {t:"Diametr"}, {t:"Burchak"}],
        correct: 0,
        ok: "To'g'ri! Markazdan chetigacha bo'lgan masofa — radius.",
        no: "Bu — radius. Diametr esa doirani teng ikkiga bo'luvchi chiziq (radiusdan 2 marta katta)."
      },
      {
        prompt: "To'g'ri to'rtburchakning barcha burchaklari qanday?",
        options: [{t:"O'tkir"}, {t:"To'g'ri (90°)"}, {t:"O'tmas"}],
        correct: 1,
        ok: "To'g'ri! To'g'ri to'rtburchakning hamma burchagi to'g'ri burchakdir (90°).",
        no: "To'g'ri to'rtburchakda barcha burchaklar to'g'ri burchak — ya'ni 90° ga teng."
      },
      {
        prompt: "Bu qanday shakl?",
        media: SHAPE.doira(),
        options: [{t:"Uchburchak"}, {t:"Kvadrat"}, {t:"Doira"}],
        correct: 2,
        ok: "To'g'ri! Doira — burchaksiz va silliq yassi shakl.",
        no: "Bu — doira. Uning burchagi yo'q va u markazidan bir xil masofadagi nuqtalardan tuziladi."
      },
    ]
  },

  {
    id: 'fazo',
    name: "Fazoviy munosabat",
    desc: "Ichida, yuqori, chap–o'ng",
    cls: 't-fazo',
    co: SHAPE.yulduz('#ffffff'),
    questions: [
      {
        prompt: "To'p qutining qayerida?",
        media: SHAPE.topQutiIchida(),
        options: [{t:"Ichida"}, {t:"Tashqarisida"}, {t:"Ustida"}],
        correct: 0,
        ok: "To'g'ri! To'p qutining ichida turibdi.",
        no: "To'p qutining ichida joylashgan. Quti — uning atrofini o'rab turibdi."
      },
      {
        prompt: "Qush daraxtning qayerida?",
        media: SHAPE.qushDaraxt(),
        options: [{t:"Yuqorisida"}, {t:"Pastida"}, {t:"Ichida"}],
        correct: 0,
        ok: "Barakalla! Qush daraxtning yuqorisida uchib yuribdi.",
        no: "Qush daraxtning yuqorisida turibdi — daraxtdan baland joyda."
      },
      {
        prompt: "Quyon uyning qaysi tomonida?",
        media: SHAPE.uyQuyon(),
        options: [{t:"Chap tomonida"}, {t:"O'ng tomonida"}, {t:"Ustida"}],
        correct: 1,
        ok: "To'g'ri! Quyon uyning o'ng tomonida.",
        no: "Quyon uyning o'ng tomonida joylashgan."
      },
      {
        prompt: "O'rtada (orasida) qaysi shakl turibdi?",
        media: SHAPE.uchRow(),
        options: [{t:"Doira"}, {t:"Yulduz"}, {t:"Kvadrat"}],
        correct: 1,
        ok: "To'g'ri! Doira bilan kvadrat orasida yulduz turibdi.",
        no: "Doira va kvadratning orasida — o'rtada yulduz joylashgan."
      },
      {
        prompt: "Eng chap tomondagi shakl qaysi?",
        media: SHAPE.uchRow(),
        options: [{t:"Doira"}, {t:"Yulduz"}, {t:"Kvadrat"}],
        correct: 0,
        ok: "To'g'ri! Eng chap tomonda doira turibdi.",
        no: "Eng chap tomonda doira joylashgan."
      },
      {
        prompt: "Eng o'ng tomondagi shakl qaysi?",
        media: SHAPE.uchRow(),
        options: [{t:"Doira"}, {t:"Yulduz"}, {t:"Kvadrat"}],
        correct: 2,
        ok: "To'g'ri! Eng o'ng tomonda kvadrat turibdi.",
        no: "Eng o'ng tomonda kvadrat joylashgan."
      },
      {
        prompt: "Bola sinfning ichida o'tiribdi. Bola qayerda?",
        options: [{t:"Tashqarisida"}, {t:"Ichida"}, {t:"Ostida"}],
        correct: 1,
        ok: "To'g'ri! Bola sinfning ichida — devorlar uni o'rab turibdi.",
        no: "Bola sinfning ichida o'tiribdi — chunki sinf devorlari uning atrofida."
      },
      {
        prompt: "Tom uyning qayerida joylashgan?",
        options: [{t:"Yuqorisida"}, {t:"Pastida"}, {t:"Tashqarisida"}],
        correct: 0,
        ok: "To'g'ri! Tom uyning eng yuqori qismi.",
        no: "Tom — uyning yuqori qismi, ya'ni uy ustida joylashgan."
      },
      {
        prompt: "Mushuk qutining ustiga chiqib oldi. Mushuk endi qayerda?",
        options: [{t:"Ichida"}, {t:"Tashqarisida"}, {t:"Pastida"}],
        correct: 1,
        ok: "To'g'ri! Quti ustida bo'lsa ham, mushuk qutining ichida emas — tashqarisida.",
        no: "Mushuk qutining tashqarisida — chunki u ichida emas, balki ustida."
      },
      {
        prompt: "Yozadigan qo'lingiz odatda qaysi qo'l?",
        options: [{t:"Chap qo'l"}, {t:"O'ng qo'l"}, {t:"Ikkala qo'l"}],
        correct: 1,
        ok: "To'g'ri! Ko'pchilik odamlar o'ng qo'l bilan yozadi. (Chap qo'l bilan yozadiganlar ham bor — bu ham normal!)",
        no: "Ko'pchilik bolalar o'ng qo'l bilan yozadi. Lekin chap qo'l bilan yozadiganlar ham bor — bu butunlay normal."
      },
    ]
  },

  {
    id: 'hajm',
    name: "Hajmli jismlar",
    desc: "Kub, shar, silindr, konus",
    cls: 't-hajm',
    co: SHAPE.shar(),
    questions: [
      {
        prompt: "Bu qanday jism?",
        media: SHAPE.kub(),
        options: [{t:"Kub"}, {t:"Shar"}, {t:"Konus"}],
        correct: 0,
        ok: "To'g'ri! Kubning 6 ta yog'i va barcha qirralari teng.",
        no: "Bu — kub. Uning 6 ta yog'i bor, hammasi kvadrat shaklida."
      },
      {
        prompt: "Muzqaymoq qaysi jismga o'xshaydi?",
        media: SHAPE.konus(),
        options: [{t:"Konus"}, {t:"Silindr"}, {t:"Shar"}],
        correct: 0,
        ok: "Barakalla! Muzqaymoq — konusga o'xshaydi.",
        no: "Muzqaymoq konusga o'xshaydi: pastdan keng, yuqoriga torayadi."
      },
      {
        prompt: "To'p qaysi jismga o'xshaydi?",
        media: SHAPE.shar(),
        options: [{t:"Shar"}, {t:"Kub"}, {t:"Silindr"}],
        correct: 0,
        ok: "To'g'ri! To'p — shar shaklida, burchagi yo'q.",
        no: "To'p sharga o'xshaydi — u silliq va dumaloq."
      },
      {
        prompt: "Stakan qaysi jismga o'xshaydi?",
        media: SHAPE.silindr(),
        options: [{t:"Silindr"}, {t:"Konus"}, {t:"Kub"}],
        correct: 0,
        ok: "To'g'ri! Stakan — silindrga o'xshaydi.",
        no: "Stakan silindrga o'xshaydi: ikki uchi doira shaklida."
      },
      {
        prompt: "Qaysi jismning burchagi va qirrasi yo'q?",
        options: [
          { svg: SHAPE.shar() },
          { svg: SHAPE.kub() },
          { svg: SHAPE.konus() }
        ],
        correct: 0,
        cols: true,
        ok: "Zo'r! Sharning qirrasi ham, burchagi ham yo'q.",
        no: "Shar — burchaksiz va qirrasiz, butunlay silliq jism."
      },
      {
        prompt: "Kubning nechta yog'i bor?",
        options: [{t:"4 ta"}, {t:"6 ta"}, {t:"8 ta"}],
        correct: 1,
        ok: "To'g'ri! Kubning 6 ta yog'i bor — har biri kvadrat shaklida.",
        no: "Kubning 6 ta yog'i bor. Yog'lar — bu kubning kvadrat tomonlaridir."
      },
      {
        prompt: "Sharning nechta burchagi bor?",
        options: [{t:"0 ta (umuman yo'q)"}, {t:"4 ta"}, {t:"8 ta"}],
        correct: 0,
        ok: "To'g'ri! Sharning umuman burchagi yo'q.",
        no: "Sharda burchak ham, qirra ham yo'q. U silliq dumaloq jismdir."
      },
      {
        prompt: "Konusning nechta cho'qqisi (uchi) bor?",
        options: [{t:"1 ta"}, {t:"2 ta"}, {t:"4 ta"}],
        correct: 0,
        ok: "To'g'ri! Konusning 1 ta cho'qqisi bor.",
        no: "Konusning 1 ta uchi bor — pastdan keng, yuqoriga torayib boradi."
      },
      {
        prompt: "Silindrning asoslari qaysi shaklga o'xshaydi?",
        options: [{t:"Doira"}, {t:"Kvadrat"}, {t:"Uchburchak"}],
        correct: 0,
        ok: "To'g'ri! Silindrning 2 ta asosi ham doira shaklida.",
        no: "Silindrning asoslari doira shaklida bo'ladi: stakanning ustki va pastki qismiga qarang."
      },
      {
        prompt: "Bayram qalpog'i qaysi geometrik jismga o'xshaydi?",
        options: [{t:"Shar"}, {t:"Konus"}, {t:"Silindr"}],
        correct: 1,
        ok: "Barakalla! Bayram qalpog'i — konusga o'xshaydi.",
        no: "Bayram qalpog'i konusga o'xshaydi: pastdan keng, yuqoriga torayadi."
      },
    ]
  },
];

/* =========================================================
   LESSONS — Mavzular bo'yicha chuqurroq o'rganish materiallari
   Manba: "Boshlang'ich sinf o'quvchilarida geometriyaga oid
   fazoviy tasavvurlarni rivojlantirish" magistrlik dissertatsiyasi
   (Qodirova Mubinaxon, FarDU, 2026)
   ========================================================= */
const LESSONS = {

  yassi: {
    title: "Yassi shakllar",
    pill: "1-mavzu",
    heroSvg: SHAPE.uchburchak(),
    intro: "Yassi shakllar — bu qog'oz yoki tekis yer yuzasiga chizish mumkin bo'lgan shakllardir. Ular faqat <b>uzunlik</b> va <b>kenglik</b>ka ega bo'ladi, ularning qalinligi yo'q. Yassi shakllarni tomonlari va burchaklari soniga qarab bir-biridan farqlash mumkin.",
    keyFact: {
      icon: "⭐",
      title: "Eng muhimi",
      body: "Yassi shakllar qog'ozda ham, doskada ham chiziladi. Ularning tomoni, burchagi yoki dumaloqligini sanab, biz shaklni tanib olamiz."
    },
    sections: [

      {
        n: 1,
        title: "Uchburchak",
        svg: SHAPE.uchburchak(),
        body: "<b>Uchburchak</b> — eng sodda yassi shakldir. U <b>3 ta nuqta</b>ni o'zaro ketma-ket birlashtirish orqali hosil qilinadi. Uchburchakning <b>3 ta tomoni</b> va <b>3 ta burchagi</b> bor.",
        bullets: [
          "<b>Teng tomonli uchburchak</b> — barcha tomonlari teng bo'ladi.",
          "<b>Teng yonli uchburchak</b> — ikkita tomoni teng bo'ladi.",
          "<b>Turli tomonli uchburchak</b> — barcha tomonlari turli uzunlikda."
        ],
        life: [
          { ic: "🏔️", txt: "Tog' cho'qqisi" },
          { ic: "🍕", txt: "Pitsaning bo'lagi" },
          { ic: "🚩", txt: "Bayroqcha" },
          { ic: "📐", txt: "Burchak chizg'ich" }
        ]
      },

      {
        n: 2,
        title: "Kvadrat",
        svg: SHAPE.kvadrat(),
        body: "<b>Kvadrat</b> — to'rt tomonli yassi shakl. Lekin kvadratning eng muhim xususiyati shundaki, uning <b>4 tomoni ham bir-biriga teng</b>, va barcha <b>4 burchagi to'g'ri burchak</b> (90 daraja).",
        bullets: [
          "4 ta tomoni — barchasi teng uzunlikda.",
          "4 ta burchagi — barchasi 90°.",
          "Kvadratning 4 ta simmetriya o'qi bor — uni har qanday yo'nalishda ikki teng qismga bo'lish mumkin."
        ],
        life: [
          { ic: "🧇", txt: "Vafli bo'lagi" },
          { ic: "🪟", txt: "Kvadrat deraza" },
          { ic: "♟️", txt: "Shaxmat katagi" },
          { ic: "🎲", txt: "O'yin zarining yog'i" }
        ]
      },

      {
        n: 3,
        title: "To'g'ri to'rtburchak",
        svg: SHAPE.tortburchak(),
        body: "<b>To'g'ri to'rtburchak</b> ham 4 ta tomon va 4 ta burchakka ega. Lekin kvadratdan farqli ravishda, uning <b>qarama-qarshi tomonlari</b> teng bo'ladi: ikkita uzun va ikkita qisqa tomon. Barcha burchaklari 90° ga teng.",
        bullets: [
          "2 ta uzun tomon (qarama-qarshi) — teng.",
          "2 ta qisqa tomon (qarama-qarshi) — teng.",
          "Barcha 4 ta burchak — to'g'ri burchak (90°)."
        ],
        compare: {
          head: ["Belgi", "Kvadrat", "To'g'ri to'rtburchak"],
          rows: [
            ["Tomonlar soni", "4 ta", "4 ta"],
            ["Burchaklar", "Barchasi 90°", "Barchasi 90°"],
            ["Tomonlar uzunligi", "Barchasi teng", "Qarama-qarshi tomonlar teng"]
          ]
        },
        life: [
          { ic: "📖", txt: "Kitob" },
          { ic: "📺", txt: "Televizor" },
          { ic: "🚪", txt: "Eshik" },
          { ic: "📱", txt: "Telefon" }
        ]
      },

      {
        n: 4,
        title: "Doira",
        svg: SHAPE.doira(),
        body: "<b>Doira</b> butunlay boshqacha shakl. Uning <b>umuman burchagi va tomoni yo'q</b>! Doira — bu markazdan <b>bir xil masofada</b> joylashgan barcha nuqtalardan tashkil topgan silliq shakl.",
        bullets: [
          "<b>Markaz</b> — doiraning eng o'rtasi.",
          "<b>Radius</b> — markazdan chetigacha bo'lgan masofa.",
          "<b>Diametr</b> — doirani ikki teng qismga bo'luvchi chiziq (radiusdan 2 marta katta).",
          "Doiraning barcha radiuslari teng."
        ],
        life: [
          { ic: "⚽", txt: "Futbol to'pi" },
          { ic: "🕐", txt: "Soat siferblati" },
          { ic: "🍪", txt: "Dumaloq pechene" },
          { ic: "🛞", txt: "G'ildirak" }
        ]
      }
    ],
    try: {
      title: "🧠 O'ylab ko'ring",
      body: "Atrofingizga qarang. Stol — qaysi shaklga o'xshaydi? Soat? Doska? Bayroqcha? Har bir narsani o'zingiz nomlab chiqing — bu yassi shakllarni tezda tanib olishni o'rgatadi.",
    },
    quizTopicId: 'yassi',
  },

  fazo: {
    title: "Fazoviy munosabat",
    pill: "2-mavzu",
    heroSvg: SHAPE.topQutiIchida(),
    intro: "<b>Fazoviy munosabat</b> — bu narsalarning fazoda (atrofda) qayerda joylashganini ko'rsatadigan tushunchalar. Bola fazoda mo'ljal olishni o'rgansa, u atrofini yaxshi tushunadi, masalalarni to'g'ri yechadi va kundalik hayotda ham ishonchli harakatlanadi.",
    keyFact: {
      icon: "🧭",
      title: "Esda saqlang",
      body: "Biz har kuni fazoviy munosabatlardan foydalanamiz: \"Kitob stol ustida\", \"Sumka shkafning ichida\", \"Maktab uydan o'ngda\" — bularning hammasi fazoviy munosabatlar."
    },
    sections: [

      {
        n: 1,
        title: "Ichida va tashqarisida",
        svg: SHAPE.topQutiIchida(),
        body: "<b>Ichida</b> — narsa biror narsaning <b>o'rab olingan joyida</b> bo'lsa. Masalan, to'p quti ichida bo'lsa, u tashqaridan ko'rinmaydi yoki yarim ko'rinadi.<br><b>Tashqarisida</b> — narsa boshqa narsaning <b>chetida</b>, undan tashqarida bo'lsa.",
        bullets: [
          "<b>Ichida:</b> baliq akvarium ichida, qalam qutining ichida, bola sinfning ichida.",
          "<b>Tashqarisida:</b> mushuk uyning tashqarisida, bola hovlida (uyning tashqarisida)."
        ],
        life: [
          { ic: "🐠", txt: "Baliq — akvarium ichida" },
          { ic: "📦", txt: "Sovg'a — quti ichida" },
          { ic: "🐦", txt: "Qush — uyning tashqarisida" },
          { ic: "🌳", txt: "Daraxt — bog' ichida" }
        ]
      },

      {
        n: 2,
        title: "Yuqorida va pastida",
        svg: SHAPE.qushDaraxt(),
        body: "<b>Yuqorida</b> — narsa boshqa narsadan <b>baland joyda</b> bo'lsa. <b>Pastida</b> — narsa boshqa narsadan <b>past joyda</b>, ostida bo'lsa.",
        bullets: [
          "Qush daraxtning <b>yuqorisida</b> uchadi.",
          "Baliq suvning <b>ostida</b> suzadi.",
          "Bulutlar yerning <b>yuqorisida</b>.",
          "Ildiz tuproqning <b>pastida</b>."
        ],
        life: [
          { ic: "☁️", txt: "Bulut — yuqorida" },
          { ic: "🪁", txt: "Uchirma — yuqorida" },
          { ic: "🐟", txt: "Baliq — suv ostida" },
          { ic: "🌱", txt: "Ildiz — yer ostida" }
        ]
      },

      {
        n: 3,
        title: "Chap va o'ng",
        svg: SHAPE.uyQuyon(),
        body: "<b>Chap</b> va <b>o'ng</b> — bu yo'nalishlar. Ularni bilish uchun avval o'z qo'lingizga qarang: yozadigan qo'lingiz odatda <b>o'ng qo'l</b>, ikkinchisi <b>chap qo'l</b>.",
        bullets: [
          "Quyon uyning <b>o'ng tomonida</b> turibdi.",
          "Daraxt uyning <b>chap tomonida</b> bo'lishi mumkin.",
          "Kitob daftarning <b>chap tomonida</b>, qalam <b>o'ng tomonida</b>."
        ],
        life: [
          { ic: "✋", txt: "Chap qo'l" },
          { ic: "🤚", txt: "O'ng qo'l" },
          { ic: "🚗", txt: "Yo'lda — o'ng tomonda" },
          { ic: "🚦", txt: "Svetofor — chetda" }
        ]
      },

      {
        n: 4,
        title: "Orasida (o'rtasida)",
        svg: SHAPE.uchRow(),
        body: "<b>Orasida</b> degani — narsa <b>ikki narsa o'rtasida</b> joylashgan. Masalan, doira va kvadrat o'rtasida yulduz turgan bo'lsa, demak yulduz <b>orasida</b>.",
        bullets: [
          "Bola otasi va onasi orasida o'tiribdi.",
          "Sinfda doska — bola va devor orasida.",
          "3 raqami — 2 va 4 sonlari orasida turadi."
        ],
        life: [
          { ic: "👨‍👩‍👧", txt: "Bola — ota-ona orasida" },
          { ic: "🥪", txt: "Pishloq — ikki non orasida" },
          { ic: "🚪", txt: "Eshik — devor orasida" },
          { ic: "2️⃣", txt: "Son o'qida" }
        ]
      }
    ],
    try: {
      title: "🎯 Mashq",
      body: "Sinfingizda turing va atrofingizdagi narsalarni gapiring: \"Doska oldimda\", \"Eshik chap tomonimda\", \"Stol ustida kitob bor\", \"Sumkam stulning ostida\". Har bir gap fazoviy munosabatni o'rganishga yordam beradi."
    },
    quizTopicId: 'fazo',
  },

  hajm: {
    title: "Hajmli jismlar",
    pill: "3-mavzu",
    heroSvg: SHAPE.kub(),
    intro: "<b>Hajmli jismlar</b> — bu fazoda <b>joy egallaydigan</b> jismlardir. Ular faqat tekis qog'ozda emas, balki uch o'lchamda (uzunlik, kenglik va balandlik) mavjud. Hajmli jismlarni biz qo'limizga olib ko'rishimiz, aylantirishimiz, har tomondan qarashimiz mumkin.",
    keyFact: {
      icon: "🎲",
      title: "Yodda tuting",
      body: "Yassi shakllar — qog'ozdagi rasm kabi tekis. Hajmli jismlar esa qog'ozdan chiqib ketgan: ularni ushlash, aylantirish va har tomondan ko'rish mumkin."
    },
    sections: [

      {
        n: 1,
        title: "Kub",
        svg: SHAPE.kub(),
        body: "<b>Kub</b> — bu hajmli jism bo'lib, uning barcha qirralari teng. Kub <b>6 ta yog'ga</b>, <b>12 ta qirraga</b> va <b>8 ta uchga</b> ega. Har bir yog'i — kvadrat shaklida.",
        bullets: [
          "<b>6 ta yog'</b> — har biri kvadrat.",
          "<b>12 ta qirra</b> — barchasi bir xil uzunlikda.",
          "<b>8 ta uch</b> — har bir uchda 3 ta qirra uchrashadi.",
          "Kub barcha tomondan bir xil ko'rinadi — bu uning simmetriyasidir."
        ],
        life: [
          { ic: "🎲", txt: "O'yin zari" },
          { ic: "📦", txt: "Karton quti" },
          { ic: "🧊", txt: "Muz bo'lagi" },
          { ic: "🧱", txt: "Lego" }
        ]
      },

      {
        n: 2,
        title: "Shar",
        svg: SHAPE.shar(),
        body: "<b>Shar</b> — silliq dumaloq jism. Uning <b>burchagi yo'q, qirrasi yo'q</b>, hech qanday tekis yog'i ham yo'q! Shar markazidan barcha tomonlarga teng masofada joylashgan nuqtalardan tashkil topgan.",
        bullets: [
          "Burchaksiz va qirrasiz.",
          "Har qanday yo'nalishdan qaralganda — bir xil ko'rinadi.",
          "Dumalab, harakatlanadi (chunki silliq)."
        ],
        life: [
          { ic: "⚽", txt: "Futbol to'pi" },
          { ic: "🌍", txt: "Globus (Yer)" },
          { ic: "🍊", txt: "Apelsin" },
          { ic: "🎱", txt: "Bilyard to'pi" }
        ]
      },

      {
        n: 3,
        title: "Silindr",
        svg: SHAPE.silindr(),
        body: "<b>Silindr</b> — yuqori va pastki <b>ikki asosi doira shaklida</b> bo'lib, ularning yon tomoni egri yuza bilan birlashtirilgan. Silindr to'g'ri turganda — turg'un. Yotqizilganda — dumalaydi.",
        bullets: [
          "2 ta asos — doira shaklida.",
          "Asoslar bir-biriga parallel va teng.",
          "Yon yuza — egri (silliq).",
          "Yon tomondan qaralganda — to'g'ri to'rtburchakka o'xshaydi."
        ],
        life: [
          { ic: "🥛", txt: "Stakan" },
          { ic: "🥫", txt: "Konserva qutisi" },
          { ic: "🪵", txt: "Yog'och kunda" },
          { ic: "🕯️", txt: "Sham" }
        ]
      },

      {
        n: 4,
        title: "Konus",
        svg: SHAPE.konus(),
        body: "<b>Konus</b> — bitta doira asosi va <b>bitta uchi (cho'qqisi)</b> bor. Konus pastdan keng, yuqoriga torayib boradi. Yon yuzasi — egri.",
        bullets: [
          "1 ta doira asos.",
          "1 ta cho'qqi (uch).",
          "Yon yuzasi — egri, silliq.",
          "Asosdan cho'qqigacha torayib boradi."
        ],
        life: [
          { ic: "🍦", txt: "Muzqaymoq konusi" },
          { ic: "🎉", txt: "Bayram qalpog'i" },
          { ic: "🚧", txt: "Yo'l konusi" },
          { ic: "🌲", txt: "Archa daraxti" }
        ]
      }
    ],
    try: {
      title: "🔍 Kuzating",
      body: "Uyingizda yoki sinfda qaysi hajmli jismlarni ko'rasiz? Stakan — silindr. Quti — kub. To'p — shar. Bayram qalpog'i — konus. Har bir jismni qo'lingizga olib, uning yog'ini, qirrasini va uchini sanab ko'ring."
    },
    quizTopicId: 'hajm',
  }
};

/* --- "Naqsh ham geometriya" alohida darsi --- */
LESSONS.naqsh = {
  title: "Naqsh ham geometriya",
  pill: "Qo'shimcha mavzu",
  heroSvg: SHAPE.yulduz(),
  intro: "O'zbek xalq san'ati — koshin, kashtachilik, naqqoshlik va ganch o'ymakorligi <b>geometrik shakllar</b> ustiga qurilgan. Har bir naqsh nuqta, chiziq, uchburchak, kvadrat va doiradan boshlanadi. Shu sababli, biz aytishimiz mumkin: <b>geometriya bizning madaniyatimizda yashaydi.</b>",
  keyFact: {
    icon: "🌟",
    title: "Esda saqlang",
    body: "Naqsh — bu shakllarning ma'lum tartibda takrorlanishi. Naqshda har bir shakl o'z o'rnida turadi: simmetriya va aniqlik — naqshning go'zalligi."
  },
  sections: [

    {
      n: 1,
      title: "Shamsa — 8 burchakli yulduz",
      svg: SHAPE.yulduz(),
      body: "<b>Shamsa</b> — eng mashhur o'zbek naqshlaridan biri. Bu — <b>8 burchakli yulduz</b>. Shamsa Samarqand, Buxoro va Xivadagi madrasalar, masjidlar va saroylarning gumbazlari hamda darvozalarini bezaydi. Uning sirri shundaki, u <b>ikkita kvadrat</b>dan tuziladi: bittasini boshqasi ustiga 45° burib qo'ysangiz — shamsa hosil bo'ladi!",
      bullets: [
        "<b>8 ta uchli</b> — har bir uchli simmetrik joylashgan.",
        "Markazidan barcha uchlariga teng masofa.",
        "Shamsa quyoshni — yorug'lik va ezgulikni anglatadi.",
        "Registon, Bibixonim, Toshhovli va boshqa yodgorliklarda uchraydi."
      ],
      life: [
        { ic: "🕌", txt: "Registon koshinlari" },
        { ic: "📜", txt: "Madrasa darvozasi" },
        { ic: "🎨", txt: "Suzana naqshi" },
        { ic: "🪶", txt: "Do'ppi gulchasi" }
      ]
    },

    {
      n: 2,
      title: "Takror naqshlar",
      svg: SHAPE.kvadrat(),
      body: "Naqshning asosi — <b>takrorlanish</b>. Bitta shakl (uchburchak, kvadrat yoki yulduz) ma'lum bir <b>tartib bilan ko'p marta takrorlanadi</b>. Kvadratlar yonma-yon, uchburchaklar ketma-ket, doiralar bir-biriga ulanadi — natijada chiroyli naqsh hosil bo'ladi.",
      bullets: [
        "Bitta shakl ko'p marta takrorlanadi.",
        "Takror — to'g'ri va aniq tartibda.",
        "Bu — koshin (sopol kafel) san'atining asosi.",
        "Maktabda \"ranglashtirib davom ettir\" mashqlari ham takror naqshlardir."
      ],
      life: [
        { ic: "🟦", txt: "Koshin devor" },
        { ic: "🧵", txt: "Atlas matosi" },
        { ic: "🍽️", txt: "Lagan chetidagi gul" },
        { ic: "🌹", txt: "Gilam chekkasi" }
      ]
    },

    {
      n: 3,
      title: "Simmetriya — go'zallikning siri",
      svg: SHAPE.medallion(),
      body: "<b>Simmetriya</b> degani — biror shakl <b>chiziq bo'yicha ikkiga buklansa, ikki qismi mos tushadi</b>. O'zbek naqshlari deyarli har doim simmetrik bo'ladi: o'ng tomoni — chap tomonining oynadagi aksiga o'xshaydi. Shu sababli naqsh ko'zga \"to'g'ri\" va chiroyli ko'rinadi.",
      bullets: [
        "<b>O'q simmetriyasi</b> — chiziq bo'ylab burchak burilgan ham ikki qism teng.",
        "<b>Markaziy simmetriya</b> — naqshning markazi atrofida aylantirilsa o'zgarmaydi.",
        "Shamsa — to'liq simmetrik shakl: uni 8 yo'nalishdan ham bukish mumkin."
      ],
      life: [
        { ic: "🦋", txt: "Kapalak qanoti" },
        { ic: "🌸", txt: "Gul bargchalari" },
        { ic: "❄️", txt: "Qor parchasi" },
        { ic: "🍃", txt: "Daraxt bargi" }
      ]
    },

    {
      n: 4,
      title: "Doiradan boshlangan naqsh",
      svg: SHAPE.doira(C.feruza),
      body: "Naqshning ko'pchiligi <b>doira</b>dan boshlanadi! Ustozlar avval doira chizadi, so'ng uning ichidan tomonlar va burchaklar topib, asta-sekin uchburchak, kvadrat va yulduz hosil qiladi. Maktabda 3-sinfda \"Aylana yordamida naqsh chizish\" mavzusi shu uchun o'rgatiladi.",
      bullets: [
        "Doira — markaz va radius bilan beriladi.",
        "Doira ichiga teng tomonli ko'pburchak (uchburchak, kvadrat, oltiburchak) chiziladi.",
        "Doirani teng qismlarga bo'lib, shamsa va boshqa shakllar quriladi.",
        "Bir doira — yuzlab turli naqshlarga asos bo'la oladi."
      ],
      life: [
        { ic: "🧭", txt: "Pargar (sirkul)" },
        { ic: "🎯", txt: "Halqalar" },
        { ic: "☀️", txt: "Quyosh shaklidagi naqsh" },
        { ic: "🪙", txt: "Tanga bezaklari" }
      ]
    }
  ],
  try: {
    title: "🎨 Mashq",
    body: "Doira chiza oladigan piyola yoki stakan toping. Uning chetini qog'ozga aylantirib chizing. Doira hosil bo'lgach, uning markazidan bir necha chiziqlar o'tkazing — ko'rasiz, shamsa va boshqa naqshlar o'z-o'zidan paydo bo'la boshlaydi!"
  },
  // Naqsh uchun alohida test yo'q — aralash test orqali umumiy bilim sinaladi
  quizTopicId: 'all',
};

/* Foydalanish uchun global */
window.LEARN = LEARN;
window.TOPICS = TOPICS;
window.LESSONS = LESSONS;
