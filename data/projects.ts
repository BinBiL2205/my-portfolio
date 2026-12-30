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
  images: string[];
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
    images: [
      "/images/projects/Kasio/1793186559260.jfif",
      "/images/projects/Kasio/1793186559270.jfif",
      "/images/projects/Kasio/1793186559271.jfif",
      "/images/projects/Kasio/1793186559297.jfif",
      "/images/projects/Kasio/1793186559322.jfif",
      "/images/projects/Kasio/1793186559364.jfif",
      "/images/projects/Kasio/1793186559365.jfif",
      "/images/projects/Kasio/1793186559389.jfif",
      "/images/projects/Kasio/1793186559479.jfif",
      "/images/projects/Kasio/1793186559600.jfif",
      "/images/projects/Kasio/1793186559630.jfif",
    ],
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
    images: [
      "/images/projects/tiket/screenshot-1798188472859.png",
      "/images/projects/tiket/Screenshot_25-12-2026_151540_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_153852_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_153944_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_154011_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_154155_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_16136_booking-tiket-sistem.vercel.app.jpeg",
    ],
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
    images: [
      "/images/projects/Inventory/Screenshot_30-12-2026_202210_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202211_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202222_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202231_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202244_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_20233_localhost.jpeg",
    ],
    architecturePlaceholder: "[ Diagram Arsitektur Inventory ]",
    erdPlaceholder: "[ Diagram ERD Inventory ]",
  },
  {
    id: "LMS",
    label: "LMS",
    status: "Sedang dikerjakan",
    title: "LMS — Sistem Manajemen Learning",
    summary: "Placeholder ringkasan singkat untuk project LMS yang sedang berjalan.",
    problem: "Placeholder: Pengelolaan kursus dan evaluasi siswa secara digital.",
    role: "Fullstack Developer",
    stack: ["Next.js", "drizzle", "PostgreSQL", "Tailwind CSS"],
    result: "Placeholder: Target hasil akhir saat proyek selesai.",
    images: [
      "/images/projects/LMS/screenshot-1798637318309.png",
      "/images/projects/LMS/screenshot-1798637355758.png",
      "/images/projects/LMS/screenshot-1798637376595.png",
      "/images/projects/LMS/screenshot-1798637416177.png",
    ],
    architecturePlaceholder: "[ Diagram Arsitektur LMS ]",
    erdPlaceholder: "[ Diagram ERD LMS ]",
  },
];
