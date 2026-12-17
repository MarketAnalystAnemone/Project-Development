// Daftar link tim Market Analyst Anemone.
// Tambah link: salin satu blok { ... }, ganti isinya, simpan.
// ikon: satu emoji (boleh dikosongkan).
// kategori harus sama persis dengan salah satu nama di KATEGORI.

const KATEGORI = [
  "Sistem & Tools",
  "Data Wilayah & Outlet",
  "Monitoring & KPI",
  "Live Maps",
  "Dokumentasi Project Development",
  "Website Pendukung",
  "Lainnya",
];

const LINKS = [
  {
    judul: "Login Sistem HO",
    ikon: "🏢",
    url: "https://headoffice.anemoneindonesia.com/login",
    kategori: "Sistem & Tools",
    ket: "Sistem Head Office Anemone",
  },
  {
    judul: "Layout Renovasi Outlet",
    ikon: "📐",
    url: "https://marketanalystanemone.github.io/Anemone-Layout-Outlet/#k=3Qjs0YhYZTnCed1kDDQoFw",
    kategori: "Sistem & Tools",
    ket: "Tampilan 3D, layout 2D, buku panduan outlet",
  },
  {
    judul: "Wilayah Prioritas SeIndonesia",
    ikon: "🗺️",
    url: "https://script.google.com/macros/s/AKfycby8lQrw2YvirdBC_ejdeqO-hytCkjm20wtu3tgi1gS62r5nEMFfj3QJn3UalmAJvxqc/exec",
    kategori: "Data Wilayah & Outlet",
    ket: "Daftar wilayah prioritas buka outlet",
  },
  {
    judul: "Daftar Outlet",
    ikon: "📍",
    url: "https://docs.google.com/spreadsheets/d/1o0V7tLOJ1wkDTWRhGBmTy8Tnv2-Ce_gFz7S6E0K69Lc/edit?gid=915340386#gid=915340386",
    kategori: "Data Wilayah & Outlet",
    ket: "Spreadsheet daftar outlet Anemone",
  },
  {
    judul: "Monitoring Harian",
    ikon: "📅",
    url: "https://docs.google.com/spreadsheets/d/1iMOpeUdRJhjQjlotfXgeJZC2AeNMNF5OUScTbT8Mrpo/edit?gid=0#gid=0",
    kategori: "Monitoring & KPI",
    ket: "Spreadsheet monitoring harian tim",
  },
  {
    judul: "KPI Digital",
    ikon: "📊",
    url: "https://script.google.com/macros/s/AKfycbyuD5MTHb0mL77iVFYrxCKoHZj7Yy-EUz7b3qozqiziPeTytatdYJGM60Icy7qfNRlGsA/exec",
    kategori: "Monitoring & KPI",
    ket: "Dashboard KPI digital",
  },
  {
    judul: "Detail Data PAUD (TK-KB-RA)",
    ikon: "🧸",
    url: "https://referensi.data.kemendikdasmen.go.id/satpen/paud/000000/0",
    kategori: "Website Pendukung",
    ket: "Referensi data sekolah PAUD per wilayah, Kemendikdasmen",
  },
  {
    judul: "Detail Data SD + MI",
    ikon: "🏫",
    url: "https://referensi.data.kemendikdasmen.go.id/satpen/dikdas/000000/0",
    kategori: "Website Pendukung",
    ket: "Referensi data sekolah SD dan MI per wilayah, Kemendikdasmen",
  },
  {
    judul: "Jumlah Siswa",
    ikon: "👧",
    url: "https://data.kemendikdasmen.go.id/data-induk/pd/jumlah-per-wilayah",
    kategori: "Website Pendukung",
    ket: "Jumlah peserta didik per wilayah, Kemendikdasmen",
  },
  {
    judul: "Database Jumlah Sekolah (Alternatif)",
    ikon: "🔢",
    url: "https://data.kemendikdasmen.go.id/data-induk/satpen/jumlah",
    kategori: "Website Pendukung",
    ket: "Jumlah satuan pendidikan per wilayah, Kemendikdasmen",
  },
  {
    judul: "Aset Desain Interior",
    ikon: "🛋️",
    url: "https://www.bimobject.com/en",
    kategori: "Website Pendukung",
    ket: "Cari objek 3D dan aset desain interior (BIMobject)",
  },
  {
    judul: "Survey Final",
    ikon: "📋",
    url: "https://drive.google.com/drive/folders/1bc6B-_POgYdqDuHZXIbwRNEzs8ng7aen",
    kategori: "Dokumentasi Project Development",
    ket: "Folder Drive hasil survey final lokasi",
  },
  {
    judul: "Persetujuan Lokasi",
    ikon: "✅",
    url: "https://drive.google.com/drive/folders/1aH3Hx6MvmW0lQtsVzA40QKdcc7C2ZrGw",
    kategori: "Dokumentasi Project Development",
    ket: "Folder Drive dokumen persetujuan lokasi",
  },
  {
    judul: "Area Proteksi",
    ikon: "🛡️",
    url: "https://drive.google.com/drive/folders/1nvh2SM05Rdu0Sdxetkw9diRb8iY0Rak5",
    kategori: "Dokumentasi Project Development",
    ket: "Folder Drive dokumen area proteksi outlet",
  },
  {
    judul: "Surat Pernyataan Area Proteksi Franchisee",
    ikon: "📝",
    url: "https://drive.google.com/drive/folders/1RTqe6ReVZCLM2KYlWpYFbRWRxavcOhne",
    kategori: "Dokumentasi Project Development",
    ket: "Folder Drive surat pernyataan area proteksi dari franchisee",
  },
];
