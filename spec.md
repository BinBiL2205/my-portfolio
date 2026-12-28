# Spec Portofolio Nabil

## 1. Tujuan
Portofolio satu halaman (scroll) untuk fullstack developer yang fokus di backend. Harus menarik, cepat, dan nyaman di HP maupun desktop.

## 2. Stack
Next.js (App Router), TypeScript, Tailwind CSS, Motion, canvas-confetti. Deploy: Vercel.

## 3. Desain
| Token | Nilai |
|---|---|
| Latar | `#0D1110` |
| Kartu | `#121816` |
| Garis | `#2C3833` |
| Teks | `#E6ECE9` |
| Teks sekunder | `#9FADA7` |
| Aksen | `#BDA32D` |
| Garis aksen | `#9C700E` |

- Font: Geist Sans (teks), Geist Mono (terminal dan label)
- Judul hero 48–64px (HP 36px), isi 16–18px
- Lebar maksimal 1080px, jarak section 56–96px, radius 12px
- Latar dot-grid halus

## 4. Susunan halaman
1. **Navbar:** nama, link projects, about, tebak-tebakan, contact
2. **Hero:** judul "Fullstack developer yang fokus di backend", terminal, alur request (Client → API → Database → Response) yang bisa diklik, tombol "Lihat project"
3. **Projects:** tab Kasir POS, Booking Tiket, Inventory (sedang dikerjakan). Setiap ganti tab, gambar, teks, dan tech stack ikut berganti. Isi: masalah, peran, stack, hasil, diagram arsitektur, ERD
4. **About:** kartu bento berisi stack, magang, project kecil, grafik GitHub
5. **Tebak-tebakan:** kartu lucu dengan tombol "Lihat jawaban" lalu "Lagi dong"
6. **Contact:** email (tombol salin), GitHub, LinkedIn, CV

## 5. Terminal
Jendela terminal di hero dengan efek mengetik, sekali jalan:

```
$ npm install nabil
added 1 developer in 2s
✔ backend, database, frontend siap dipakai
$ _
```

- Kursor berkedip di akhir
- Teks `npm install nabil` boleh muncul lagi di tempat lain, misalnya footer atau halaman 404
- Ini hiasan, bukan paket npm sungguhan, jadi jangan beri tombol salin

## 6. Karakter tersembunyi
- Avatar kartun mengintip di 4 titik (Projects, About, Tebak-tebakan, Contact), bergantian kanan dan kiri
- Ditekan: melompat, muncul "You found me! 😄", konfeti kuning, hilang setelah 2 detik
- Contact menampilkan "x/4 karakter ditemukan"
- Tidak menutupi konten, area tekan minimal 44px

## 7. Animasi
- Hero: teks naik, titik cahaya di alur request
- Tab project: fade; gambar membesar sedikit saat hover
- About: kartu muncul bergantian saat di-scroll
- Tebak-tebakan: kartu membalik
- Durasi 200–400ms (kecuali efek mengetik)
- `prefers-reduced-motion`: animasi dimatikan, teks terminal langsung tampil

## 8. Aset
- [ ] Avatar 3 pose: mengintip, kaget, senyum (PNG/SVG/Rive)
- [ ] Screenshot tiap project (data dummy)
- [ ] Diagram arsitektur dan ERD
- [ ] CV PDF, favicon, OG image 1200×630
- [ ] 5–10 tebak-tebakan
- Ikon: Lucide, Simple Icons

## 9. Struktur folder
```
app/page.tsx
components/{Navbar,Hero,Terminal,Projects,About,Jokes,Contact,PeekCharacter}.tsx
data/{projects,jokes}.ts
public/images/
```

## 10. Selesai jika
- [ ] Rapi di lebar 360px sampai desktop
- [ ] Bisa dipakai dengan keyboard
- [ ] Teks mudah dibaca (kontras cukup)
- [ ] Skor Lighthouse Performance dan Accessibility ≥ 90
- [ ] Tidak ada data rahasia di screenshot atau kode
