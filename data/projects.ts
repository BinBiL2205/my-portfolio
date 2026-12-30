export type Project = {
  id: string;
  label: string;
  status?: string;
  title: string;
  problem: string;
  role: string;
  stack: string[];
  result: string;
  images: string[];
};

export const projects: Project[] = [
  {
    id: "kasir-pos",
    label: "Kasio (POS)",
    title: "Kasio (POS)",
    problem:
      "Pemilik usaha kesulitan mengawasi kasir, pencatatan pendapatan rawan hilang, dan menu sulit dikelola.",
    role: "Frontend & Database",
    stack: ["Node.js", "PostgreSQL", "TypeScript", "Supabase"],
    result:
      "Aplikasi kasir yang mencatat transaksi secara terpusat sehingga pendapatan lebih mudah dipantau, serta memudahkan pengelolaan menu.",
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
  },
  {
    id: "booking-tiket",
    label: "Event Tiket",
    title: "Event Tiket",
    problem:
      "Admin event/EO sulit mengelola event yang akan datang dan menghitung tiket terjual.",
    role: "Fullstack",
    stack: ["Node.js", "PostgreSQL", "docker", "Payment Gateway"],
    result:
      "Platform untuk mengelola jadwal dan data event serta memantau jumlah tiket terjual dalam satu tempat.",
    images: [
      "/images/projects/tiket/Screenshot_25-12-2026_153852_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_153944_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_154011_booking-tiket-sistem.vercel.app.jpeg",
      "/images/projects/tiket/Screenshot_25-12-2026_154155_booking-tiket-sistem.vercel.app.jpeg",
    ],
  },
  {
    id: "LMS",
    label: "LMS",
    status: "WIP (landing page)",
    title: "LMS",
    problem: "Sulit menjangkau pasar yang lebih luas.",
    role: "Frontend",
    stack: ["Next.js", "drizzle", "PostgreSQL", "Tailwind CSS"],
    result:
      "Platform belajar online yang membantu kursus dikenal dan diakses lebih banyak orang.",
    images: [
      "/images/projects/LMS/screenshot-1798637318309.png",
      "/images/projects/LMS/screenshot-1798637355758.png",
      "/images/projects/LMS/screenshot-1798637376595.png",
      "/images/projects/LMS/screenshot-1798637416177.png",
    ],
  },
  {
    id: "inventory",
    label: "Inventory Gudang",
    status: "WIP (fase: feat/master-data-core-inventory-engine)",
    title: "Inventory Gudang",
    problem: "Barang masuk dan keluar gudang sulit diorganisir.",
    role: "Fullstack",
    stack: ["TypeScript", "React", "NestJS", "Kysely", "PostgreSQL"],
    result:
      "Sistem yang mencatat pergerakan barang secara terstruktur sehingga stok lebih mudah dilacak.",
    images: [
      "/images/projects/Inventory/Screenshot_30-12-2026_202210_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202211_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202222_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202231_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_202244_localhost.jpeg",
      "/images/projects/Inventory/Screenshot_30-12-2026_20233_localhost.jpeg",
    ],
  },
];
