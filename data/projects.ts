export type Project = {
  id: string;
  label: string;
  status?: string;
  title: string;
  summary: string;
  problem: string;
  role: string;
  stack: string[];
  result: string;
  imagePlaceholder: string;
  architecturePlaceholder: string;
  erdPlaceholder: string;
};

export const projects: Project[] = [
  {
    id: "kasir-pos",
    label: "Kasir POS",
    title: "Kasir POS — Sistem Transaksi & Stok",
    summary: "Placeholder ringkasan singkat untuk project Kasir POS.",
    problem: "Placeholder: Masalah yang diselesaikan oleh sistem kasir ini.",
    role: "Backend & Fullstack Developer",
    stack: ["Node.js", "PostgreSQL", "TypeScript", "REST API"],
    result: "Placeholder: Dampak / hasil terukur (contoh: latensi, kecepatan transaksi).",
    imagePlaceholder: "[ Screenshot Kasir POS — data dummy ]",
    architecturePlaceholder: "[ Diagram Arsitektur Kasir POS ]",
    erdPlaceholder: "[ Diagram ERD Kasir POS ]",
  },
  {
    id: "booking-tiket",
    label: "Booking Tiket",
    title: "Booking Tiket — Reservasi & Pembayaran",
    summary: "Placeholder ringkasan singkat untuk project Booking Tiket.",
    problem: "Placeholder: Masalah double-booking dan race condition saat checkout.",
    role: "Backend Developer",
    stack: ["Go / Node.js", "Redis", "PostgreSQL", "Webhook"],
    result: "Placeholder: Dampak / hasil terukur setelah implementasi locking.",
    imagePlaceholder: "[ Screenshot Booking Tiket — data dummy ]",
    architecturePlaceholder: "[ Diagram Arsitektur Booking Tiket ]",
    erdPlaceholder: "[ Diagram ERD Booking Tiket ]",
  },
  {
    id: "inventory",
    label: "Inventory",
    status: "Sedang dikerjakan",
    title: "Inventory — Manajemen Gudang",
    summary: "Placeholder ringkasan singkat untuk project Inventory yang sedang berjalan.",
    problem: "Placeholder: Pelacakan stok masuk/keluar lintas cabang secara real-time.",
    role: "Fullstack Developer",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    result: "Placeholder: Target hasil akhir saat proyek selesai.",
    imagePlaceholder: "[ Screenshot Inventory — coming soon ]",
    architecturePlaceholder: "[ Diagram Arsitektur Inventory ]",
    erdPlaceholder: "[ Diagram ERD Inventory ]",
  },
];
