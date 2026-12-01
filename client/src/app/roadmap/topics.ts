// Roadmap topics in learning order. Problems are attached by their `category`
// (case-insensitive). A topic with no matching problems is shown as "coming soon".
export type Topic = {
  id: string;
  title: string;
  description: string;
  categories: string[];
};

export const TOPICS: Topic[] = [
  {
    id: "arrays",
    title: "Massivlar va xesh-jadvallar",
    description:
      "Hamma narsaning poydevori. Massivni aylanib chiqish, indekslar bilan ishlash va xesh-jadval yordamida qidiruvni O(1) ga tushirishni o'rganing.",
    categories: ["Array", "Hash Table"],
  },
  {
    id: "two-pointers",
    title: "Ikki ko'rsatkich",
    description:
      "Massivning ikki uchidan bir-biriga qarab yurish. Ko'plab O(n^2) yechimlarni O(n) ga aylantiradigan usul.",
    categories: ["Two Pointers"],
  },
  {
    id: "stack",
    title: "Stek",
    description:
      "\"Oxirgi kirgan — birinchi chiqadi\" tuzilmasi. Qavslarni tekshirish, ifodalarni hisoblash va orqaga qaytish masalalarida ishlatiladi.",
    categories: ["Stack"],
  },
  {
    id: "binary-search",
    title: "Ikkilik qidiruv",
    description:
      "Tartiblangan ma'lumotda har qadamda qidiruv oralig'ini ikki baravar qisqartirish. O(log n) vaqtda ishlaydi.",
    categories: ["Binary Search"],
  },
  {
    id: "linked-list",
    title: "Bog'langan ro'yxat",
    description:
      "Tugunlar va ko'rsatkichlar bilan ishlash. Ro'yxatni teskari aylantirish, birlashtirish va sikllarni topish.",
    categories: ["Linked List"],
  },
  {
    id: "intervals",
    title: "Saralash va oraliqlar",
    description:
      "Ma'lumotni saralab, keyin bir marta aylanib chiqish. Oraliqlarni birlashtirish va kesishmalarni topish.",
    categories: ["Intervals", "Sorting"],
  },
  {
    id: "trees",
    title: "Daraxtlar",
    description:
      "Ierarxik tuzilmalar. Rekursiya, chuqurlik (DFS) va kenglik (BFS) bo'yicha aylanib chiqish.",
    categories: ["Tree", "Binary Tree"],
  },
  {
    id: "backtracking",
    title: "Orqaga qaytish (Backtracking)",
    description:
      "Barcha variantlarni tizimli ravishda sinab ko'rish: qism to'plamlar, o'rin almashtirishlar va kombinatsiyalar.",
    categories: ["Backtracking"],
  },
  {
    id: "dp",
    title: "Dinamik dasturlash va ochko'z algoritmlar",
    description:
      "Katta masalani kichik qismlarga bo'lib, natijalarni qayta ishlatish. Har qadamda eng yaxshi tanlovni qilish.",
    categories: ["Dynamic Programming", "Greedy"],
  },
  {
    id: "graphs",
    title: "Graflar",
    description:
      "Tugunlar va qirralar. BFS, DFS, eng qisqa yo'l va topologik saralash.",
    categories: ["Graph"],
  },
  {
    id: "heap",
    title: "Uyum (Heap)",
    description:
      "Eng kichik yoki eng katta elementni tez olish. Ustuvorlik navbati va \"top K\" masalalari.",
    categories: ["Heap", "Priority Queue"],
  },
  {
    id: "trie",
    title: "Prefiks daraxti (Trie)",
    description:
      "So'zlarni prefikslari bo'yicha saqlash. Avtoto'ldirish va so'z qidirish masalalari.",
    categories: ["Trie"],
  },
];
