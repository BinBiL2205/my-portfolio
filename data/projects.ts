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
    label: "Kasio POS",
    title: "Kasio POS — Sistem Transaksi & Stok",
    summary: "Placeholder ringkasan singkat untuk project Kasio POS.",
    problem: "Placeholder: Masalah yang diselesaikan oleh sistem kasir ini.",
    role: "Backend & Fullstack Developer",
    stack: ["Node.js", "PostgreSQL", "TypeScript", "Supabase"],
    result: "Placeholder: Dampak / hasil terukur (contoh: latensi, kecepatan transaksi).",
    imagePlaceholder: "[ Screenshot Kasio POS — data dummy ]",
    architecturePlaceholder: "[ Diagram Arsitektur Kasio POS ]",
    erdPlaceholder: "[ Diagram ERD Kasio POS ]",
  },
  {
    id: "booking-tiket",
    label: "Booking Tiket",
    title: "Booking Tiket — Reservasi & Pembayaran",
    summary: "Placeholder ringkasan singkat untuk project Booking Tiket.",
    problem: "Placeholder: Masalah double-booking dan race condition saat checkout.",
    role: "Backend Developer",
    stack: ["Node.js", "PostgreSQL", "docker", "Payment Gateway"],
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
    stack: ["Nest.js", "Kysely", "PostgreSQL", "Tailwind CSS"],
    result: "Placeholder: Target hasil akhir saat proyek selesai.",
    imagePlaceholder: "[ Screenshot Inventory — coming soon ]",
    architecturePlaceholder: "[ Diagram Arsitektur Inventory ]",
    erdPlaceholder: "[ Diagram ERD Inventory ]",
  },
];
