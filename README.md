<div align="center">

# 🍀 LUCKY BASE 🍀

[![Node.js](https://img.shields.io/badge/Node.js-20.x-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Wileys](https://img.shields.io/badge/Library-Wileys-blue?style=for-the-badge)](https://github.com/LuckyArch/wileys)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![Template](https://img.shields.io/badge/Type-Base%20Template-orange?style=for-the-badge)](https://github.com/LuckyArch)

**Template Dasar Bot WhatsApp buat Kamu yang Mau Belajar Ngoding!** 🚀  
*Ini bukan bot jadi ya, tapi pondasi biar kamu bisa bikin bot impianmu sendiri.*

[Kenapa Base Ini?](#-kenapa-pake-base-ini) • [Cara Mulai](#-cara-mulai) • [Nambah Fitur](#-cara-nambah-fitur) • [Struktur](#-peta-file)

</div>

---

## 👋 Halo, Calon Developer!

Kenalin, ini **LuckyBase**. Aku bikin project ini sebagai **Template / Starter Pack** buat kamu yang pengen belajar bikin bot WhatsApp dari nol, tapi males ribet nyiapin koneksi dan printilan lainnya.

**Inget ya, ini BASE.** Artinya, fiturnya masih dasar banget. Tujuannya emang biar **KAMU** yang ngelanjutin dan ngembangin sesuai imajinasi kamu. Anggap aja ini kanvas kosong yang udah ada bingkainya, tinggal kamu lukis deh! 🎨

## 💡 Kenapa Pake Base Ini?

- **Pondasi Kuat**: Udah pake library `Wileys` yang stabil dan `SQLite` buat database.
- **Siap Kembangin**: Struktur kodingannya rapi, jadi kamu gak bakal pusing mau nambah fitur di mana.
- **Ringan Banget**: Gak banyak sampah, cuma fitur inti yang bener-bener dibutuhin buat jalan.
- **Ramah Pemula**: Penjelasannya pake bahasa manusia, bukan bahasa alien.

## ✨ Apa Aja Isinya?

Di dalam base ini, aku udah siapin beberapa contoh fitur biar kamu ada gambaran:

- 🧩 **Plugin System**: Contoh cara bikin command yang rapi (cek folder `plugin`).
- 🛡️ **Group Management**: Contoh fitur admin (Kick, Hidetag, dll).
- 📥 **Downloader**: Contoh cara ambil data dari API luar (TikTok, dll).
- 📊 **Info Server**: Contoh cara nampilin status bot (Ping, Owner).

*Sisanya? Terserah kreativitas kamu! Mau dibikin bot game, bot store, atau bot curhat, bebas!*

## 🚀 Cara Mulai

Yuk, kita siapin "meja kerja" kamu. Ikutin langkah simpel ini:

### 1. Siapin Alat Tempur
Pastikan di laptop/PC kamu udah ada:
- **Node.js** (Wajib banget, versi 18+ ya).
- **Git** (Buat ambil file ini).
- **FFmpeg** (Kalo mau mainan media/stiker).

### 2. Ambil Template-nya
Buka terminal, terus ketik:

```bash
git clone https://github.com/LuckyArch/LuckyBase.git
cd LuckyBase
```

### 3. Install Bahannya
Biar mesinnya jalan, install dulu dependensinya:

```bash
npm install
```

### 4. Nyalain Mesinnya!
Sekarang saatnya liat hasil karya kamu:

```bash
npm start
```

Scan QR Code-nya pake WhatsApp kamu (atau pake Pairing Code di menu **Perangkat Tertaut**). Dan... *voila*! Bot kamu udah idup. Sekarang giliran kamu buat ngisi fiturnya!

## 🛠️ Cara Nambah Fitur

Nah, ini bagian paling seru! Ada 3 cara buat nambah fitur di LuckyBase. Pilih yang paling nyaman buat kamu.

### 1. Pake Plugin (Paling Recommended! ⭐)
Ini cara paling rapi. Satu fitur = satu file.
1.  Buka folder `plugin/`.
2.  Bikin file baru, misal `sapa.mjs` (wajib pake `.mjs` ya).
3.  Copy paste kode ini:

```javascript
let handler = async (m, { conn }) => {
    m.reply('Halo juga kak! 👋')
}

handler.help = ['sapa'] // Nama command di menu
handler.tags = ['info'] // Kategori di menu
handler.command = /^(sapa|halo)$/i // Command-nya (bisa regex)

export default handler
```
4.  Simpan, dan coba ketik `.sapa` di bot kamu. Langsung jalan!

### 2. Pake Lucky System (Alternatif Keren)
Ini mirip plugin tapi pake format `.js` biasa.
1.  Buka folder `lucky/`.
2.  Bikin file baru, misal `tes.js`.
3.  Isinya gini:

```javascript
module.exports = {
    name: "tes", // Nama command
    cmd: ["tes", "coba"], // Command yang bisa dipake
    tags: 'info', // Kategori
    run: async(m, { conn }) => {
        m.reply('Ini fitur dari Lucky System! 🍀')
    }
}
```

### 3. Pake Case (Cara Klasik / Old School)
Buat kamu yang suka ngoding di satu file panjang.
1.  Buka file `case.js`.
2.  Cari bagian `switch (command) {`.
3.  Tambahin case baru di dalemnya:

```javascript
case 'ping': {
    m.reply('Pong! 🏓')
    break
}
```
*Saran aku: Jangan kebanyakan pake cara ini ya, nanti file `case.js`-nya kepanjangan dan susah diurus.*

## ⚙️ Mulai Ngoding

Semua pengaturan dasar ada di `config.js`.
Kalo mau nambah fitur, langsung aja ke folder `plugin/`. Coba copy salah satu file di sana, terus ubah-ubah dikit. Eksperimen aja, jangan takut error! Error itu temen belajar. 😉

## 📂 Peta File

- `index.js` ➡️ Mesin utama. Jangan diubah kalo belum paham banget ya.
- `config.js` ➡️ Settingan nama bot, nomor owner, dll.
- `plugin/` ➡️ **Tempat main kamu!** Semua fitur baru taro di sini.
- `lib/` ➡️ Kumpulan alat bantu (fungsi-fungsi ribet aku umpetin di sini).

## 🤝 Yuk Kontribusi!

Kalo kamu nemu cara biar base ini makin enak dipake buat belajar, kasih tau aku ya! Pull Request sangat diterima. Kita bikin base ini jadi tempat belajar paling asik buat semua orang.

---

<div align="center">

**Selamat Belajar & Berkarya!** 💻  
*Dibuat dengan ❤️ oleh LuckyArch buat Komunitas.*

</div>
