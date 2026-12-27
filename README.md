# lapdusingops

Saat ZIP diunggah, periode laporan otomatis mengikuti tanggal pada metadata JSON, baris TXT, atau nama file foto (berurutan).

Unggah folder ZIP memulai draf laporan baru setelah ZIP pertama berhasil dibaca. Unggah ZIP ke slot foto hanya mengganti slot tersebut.

Nama, pangkat, NRP, dan tanda tangan Babinsa pada kedua lampiran mengikuti desa di metadata JSON ZIP atau keterangan desa/kelurahan pada TXT. Saat draf lama dipulihkan, desa ikut disimpulkan dari TXT jika konsisten. Bagian pangkat/NRP pada tanda tangan ikut diperbarui otomatis.

Setiap ZIP slot 1–9 dapat memuat foto, metadata JSON, stempel, dan tanda tangan dalam satu arsip:

- Foto: nama `1.jpg`–`9.jpg`, `foto1.jpg`–`foto9.jpg`, atau tanggal pada nama file.
- TXT: setiap baris berisi tanggal dan narasi, dipisahkan tab atau spasi, contohnya `05 November 2026<TAB>Kegiatan ...`. TXT di dalam ZIP otomatis mengisi kolom narasi sesuai tanggal; tanggal yang tidak tercantum menggunakan tanggal metadata/foto ZIP.
- Stempel: `stempel.png`, `stamp.png`, atau file di folder `stempel/`.
- Tanda tangan Danramil: gunakan NRP, misalnya `data/danramil/3910357550170.png`.
- Tanda tangan Babinsa: gunakan NRP, misalnya `data/Babinsa/31030330190583.png`.
- Stempel dan gambar tanda tangan Danramil/Babinsa hanya diambil dari folder repo `data/stempel/`, `data/danramil/`, dan `data/Babinsa/`; semuanya tidak diambil dari ZIP. Format gambar: PNG, JPG/JPEG, atau WEBP.
- Folder `data/tanda tangan/` sengaja dikosongkan dan hanya berisi `.keep`.
- Nama, pangkat, dan NRP Babinsa pada tajuk tanda tangan diambil dari JSON (misalnya `babinsa.nama` / `babinsa.name`, `babinsa.nrp`, atau kolom `nama_babinsa` dan `nrp_babinsa`). Format JSON dapat berupa array atau objek:

```json
{
  "nama_desa": "Sukasada",
  "tanggal": "05 November 2026",
  "danramil": {
    "name": "I Nyoman Arya Kepakisan",
    "rank": "Kapten Inf",
    "nrp": "3910357550170"
  },
  "babinsa": {
    "name": "Nyoman Join Amitaba",
    "rank": "Serka",
    "nrp": "31030330190583"
  }
}
```
