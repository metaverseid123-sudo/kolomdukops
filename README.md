# lapdusingops — Dokumentasi Kegiatan Babinsa

Aplikasi web statis untuk menyusun laporan dukungan operasional Babinsa: mengimpor foto, metadata, dan narasi, lalu menyiapkan lampiran dokumentasi serta rincian anggaran untuk dicetak atau disimpan sebagai PDF.

Dokumen ini menjelaskan letak file, fungsi setiap bagian, format input, serta hal yang perlu diperiksa jika aplikasi atau aset tidak terbaca. Nama file dan folder bersifat peka huruf besar/kecil pada hosting Linux; gunakan nama persis seperti yang tertulis di bawah.

## Struktur repository

```text
kolomdukops/
├── README.md
├── index.html
├── styles.css
├── script.js
├── zip-reader.js
├── photo-json.js
├── draft-manager.js
├── pwa.js
├── service-worker.js
├── manifest.webmanifest
├── tt.txt
├── data/
│   ├── report-data.js
│   ├── Babinsa/
│   │   └── 31020330156583.png
│   ├── danramil/
│   │   └── 31020330156583.png
│   ├── stempel/
│   │   └── stempel.png
│   └── tanda tangan/
│       └── .keep
├── fonts/
│   ├── Arial.ttf
│   └── ArialCE.ttf
├── icons/
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon-96x96.png
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── site.webmanifest
│   ├── tni-ad-insignia.svg
│   ├── web-app-manifest-192x192.png
│   └── web-app-manifest-512x512.png
├── tests/
│   ├── report-data.test.js
│   └── zip-reader.test.js
└── .github/
    └── workflows/
        ├── codeql.yml
        ├── jekyll-docker.yml
        ├── main.yml
        ├── npm-publish-github-packages.yml
        ├── npm-publish.yml
        └── webpack.yml
```

## Fungsi file utama

Semua file aplikasi web diletakkan di **root repository**. Jangan memindahkan file JavaScript/CSS ke `data/`, `fonts/`, atau `icons/` tanpa sekaligus mengubah rujukan di `index.html`, CSS, manifest, dan service worker.

| File | Lokasi | Fungsi |
| --- | --- | --- |
| `index.html` | root | Halaman dan susunan dokumen laporan. Memuat stylesheet, data desa, dan skrip aplikasi; urutan pemuatan skrip penting. |
| `styles.css` | root | Tampilan aplikasi, tata letak cetak A4 lanskap, serta aturan font. |
| `script.js` | root | Logika utama: membaca ZIP/TXT, memasang foto dan metadata, mengatur periode/desa, mengisi laporan serta aset tanda tangan/stempel, dan mencetak. |
| `zip-reader.js` | root | Membaca isi ZIP di browser, termasuk gambar, teks, JSON, identitas, dan tanggal arsip. |
| `photo-json.js` | root | Membaca metadata JSON foto dan membuat caption koordinat, desa, tanggal, serta waktu. |
| `draft-manager.js` | root | Menyimpan dan memulihkan draf otomatis; data formulir memakai `localStorage`, blob foto memakai IndexedDB browser. |
| `pwa.js` | root | Mengatur manifest dan pendaftaran service worker untuk aplikasi web progresif. |
| `service-worker.js` | root | Cache aset aplikasi untuk penggunaan kembali/offline dan pembaruan cache. |
| `manifest.webmanifest` | root | Nama, warna, ikon, dan konfigurasi instalasi PWA; ikon merujuk ke `icons/`. |
| `data/report-data.js` | `data/` | Daftar desa/kelurahan, kode laporan, urutan desa, serta nama, pangkat, dan NRP Babinsa per desa. |

Urutan skrip di bagian bawah `index.html` adalah bagian dari dependensi aplikasi: `data/report-data.js`, `zip-reader.js`, `script.js`, `photo-json.js`, `draft-manager.js`, lalu `pwa.js`. Jika fungsi/data tidak ditemukan, pastikan file tetap di root atau lokasi yang dirujuk dan urutannya tidak berubah.

## Isi folder dan lokasi aset

### `data/`

Folder ini untuk data aplikasi serta gambar pendukung laporan—bukan untuk skrip utama.

- `data/report-data.js`: sumber daftar desa dan identitas Babinsa bawaan. Jika nama, pangkat, NRP, urutan desa, atau kode desa perlu diperbarui, periksa data di file ini.
- `data/danramil/`: tanda tangan Komandan Koramil. Gunakan nama file berbasis NRP, misalnya `data/danramil/3900357556789.png`.
- `data/Babinsa/`: tanda tangan Babinsa. Gunakan nama file berbasis NRP, misalnya `data/Babinsa/31020330156583.png`. Kode saat ini juga mencoba folder huruf kecil `data/babinsa/`, tetapi gunakan `data/Babinsa/` sebagai lokasi baku yang sudah ada di repository.
- `data/stempel/`: stempel satuan. Nama yang disarankan `stempel.png` atau `stamp.png`; gambar yang sesuai di folder ini dapat dipilih aplikasi.
- `data/tanda tangan/`: saat ini sengaja hanya berisi `.keep`; bukan lokasi yang dibaca oleh pemilih tanda tangan. Jangan menaruh tanda tangan di sini—gunakan folder `danramil/` atau `Babinsa/` sesuai perannya.
- `.keep`: file penanda agar folder kosong tetap tersimpan di Git. Jangan hapus bila folder belum memiliki aset.

Nama file tanda tangan dicocokkan dengan identitas/NRP yang dipakai laporan; format umum yang didukung adalah PNG, JPG/JPEG, atau WEBP. Nama berbasis NRP paling mudah dipelihara. Nama folder dan file harus cocok huruf besar/kecil dengan contoh.

### `fonts/`

- `fonts/Arial.ttf`: font lokal utama yang dirujuk oleh `styles.css` untuk tampilan dan hasil cetak.
- `fonts/ArialCE.ttf`: aset font yang tersedia di repository, tetapi tidak dirujuk secara langsung oleh `styles.css` saat ini.

Jangan meletakkan font di root atau mengganti nama file tanpa memperbarui URL `fonts/...` di CSS.

### `icons/`

Berisi ikon browser dan PWA, bukan gambar laporan: favicon (`favicon.*`), ikon Android/iOS (`android-chrome-*`, `apple-touch-icon.png`, `web-app-manifest-*`), metadata ikon (`site.webmanifest`), dan insignia (`tni-ad-insignia.svg`). `manifest.webmanifest` di root saat ini memakai `icons/web-app-manifest-192x192.png` dan `icons/web-app-manifest-512x512.png`.

### `tests/`

- `tests/report-data.test.js`: pengujian inferensi desa dari narasi.
- `tests/zip-reader.test.js`: pengujian pembacaan tanggal, identitas, serta pemisahan gambar pendukung dari foto laporan.

Tes menggunakan test runner bawaan Node.js; tidak ada `package.json` di root. Jalankan dari root repository dengan `node --test`.

### `.github/workflows/`

Berisi definisi GitHub Actions (`codeql.yml`, `jekyll-docker.yml`, `main.yml`, `npm-publish-github-packages.yml`, `npm-publish.yml`, `webpack.yml`). Ini konfigurasi otomatisasi repository, bukan file yang dimuat aplikasi di browser. Periksa workflow yang relevan sebelum mengubah proses build, pemeriksaan, atau publikasi.

### `tt.txt`

File root ini hanya berukuran satu byte dan tidak dirujuk oleh kode aplikasi yang ada. Bukan lokasi untuk TXT narasi laporan; narasi dimasukkan lewat tombol unggah atau dari TXT di dalam ZIP.

## Format file masukan

### ZIP foto

Unggah satu ZIP untuk setiap slot foto (slot 1–9). ZIP dipakai untuk mengganti isi slot yang dipilih; unggahan ZIP pertama pada alur unggah kumpulan memulai draf laporan baru setelah berhasil dibaca.

- Foto yang dipakai harus PNG, JPG, atau JPEG. Nama `1.jpg`–`9.jpg`, `foto1.jpg`–`foto9.jpg`, atau nama yang menyertakan tanggal dapat membantu pemetaan/penyusunan foto. Foto lain diurutkan berdasarkan nama/path di ZIP.
- JSON boleh berupa objek metadata atau array data foto. Metadata dapat berisi `nama_desa`, `tanggal`, `koordinat`, dan `waktu`; identitas dapat menggunakan objek `danramil` dan `babinsa` dengan `name`/`nama`, `rank`/`pangkat`, dan `nrp`. Beberapa nama kolom Indonesia/variasi huruf besar juga dikenali.
- Untuk caption foto, JSON harus berupa array objek yang memiliki `nama_desa`, `tanggal` (contoh `05 November 2026`), `koordinat`, dan `waktu`. Semua record caption dalam satu JSON harus memiliki desa, bulan, dan tahun yang sama.
- TXT dalam ZIP dapat mengisi narasi: satu baris untuk satu kegiatan, dengan tanggal dan narasi dipisahkan tab, misalnya `05 November 2026<TAB>Kegiatan ...`. Pemisah spasi setelah tanggal juga didukung. Narasi tanpa tanggal tetap dapat dibaca, tetapi tidak dicocokkan berdasarkan tanggal.
- Periode laporan dipilih dari tanggal metadata JSON terlebih dahulu, lalu tanggal pada TXT, lalu tanggal yang ditemukan pada nama file foto.
- Foto pendukung yang namanya/path-nya menunjukkan stempel atau tanda tangan akan dikecualikan dari slot foto. Namun gambar stempel dan tanda tangan untuk laporan harus disimpan di folder repository pada `data/`; aset di dalam ZIP tidak digunakan sebagai gambar tanda tangan/stempel keluaran.

Jika arsip berisi banyak foto, aplikasi memakai gambar pertama yang sesuai pada slot ZIP tersebut. Arsip ZIP terkompresi memerlukan browser modern yang mendukung `DecompressionStream`; ZIP64 dan arsip multi-disk tidak didukung.

### JSON identitas

Contoh objek metadata dan identitas:

```json
{
  "nama_desa": "Sukasada",
  "tanggal": "05 November 2026",
  "danramil": {
    "name": "I Kadek Sumalia",
    "rank": "Kapten Inf",
    "nrp": "3900357556789"
  },
  "babinsa": {
    "name": "Nyoman Andik",
    "rank": "Serka",
    "nrp": "31020330156583"
  }
}
```

Contoh JSON caption foto (simpan sebagai array; satu objek untuk setiap foto):

```json
[
  {
    "nama_desa": "Sukasada",
    "tanggal": "05 November 2026",
    "koordinat": "-8.12345, 115.12345",
    "waktu": "09:30 WITA"
  }
]
```

JSON identitas tidak menggantikan `data/report-data.js` sebagai daftar Babinsa bawaan; identitas yang disertakan pada arsip dapat menjadi data untuk laporan yang sedang diimpor.

### TXT narasi

Contoh isi TXT:

```text
05 November 2026\tMelaksanakan kegiatan pembinaan di Desa Sukasada.
06 November 2026\tMelaksanakan pemantauan wilayah.
```

Tanggal dapat memakai nama bulan Indonesia. Pastikan setiap baris berada pada baris tersendiri dan narasi setelah tanggal tidak kosong.

## Menjalankan dan memeriksa aplikasi

Aplikasi tidak memerlukan proses kompilasi untuk file utama. Sajikan root repository melalui web server lokal atau hosting statis (misalnya GitHub Pages), lalu buka `index.html` melalui server. Service worker/PWA memerlukan konteks aman seperti HTTPS atau `localhost`; membuka langsung melalui `file://` dapat membuat fitur browser tertentu tidak tersedia.

Jika ada masalah, periksa secara berurutan:

1. File inti masih di root dan nama/path pada `index.html`, manifest, CSS, serta service worker sesuai.
2. Console browser untuk 404 atau error JavaScript; pastikan `data/report-data.js` dimuat sebelum `script.js`.
3. Folder dan nama file gambar di `data/` benar, ekstensi sesuai, serta nama NRP sama dengan identitas yang tampil.
4. Isi ZIP: format gambar didukung, arsip tidak terenkripsi/ZIP64, dan tanggal/kolom JSON atau TXT mengikuti format di atas.
5. Jalankan tes dari root repository: `node --test`.
