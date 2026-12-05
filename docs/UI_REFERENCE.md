# UI/UX Reference & Component Contract

Dokumen ini adalah sumber kebenaran tunggal (*Single Source of Truth*) untuk seluruh antarmuka aplikasi. Semua AI agent wajib menyalin pola struktur, kelas Tailwind, dan token visual di bawah ini tanpa berimprovisasi.

---

## 1. Design Tokens (Wajib Pakai)

| Kategori | Token / Kelas Tailwind | Kode Hex / Nilai | Aturan Penggunaan |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `bg-slate-50` | `#F8FAFC` | Latar belakang utama halaman (`<body>` / wrapper luar). |
| **Surface / Card** | `bg-white` | `#FFFFFF` | Latar belakang kartu daftar, kolom input, dan panel. |
| **Border & Divider** | `border border-slate-200` | `#E2E8F0` | Garis tepi 1px untuk pemisah elemen. **Dilarang memakai `shadow-md`/`shadow-lg`**. |
| **Primary Brand** | `bg-blue-600 hover:bg-blue-700` | `#2563EB` / `#1D4ED8` | Tombol aksi utama (`Cari`, `Simpan`), tab filter aktif, dan ikon logo aplikasi. |
| **Primary Text** | `text-slate-900` | `#0F172A` | Judul halaman, nama pengirim, dan teks utama. |
| **Body / Subjek Text** | `text-slate-800` | `#1E293B` | Baris subjek atau sub-judul item. |
| **Muted / Snippet Text** | `text-slate-500` | `#64748B` | Pratinjau deskripsi singkat, placeholder, dan stempel waktu normal. |
| **Highlight / Unread** | `border-l-4 border-l-blue-600` | `#2563EB` | Penanda item baru/belum dibaca beserta stempel waktu `text-blue-600 font-semibold`. |
| **Radius Utama** | `rounded-xl` | `12px` | Input pencarian, tombol aksi utama, kartu daftar, dan kotak ikon logo. |
| **Radius Pill / Bulat** | `rounded-full` | `9999px` | Filter tab (`Semua`, `Belum dibaca`), badge role (`Admin`), dan avatar inisial. |

### Tipografi & Ikonografi
- **Font Family:** `Inter`, `Plus Jakarta Sans`, atau system sans-serif bersih (`font-sans antialiased`).
- **Icon Set:** Wajib **Lucide Icons** (`stroke-width="2"`). Ukuran standar: `w-4 h-4` di dalam input/tombol, `w-5 h-5` di top navbar.

---

## 2. Konfigurasi Tailwind (Opsional untuk `tailwind.config` / CDN)
Jika proyek menggunakan konfigurasi Tailwind kustom, gunakan blok ekstensi berikut:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        brand: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          subtle: '#EFF6FF',
        }
      },
      borderRadius: {
        card: '0.75rem',
      }
    }
  }
}

# Component Registry (Copy-Paste Primitives)
## Top Navigation Bar
<header class="w-full max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
  <div class="flex items-center gap-3">
    <div class="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
      <!-- Lucide Icon: Mail (w-5 h-5) -->
    </div>
    <h1 class="text-lg font-bold text-slate-900 tracking-tight">Kotak masuk</h1>
  </div>

  <div class="flex items-center gap-2 text-slate-600">
    <span class="px-3 py-1 text-xs font-medium bg-white border border-slate-200 rounded-full text-slate-700">
      Admin
    </span>
    <button type="button" class="p-2 rounded-lg hover:bg-slate-200/60 text-slate-600 transition" title="Pengguna">
      <!-- Lucide Icon: Users (w-5 h-5) -->
    </button>
    <button type="button" class="p-2 rounded-lg hover:bg-slate-200/60 text-slate-600 transition" title="Aktivitas">
      <!-- Lucide Icon: Activity (w-5 h-5) -->
    </button>
    <button type="button" class="p-2 rounded-lg hover:bg-slate-200/60 text-slate-600 transition" title="Pengaturan">
      <!-- Lucide Icon: SlidersHorizontal (w-5 h-5) -->
    </button>
    <button type="button" class="p-2 rounded-lg hover:bg-slate-200/60 text-slate-600 transition" title="Mode Gelap">
      <!-- Lucide Icon: Moon (w-5 h-5) -->
    </button>
    <button type="button" class="p-2 rounded-lg hover:bg-slate-200/60 text-slate-600 transition" title="Keluar">
      <!-- Lucide Icon: LogOut (w-5 h-5) -->
    </button>
  </div>
</header>

## Search Bar & Filter Inputs
<section class="w-full max-w-5xl mx-auto px-4 space-y-2.5">
  <!-- Baris Pencarian Utama + Tombol Biru Terpisah -->
  <div class="flex items-center gap-2">
    <div class="relative flex-1">
      <span class="absolute inset-y-0 left-3.5 flex items-center text-slate-400 pointer-events-none">
        <!-- Lucide Icon: Search (w-4 h-4) -->
      </span>
      <input 
        type="text" 
        placeholder="Cari email..." 
        class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition"
      />
    </div>
    <button 
      type="button" 
      class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl flex items-center gap-2 shrink-0 transition"
    >
      <!-- Lucide Icon: Search (w-4 h-4) -->
      <span>Cari</span>
    </button>
  </div>

  <!-- Baris Filter Sekunder Full-Width -->
  <div class="relative w-full">
    <span class="absolute inset-y-0 left-3.5 flex items-center text-slate-400 pointer-events-none">
      <!-- Lucide Icon: Mail (w-4 h-4) -->
    </span>
    <input 
      type="text" 
      placeholder="Filter alamat penerima (mis. budi atau budi@ciltim.web.id)" 
      class="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 transition"
    />
  </div>
</section>

## Pill Filter Tabs & Bulk Action Toolbar
<section class="w-full max-w-5xl mx-auto px-4 pt-3 pb-2 space-y-3">
  <!-- Pill Filter -->
  <div class="flex items-center gap-2">
    <button type="button" class="px-4 py-1.5 rounded-full text-sm font-medium bg-blue-600 text-white transition">
      Semua
    </button>
    <button type="button" class="px-4 py-1.5 rounded-full text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition">
      Belum dibaca
    </button>
  </div>

  <!-- Bulk Action Toolbar -->
  <div class="flex items-center justify-between py-1 text-sm text-slate-600">
    <label class="flex items-center gap-2.5 cursor-pointer select-none">
      <input type="checkbox" class="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600" />
      <span>Pilih semua</span>
    </label>

    <div class="flex items-center gap-4">
      <button type="button" class="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 font-medium transition">
        <!-- Lucide Icon: CheckCheck (w-4 h-4) -->
        <span>Tandai semua dibaca</span>
      </button>
      <button type="button" class="p-1.5 rounded-lg hover:bg-slate-200/60 text-slate-600 transition" title="Muat ulang">
        <!-- Lucide Icon: RefreshCw (w-4 h-4) -->
      </button>
    </div>
  </div>
</section>

## List Card Item (Read vs Unread State)
<main class="w-full max-w-5xl mx-auto px-4 pb-8 space-y-2">
  <!-- 1. State SUDAH DIBACA (Normal) -->
  <article class="flex items-start gap-3.5 p-4 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition cursor-pointer">
    <div class="w-10 h-10 rounded-full bg-amber-700 text-white text-sm font-semibold flex items-center justify-center shrink-0">
      C
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-sm font-medium text-slate-900 truncate">Cloudflare</h2>
        <span class="text-xs text-slate-500 shrink-0">11.36</span>
      </div>
      <p class="text-sm text-slate-800 truncate mt-0.5">[Action required] Verify your email address</p>
      <p class="text-xs text-slate-500 truncate mt-0.5">Your account needs a confirmed email address Verify your email...</p>
    </div>
  </article>

  <!-- 2. State BELUM DIBACA (Highlight Garis Kiri Biru + Teks Tebal) -->
  <article class="flex items-start gap-3.5 p-4 bg-white border border-slate-200 border-l-4 border-l-blue-600 rounded-xl hover:border-slate-300 transition cursor-pointer">
    <div class="w-10 h-10 rounded-full bg-pink-700 text-white text-sm font-semibold flex items-center justify-center shrink-0">
      F
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-sm font-bold text-slate-900 truncate">Facebook</h2>
        <span class="text-xs font-semibold text-blue-600 shrink-0">08.06</span>
      </div>
      <p class="text-sm font-semibold text-slate-900 truncate mt-0.5">Apakah Anda baru saja login di sekitar Semarang di perangkat baru?</p>
      <p class="text-xs text-slate-500 truncate mt-0.5">Kami mendeteksi aktivitas masuk baru pada akun Anda...</p>
    </div>
  </article>
</main>

## Form Card & Modal Container (Untuk Halaman Pengaturan / Detail)
<!-- Kartu Kontainer Halaman Sekunder -->
<div class="w-full max-w-5xl mx-auto px-4">
  <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
    <div class="border-b border-slate-100 pb-3">
      <h2 class="text-base font-bold text-slate-900">Judul Bagian</h2>
      <p class="text-xs text-slate-500 mt-0.5">Deskripsi singkat pengaturan atau formulir.</p>
    </div>
    
    <!-- Konten Form -->
    <div class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-slate-700 mb-1.5">Label Input</label>
        <input type="text" class="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-blue-600" />
      </div>
    </div>

    <!-- Footer Aksi -->
    <div class="pt-2 flex items-center justify-end gap-2">
      <button type="button" class="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-xl transition">
        Batal
      </button>
      <button type="button" class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition">
        Simpan Perubahan
      </button>
    </div>
  </div>
</div>

## Inbox Email, Verifikasi & Detail Teknis
Gunakan daftar kartu ringkas yang dapat discroll, dengan panel baca berdampingan di layar lebar dan satu panel aktif pada layar kecil. Daftar dan panel baca memiliki scroll masing-masing agar konten tidak bercampur. Inbox ini bersifat penerima saja: jangan tampilkan aksi menulis atau mengirim email. Ringkas hasil SPF/DKIM/DMARC menjadi badge, dan tampilkan metadata teknis sebagai daftar definisi, bukan tabel.

Deteksi OTP hanya dari konteks kode/verifikasi agar angka invoice atau tanggal tidak ditampilkan sebagai OTP. Daftar tautan hanya menerima URL HTTP(S), menampilkan host tujuan, dan membuka tab baru dengan `rel="noopener noreferrer"`. Sediakan tombol salin berlabel aksesibel untuk kode dan alamat email.

Untuk produksi di Cloudflare, Email Routing diterima oleh Worker; Worker perlu menyimpan pesan dan menyajikan endpoint baca untuk UI statis ini. UI tidak mengirim email dan contoh berikut tidak mengasumsikan penyimpanan atau endpoint tertentu.

```html
<div class="grid min-h-screen grid-cols-1 bg-slate-50 md:grid-cols-[22rem_minmax(0,1fr)]">
  <section aria-label="Daftar email" class="min-w-0 border-r border-slate-200 bg-white">
    <header class="space-y-3 border-b border-slate-200 p-4">
      <h1 class="text-base font-bold text-slate-900">Kotak masuk</h1>
      <label class="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
      <i data-lucide="search" class="w-4 h-4 text-slate-400"></i>
        <input type="search" placeholder="Cari nama, alamat, subjek..." class="min-w-0 flex-1 text-sm" />
      </label>
      <div class="flex gap-2">
        <button class="rounded-full bg-blue-600 px-3 py-1 text-xs font-medium text-white">Semua</button>
        <button class="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">Belum dibaca</button>
      </div>
    </header>
    <div class="space-y-2 p-2">
      <button class="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left">
        <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-semibold text-white">MP</span>
        <span class="min-w-0 flex-1">
          <span class="flex justify-between gap-2">
            <span class="truncate text-sm font-medium text-slate-900">Maya Prasetyo</span>
            <span class="text-xs text-slate-500">09.42</span>
          </span>
          <span class="mt-1 flex justify-between gap-2">
            <span class="truncate text-sm text-slate-800">Revisi desain halaman beranda</span>
            <span class="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">Tautan</span>
          </span>
          <span class="mt-1 block truncate text-xs text-slate-500">Versi terbaru sudah siap ditinjau...</span>
        </span>
      </button>
    </div>
  </section>
  <article class="min-w-0 p-4 md:p-7">
    <h2 class="text-lg font-bold text-slate-900">Revisi desain halaman beranda</h2>
    <div class="mt-2 flex items-center gap-2 text-sm text-slate-600">
      <span>Maya Prasetyo &lt;maya@studioaruna.id&gt;</span>
      <button type="button" aria-label="Salin alamat pengirim" class="rounded-lg p-1 text-slate-500"><i data-lucide="copy" class="w-4 h-4"></i></button>
    </div>
    <div class="mt-1 flex items-center gap-2 text-sm text-slate-600">
      <span>Kepada Nara Putri &lt;nara@ruangkerja.id&gt;</span>
      <button type="button" aria-label="Salin alamat penerima" class="rounded-lg p-1 text-slate-500"><i data-lucide="copy" class="w-4 h-4"></i></button>
    </div>
    <section aria-label="Hasil verifikasi email" class="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-3">
      <span class="text-xs font-semibold text-slate-700">Verifikasi</span>
      <div class="flex flex-wrap gap-2">
        <span class="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">SPF · Lulus</span>
        <span class="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">DKIM · Lulus</span>
        <span class="rounded-full bg-amber-50 px-2 py-1 text-xs text-amber-700">DMARC · Periksa</span>
      </div>
    </section>
    <section aria-label="Kode verifikasi terdeteksi" class="mt-3 rounded-xl border border-slate-200 bg-white p-3">
      <h3 class="text-xs font-semibold text-slate-700">Kode terdeteksi · Otomatis</h3>
      <button type="button" class="mt-2 flex min-h-9 items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 text-blue-700" aria-label="Salin kode verifikasi">
        <code class="font-bold tracking-wider">482916</code>
        <i data-lucide="copy" class="w-4 h-4"></i>
      </button>
    </section>
    <section aria-label="Tautan di dalam email" class="mt-3 rounded-xl border border-slate-200 bg-white p-3">
      <h3 class="text-xs font-semibold text-slate-700">Tautan · 1</h3>
      <a href="https://studioaruna.id/share/beranda-v4" target="_blank" rel="noopener noreferrer" class="mt-2 flex items-center gap-2 rounded-lg border border-slate-100 p-2 text-sm text-blue-600">
        <span class="font-medium">studioaruna.id</span>
        <span class="min-w-0 flex-1 truncate text-slate-500">/share/beranda-v4</span>
        <i data-lucide="external-link" class="w-4 h-4"></i>
      </a>
    </section>
    <nav aria-label="Detail email" class="mt-4 flex gap-2">
      <button class="rounded-full bg-blue-600 px-3 py-1.5 text-xs font-medium text-white">Isi</button>
      <button class="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600">Teknis</button>
    </nav>
    <dl class="mt-3 rounded-xl border border-slate-200 bg-white">
      <div class="flex gap-4 border-b border-slate-100 p-2.5 text-xs">
        <dt class="w-28 shrink-0 text-slate-500">Message-ID</dt>
        <dd class="break-all text-slate-800">&lt;message-id@contoh.id&gt;</dd>
      </div>
      <div class="flex gap-4 border-b border-slate-100 p-2.5 text-xs">
        <dt class="w-28 shrink-0 text-slate-500">Envelope From</dt>
        <dd class="break-all text-slate-800">pengirim@contoh.id</dd>
      </div>
      <div class="flex gap-4 border-b border-slate-100 p-2.5 text-xs">
        <dt class="w-28 shrink-0 text-slate-500">Envelope To</dt>
        <dd class="break-all text-slate-800">penerima@contoh.id</dd>
      </div>
      <div class="flex gap-4 border-b border-slate-100 p-2.5 text-xs">
        <dt class="w-28 shrink-0 text-slate-500">Diterima</dt>
        <dd class="text-slate-800">mx.pengirim.id → mx.penerima.id</dd>
      </div>
      <div class="flex gap-4 p-2.5 text-xs">
        <dt class="w-28 shrink-0 text-slate-500">Ukuran</dt>
        <dd class="text-slate-800">18,4 KB</dd>
      </div>
    </dl>
    <button class="mt-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">Raw</button>
  </article>
</div>
```

# AI Self-Verification Checklist (Wajib Cek Sebelum Output)
[ ] Apakah latar belakang utama halaman menggunakan bg-slate-50 dan permukaan elemen menggunakan bg-white?
[ ] Apakah seluruh drop-shadow tebal (shadow-md, shadow-lg, shadow-xl) telah dihilangkan dan diganti border border-slate-200?
[ ] Apakah seluruh input, tombol aksi utama, dan kartu menggunakan rounded-xl serta filter tab/badge/avatar menggunakan rounded-full?
[ ] Apakah elemen daftar disusun sebagai kartu terpisah (space-y-2) dan bukan tabel HTML (<table>)?
[ ] Apakah seluruh ikon menggunakan Lucide Icons dengan ukuran proporsional (w-4 h-4 / w-5 h-5)?