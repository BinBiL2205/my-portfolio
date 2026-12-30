export type Joke = {
  id: number;
  question: string;
  answer: string;
};

export const jokes: Joke[] = [
  {
    id: 1,
    question: "Kenapa programmer cocok jadi pasangan?",
    answer:
      "Karena selalu berusaha memperbaiki hubungan, bukan malah melakukan reset.",
  },
  {
    id: 2,
    question: "Apa bedanya mantan dengan database?",
    answer: "Database punya backup, mantan cukup jadi history.",
  },
  {
    id: 3,
    question: "Kenapa programmer kalau berbohong gampang ketahuan?",
    answer: "Karena ekspresinya selalu menunjukkan 404: Truth Not Found.",
  },
  {
    id: 4,
    question: "Kenapa keyboard tidak pernah ikut campur urusan orang?",
    answer: "Karena dia tahu kapan harus Control, kapan harus Escape.",
  },
  {
    id: 5,
    question: "Apa kesamaan cinta dan baterai laptop?",
    answer:
      "Sama-sama bisa low, tapi kalau sudah critical baru dicari charger.",
  },
  {
    id: 6,
    question: "Kalau programmer menikah, apa yang paling ditakutkan?",
    answer: "Bukan long distance relationship, tapi connection timeout.",
  },
];
