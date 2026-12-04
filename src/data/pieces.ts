import type { PieceLesson } from "@/types/chess";

export const PIECE_LESSONS: PieceLesson[] = [
  {
    id: "k",
    nameUz: "Shoh",
    nameEn: "King",
    tagline: "O‘yinning eng muhim figuri",
    description:
      "Shoh — o‘yin oxirigacha himoya qilinishi kerak bo‘lgan figura. U bir katakni istalgan tomonga yura oladi, lekin xavf ostidagi katakka yurishi mumkin emas.",
    movement: "Shoh atrofidagi 8 ta katakning birortasiga bir qadam bilan yuradi.",
    capture: "Raqib figurasini yurishi mumkin bo‘lgan katakda bo‘lsa oladi. Ammo o‘zi shax ostida qoladigan yurishni bajara olmaydi.",
    special:
      "Rokirovka — shoh va rux birgalikda maxsus yurish. Shoh shaxda bo‘lmasligi, oradagi kataklar bo‘sh va xavfsiz bo‘lishi kerak.",
    initialSquare: "e1",
    quiz: {
      question: "Shoh bir yurishda qancha masofani bosib o‘tadi?",
      answers: ["1 katak", "2 katak", "3 katak", "To‘xtovsiz"],
      correctIndex: 0,
      explanation: "Shoh faqat bitta qo‘shni katakka yuradi.",
    },
  },
  {
    id: "q",
    nameUz: "Farzin",
    nameEn: "Queen",
    tagline: "Doskadagi eng kuchli figura",
    description:
      "Farzin rux va filning imkoniyatlarini birlashtiradi. U to‘g‘ri, diagonal yoki har qanday to‘g‘ri chiziq bo‘ylab istalgan masofaga yura oladi.",
    movement: "Farzin gorizontal, vertikal va diagonal bo‘ylab istalgan kataklarga yuradi.",
    capture: "Yurish yo‘lida birinchi uchragan raqib figurasi oldida to‘xtaydi va uni oladi.",
    special:
      "Piyoda oxirgi qatorga yetganda farzinga aylantirilishi mumkin. Bu ko‘pincha o‘yinning burilish nuqtasi bo‘ladi.",
    initialSquare: "d1",
    quiz: {
      question: "Farzin qaysi figuralarning yurishlarini birlashtiradi?",
      answers: ["Rux va fil", "Ot va piyoda", "Shoh va ot", "Faqat rux"],
      correctIndex: 0,
      explanation: "Farzin rux va filning yurishlariga ega.",
    },
  },
  {
    id: "r",
    nameUz: "Rux",
    nameEn: "Rook",
    tagline: "To‘g‘ri chiziqlarning ustasi",
    description:
      "Rux gorizontal yoki vertikal to‘g‘ri chiziqda istalgan masofaga yuradi. U ochiq fayllarda juda kuchli bo‘ladi.",
    movement: "Rux bir qatorda yoki bir ustunda to‘siq bo‘lmaguncha yuradi.",
    capture: "To‘siq bo‘lib turgan raqib figurani oladi va o‘sha katakda to‘xtaydi.",
    special:
      "Rokirovka natijasida rux shoh bilan birga yuradi. Rux shohning yoniga o‘tadi.",
    initialSquare: "a1",
    quiz: {
      question: "Rux qanday yuradi?",
      answers: ["Diagonal", "To‘g‘ri chiziq", "L shaklida", "Faqat oldinga"],
      correctIndex: 1,
      explanation: "Rux faqat gorizontal yoki vertikal yuradi.",
    },
  },
  {
    id: "b",
    nameUz: "Fil",
    nameEn: "Bishop",
    tagline: "Diagonal yo‘llarning ixtisoslashgan figuri",
    description:
      "Fil diagonal bo‘ylab istalgan masofaga yuradi. Har bir fil faqat o‘zining boshlang‘ich katak rangida qoladi.",
    movement: "Fil diagonal to‘g‘ri chiziqlarda yuradi.",
    capture: "Diagonal yo‘lidagi raqib figurani oladi.",
    special:
      "Doskada ikki xil rangdagi fillar mavjud: oq kataklar fili va qora kataklar fili. Ular bir-birining rangini o‘zgartira olmaydi.",
    initialSquare: "c1",
    quiz: {
      question: "Fil qaysi yo‘nalishda yuradi?",
      answers: ["Diagonal", "To‘g‘ri", "L shaklida", "Faqat orqaga"],
      correctIndex: 0,
      explanation: "Fil faqat diagonal bo‘ylab yuradi.",
    },
  },
  {
    id: "n",
    nameUz: "Ot",
    nameEn: "Knight",
    tagline: "Ikkita qadamni birga tashlaydigan figura",
    description:
      "Ot boshqa figuralardan farqli ravishda ikki katak to‘g‘ri va bitta katak yon tomonga sakrab yuradi. Uning yurishi L harfiga o‘xshaydi.",
    movement: "Ot 2 katak to‘g‘ri va 1 katak yon tomonga sakraydi.",
    capture: "Ot sakrash nuqtasidagi raqib figurani oladi. U yurish yo‘lidagi figuralardan chetlab o‘tadi.",
    special:
      "Ot yurish yo‘lida to‘siq bo‘lgan figurani chetlab o‘tishi mumkin. Shu sababli u qamalgan holatda ham sakrashi mumkin.",
    initialSquare: "b1",
    quiz: {
      question: "Ot qaysi kataklarga yura oladi?",
      answers: ["L shaklidagi kataklar", "Faqat oldingi katak", "Diagonal kataklar", "To‘g‘ri chiziqlar"],
      correctIndex: 0,
      explanation: "Otning yurishi L harfiga o‘xshaydi.",
    },
  },
  {
    id: "p",
    nameUz: "Piyoda",
    nameEn: "Pawn",
    tagline: "Kuchli potensialga ega kichik askar",
    description:
      "Piyoda faqat oldinga yuradi, lekin diagonal ravishda raqib figurani oladi. U birinchi yurishida ikki katak oldinga yurishi mumkin.",
    movement: "Piyoda bir katak oldinga yuradi. Birinchi yurishda to‘siq bo‘lmasa, ikki katak yurishi mumkin.",
    capture: "Piyoda oldinga emas, diagonal ravishda raqib figurani oladi.",
    special:
      "En passant — maxsus olish usuli. Piyoda oxirgi qatorga yetganda farzin, rux, fil yoki otga aylantiriladi.",
    initialSquare: "e2",
    quiz: {
      question: "Piyoda qanday qilib raqib figurani oladi?",
      answers: ["Diagonal", "To‘g‘ridan-to‘g‘ri oldinga", "Orqaga", "Faqat birinchi yurishda"],
      correctIndex: 0,
      explanation: "Piyoda diagonal ravishda oladi, oldinga esa bo‘sh katakka yuradi.",
    },
  },
];

export const SPECIAL_RULES = [
  {
    title: "Rokirovka",
    text: "Shoh va rux bir qadamda almashadi. Shoh shaxda bo‘lmasligi, oradagi kataklar bo‘sh va xavfsiz bo‘lishi shart.",
  },
  {
    title: "En passant",
    text: "Raqib piyoda ikki katak yurgach, uni darhol diagonal orqali olish mumkin. Bu imkoniyat faqat keyingi yurishda amal qiladi.",
  },
  {
    title: "Piyodani aylantirish",
    text: "Piyoda oxirgi qatorga yetganda farzin, rux, fil yoki otga aylantiriladi. Tanlov o‘yinchi ixtiyorida.",
  },
  {
    title: "Shax",
    text: "Shoh hujum ostida bo‘lsa, bu shax deyiladi. O‘yinchi shohni xavfsiz katakka olib chiqishi, hujumni qaytarmasi yoki to‘siq qo‘yishi kerak.",
  },
];