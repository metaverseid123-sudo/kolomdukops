# lapdusingops

Saat ZIP diunggah, periode laporan otomatis mengikuti tanggal pada metadata JSON, baris TXT, atau nama file foto (berurutan).

Unggah folder ZIP memulai draf laporan baru setelah ZIP pertama berhasil dibaca. Unggah ZIP ke slot foto hanya mengganti slot tersebut.

Nama, pangkat, NRP, dan tanda tangan Babinsa pada kedua lampiran mengikuti desa di metadata JSON ZIP atau keterangan desa/kelurahan pada TXT. Saat draf lama dipulihkan, desa ikut disimpulkan dari TXT jika konsisten. Bagian pangkat/NRP pada tanda tangan ikut diperbarui otomatis.

Setiap ZIP slot 1–9 dapat memuat foto, metadata JSON, stempel, dan tanda tangan dalam satu arsip:

- Foto: nama `1.jpg`–`9.jpg`, `foto1.jpg`–`foto9.jpg`, atau tanggal pada nama file.
- Stempel: `stempel.png`, `stamp.png`, atau file di folder `stempel/`.
- Tanda tangan Danramil: gunakan nama NRP, misalnya `3910357550170.png` atau `ttd-danramil-3910357550170.png`.
- Tanda tangan Babinsa: gunakan NRP Babinsa, misalnya `31030330190583.png` atau `ttd-babinsa-31030330190583.png`.
- Identitas bisa ditulis dalam JSON. Format JSON dapat berupa array atau objek:

```json
{
  "nama_desa": "Sukasada",
  "tanggal": "05 November 2026",
  "danramil": {
    "name": "I Nyoman Arya Kepakisan",
    "rank": "Kapten Inf",
    "nrp": "3910357550170",
    "signature": "ttd-danramil-3910357550170.png",
    "stamp": "stempel.png"
  },
  "babinsa": {
    "name": "Nyoman Join Amitaba",
    "rank": "Serka",
    "nrp": "31030330190583",
    "signature": "ttd-babinsa-31030330190583.png"
  }
}
```
