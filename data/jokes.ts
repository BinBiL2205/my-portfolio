export type Joke = {
  id: number;
  question: string;
  answer: string;
};

export const jokes: Joke[] = [
  {
    id: 1,
    question: "[Placeholder tebak-tebakan #1] Kenapa programmer backend suka gelap?",
    answer: "Karena bug lebih suka muncul di terang? (Nanti diganti yang lebih lucu.)",
  },
  {
    id: 2,
    question: "[Placeholder tebak-tebakan #2] Kenapa database putus sama server?",
    answer: "Karena mereka nggak punya relasi yang sehat.",
  },
  {
    id: 3,
    question: "[Placeholder tebak-tebakan #3] Apa bedanya HTTP 404 sama mantan?",
    answer: "404 jelas nggak ketemu, mantan kadang muncul lagi.",
  },
];
