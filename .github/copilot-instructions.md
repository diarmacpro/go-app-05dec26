
# VS Code Autopilot & Copilot UI/UX Instructions

Anda bekerja di dalam repositori dengan standar desain **Clean Soft-Modern SaaS (Light Mode)**.

1. **Sumber Kebenaran Tunggal:** Selalu rujuk file `docs/UI_REFERENCE.md` sebelum membuat atau memodifikasi komponen antarmuka.
2. **Kepatuhan Token Tailwind:**
   - Latar belakang layar utama wajib `bg-slate-50` (`#F8FAFC`).
   - Permukaan kartu/kontainer wajib `bg-white border border-slate-200` tanpa bayangan tebal (`shadow-md`/`shadow-lg` dilarang).
   - Aksi utama & tab aktif wajib `bg-blue-600 hover:bg-blue-700 text-white`.
   - Radius sudut input, tombol aksi utama, dan kartu daftar wajib `rounded-xl`.
   - Radius sudut filter pill, badge status, dan avatar wajib `rounded-full`.
   - Ikon wajib menggunakan **Lucide Icons** dengan ukuran proporsional (`w-4 h-4` atau `w-5 h-5`).
3. **Konsistensi Tata Letak:** Jangan mengubah daftar (list) menjadi `<table>` klasik; gunakan kartu terpisah (`space-y-2`) sesuai pola di `docs/UI_REFERENCE.md`.
4. **Pembaruan Referensi:** Jika Anda membuat pola komponen baru yang belum ada di `docs/UI_REFERENCE.md`, tambahkan struktur HTML-nya ke dalam file tersebut agar konsisten untuk halaman berikutnya.


# Project Rules & UI/UX Enforcement

## 1. Aturan Wajib UI/UX (Strict Guardrail)
- Sebelum menulis, mengubah, atau me-review kode antarmuka (HTML, JSX, TSX, Preact, Vue, atau CSS) apa pun, **WAJIB membaca `docs/UI_REFERENCE.md` terlebih dahulu**.
- Dilarang keras mengarang gaya desain sendiri, menambah gradasi warna, atau menggunakan *drop-shadow* tebal (`shadow-md`, `shadow-lg`, `shadow-xl`).
- Setiap komponen UI baru (Modal, Form, Alert, Empty State, Drawer, dll.) wajib dirakit menggunakan **Design Tokens** di `docs/UI_REFERENCE.md`, lalu potongan kode HTML/Tailwind komponen baru tersebut wajib ditambahkan ke bagian **Component Registry** di `docs/UI_REFERENCE.md`.

## 2. Progressive Disclosure Index
- Cek `INDEX.md` di *root* repo untuk memetakan dokumen referensi sebelum mengeksekusi tugas.
- Selesaikan halaman atau fitur secara utuh dan siap pakai tanpa menyisakan *placeholder* `// TODO` pada logika UI.

## 3. Verifikasi Mandiri Sebelum Output
- Jalankan pengecekan terhadap **AI Self-Verification Checklist** di bagian akhir `docs/UI_REFERENCE.md` sebelum mengirimkan kode final.