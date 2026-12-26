# MODO Agent

Asisten menulis cerita. Ia membaca dan menulis langsung di proyek MODO-mu, memakai AI yang sudah kamu langgani. Kredit MODO tidak terpakai.

Ada dua bentuk, dengan AI yang sama:

- **Aplikasi desktop** untuk Windows dan Linux: [stoodio.qmodo.co/download](https://stoodio.qmodo.co/download). Isinya MODO yang sama dengan di browser, dengan AI di sampingnya dan salinan proyek untuk dipakai tanpa internet.
- **Terminal** untuk Windows, Mac, dan Linux: [stoodio.qmodo.co/download/cli](https://stoodio.qmodo.co/download/cli)

Aplikasi desktop hanya bisa dipakai setelah kamu masuk dengan akun MODO. Belum punya? [Minta akses lewat WhatsApp](https://stoodio.qmodo.co/auth?tab=register).

## Mulai di terminal

Butuh Node.js 22.19 ke atas.

1. Pasang dengan `npm install -g https://stoodio.qmodo.co/download/modo-agent.tgz`, lalu jalankan `modo`.
2. Ketik `/login`, lalu pilih AI-mu.
3. Ketik `/masuk`, lalu tekan **Izinkan** di halaman MODO yang terbuka.

Setelah itu tulis saja permintaanmu, atau mulai dari salah satu perintah ini:

| Perintah | Gunanya |
|---|---|
| `/lanjut` | Lanjutkan proyek yang ada |
| `/cerita-baru` | Mulai cerita baru dari satu ide |
| `/episode-baru` | Buat episode berikutnya dari sebuah seri |
| `/naskah` | Tulis naskah adegan yang belum ada naskahnya |
| `/shot` | Buat daftar shot dari naskah |
| `/kritik` | Minta kritik jujur dan perbaikannya |
| `/video` | Ubah satu episode Relief jadi prompt video HappyWAN |

## AI yang bisa dipakai

- **Dengan akun langganan:** ChatGPT, GitHub Copilot, Google AI Ultra, Kimi, Grok, Meta.
- **Di aplikasi desktop juga:** Claude (Pro, Max, Team), Google Gemini lewat Antigravity, Cursor, Kiro, Qwen Code, OpenCode, dan agen lain. Beberapa akun bisa tersimpan sekaligus; kamu yang memilih akun dan model yang menjawab.
- **Dengan kunci API:** Claude, Gemini, OpenAI, dan puluhan lainnya.
- **Untuk gambar dan video, di aplikasi desktop:** Model Studio Token Plan (kunci `sk-sp-…`) dan Qoder (token `pt-…`). Hasilnya bisa disimpan ke karakter, adegan, atau tempat lain di proyekmu.
- **Langganan Claude:** aplikasi desktop menjalankan Claude Code dari Anthropic di balik layar. Kamu masuk di halaman Anthropic sendiri, dan MODO tidak memegang login itu. Di terminal, sambungkan MODO ke Claude Code. Bisa juga lewat claude.ai, dari MODO › Pengaturan › Sambungkan AI.

## Yang dijaga

- MODO Agent tidak bisa mengubah file atau menjalankan program di komputermu. Kalau mau membaca sebuah file, ia bertanya dulu.
- Menghapus isi proyek selalu bertanya dulu.
- Login dan riwayat percakapan disimpan di folder `.modo-agent` di komputermu.
- Kunci Model Studio dan token Qoder disimpan terkunci di komputermu, dan tidak dikirim ke MODO.
- Aplikasi desktop juga menyimpan salinan proyekmu di folder itu. Salinannya dihapus begitu kamu keluar dari MODO lewat panel AI.
- Tanpa internet, salinan proyek tetap bisa dibuka sampai 30 hari sejak terakhir tersambung.
- Putuskan kapan saja lewat MODO › Pengaturan › Sambungkan AI.

## Memasang

Unduh berkasnya dari [Releases](https://github.com/Aisac-Indonesia/modo-agent/releases/latest), lalu buka.

- **Windows 10 dan 11:** `MODO-Agent-Setup-….exe`. Aplikasinya belum punya tanda tangan digital, jadi Windows bisa menampilkan peringatan: klik **More info**, lalu **Run anyway**.
- **Ubuntu, Debian, dan turunannya:** berkas `.deb`, lalu tekan **Install**.
- **Linux lain:** berkas `.AppImage`. Izinkan berkasnya dijalankan, lalu buka.

**Versi baru:** mulai 0.3.0 di Windows, tombol **Perbarui** muncul sendiri di bagian atas jendela. Di Linux, atau dari versi yang lebih lama, unduh lagi dan pasang di atas yang lama. Proyek, percakapan, dan login tetap ada.

SHA-256 tiap berkas ada di halaman rilisnya. Paket Linux dibuat dari pemasang Windows yang sama, lihat [`linux/repack.mjs`](linux/repack.mjs).

Dibangun di atas [Pi](https://pi.dev) (MIT), lihat `THIRD-PARTY.md`.

## MCP (Claude dan aplikasi AI lain)

Folder `mcp/` berisi dua server MCP lokal tentang aplikasi ini: `modo-agent` untuk pengguna dan `modo-agent-admin` untuk pengelola. Cara menyambungkannya ada di [`mcp/README.md`](mcp/README.md). Proyek dan cerita MODO sendiri dibuka lewat server MCP situs MODO, bukan lewat sini.
