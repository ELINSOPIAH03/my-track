# React Project Structure
  Ini adalah project test saya untuk masuk ke dalam sebuah instasi perusahaan
## 📂 Struktur Folder

src<br>
│<br>
│<br>
├── components<br>
│ ├── CardList.jsx<br>
│ ├── Header.jsx<br>
│ ├── InputLabel.jsx<br>
│ └── MenuBar.jsx<br>
│<br>
├── layout<br>
│ └── LayoutApp.jsx<br>
│<br>
└── pages<br>
├── Index.jsx<br>
├── InputData.jsx<br>
└── InputValidasi.jsx<br>

## 📌 Penjelasan Strukturdipakai pada aplikasi.

- **`components/`** → komponen kecil yang reusable:
  - `CardList` → daftar kartu.
  - `Header` → header halaman.
  - `InputLabel` → label input custom.
  - `MenuBar` → navigasi menu.
- **`layout/`** → berisi layout utama (`LayoutApp`) untuk membungkus halaman dengan struktur konsisten.
- **`pages/`** → berisi halaman utama aplikasi seperti Home (`Index`), Input Data, dan Input dengan Validasi.

## 📚 Library yang Digunakan

- **React** → framework utama untuk membangun UI berbasis komponen.
- **Material UI (MUI)**
  - `TextField`, `Box` → komponen UI dari `@mui/material`.
  - `LocalizationProvider`, `AdapterDateFns`, `MobileDatePicker` → dari `@mui/x-date-pickers` untuk input tanggal.
- **Date-fns** → library untuk memformat dan mengelola tanggal, digunakan oleh MUI.

## ⚙️ Alur Pengkodean

1. Setiap halaman di folder `pages/` dibungkus dengan `LayoutApp` agar tampilan konsisten.
2. Komponen kecil seperti `InputLabel` atau `CardList` digunakan kembali di beberapa halaman untuk menghindari duplikasi kode.
3. Untuk input tanggal, digunakan **MUI Date Picker** (`MobileDatePicker`) dengan `LocalizationProvider` dan `AdapterDateFns` supaya mendukung format lokal.

## 🚀 Cara Menjalankan Project

```bash
# 1. Install dependencies
npm i

# 2. Jalankan project
npm run dev
```
