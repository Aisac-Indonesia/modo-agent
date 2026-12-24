# MODO Agent

Asisten menulis cerita. Ia membaca dan menulis langsung di proyek MODO-mu, memakai AI yang sudah kamu langgani. Kredit MODO tidak terpakai.

Ada dua bentuk, dengan AI yang sama:

- **Aplikasi desktop** untuk Windows: [stoodio.qmodo.co/download](https://stoodio.qmodo.co/download). Semua proyekmu bisa dibaca dan diubah di dalamnya, juga tanpa internet.
- **Terminal** untuk Windows, Mac, dan Linux: [stoodio.qmodo.co/download/cli](https://stoodio.qmodo.co/download/cli)

Aplikasi desktop hanya terbuka setelah kamu masuk dengan akun MODO.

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
- **Dengan kunci API:** Claude, Gemini, OpenAI, dan puluhan lainnya.
- **Langganan Claude (Pro, Max, Team):** sambungkan MODO dari dalam Claude, lewat MODO › Pengaturan › Sambungkan AI. Anthropic tidak mengizinkan aplikasi lain memakai login Claude.

## Yang dijaga

- MODO Agent tidak bisa mengubah file atau menjalankan program di komputermu. Kalau mau membaca sebuah file, ia bertanya dulu.
- Menghapus isi proyek selalu bertanya dulu.
- Login dan riwayat percakapan disimpan di folder `.modo-agent` di komputermu.
- Aplikasi desktop juga menyimpan salinan proyekmu di folder itu. Salinannya dihapus begitu kamu keluar dari MODO di aplikasinya.
- Tanpa internet, aplikasi desktop tetap terbuka sampai 30 hari sejak terakhir tersambung.
- Putuskan kapan saja lewat MODO › Pengaturan › Sambungkan AI.

## Memasang di Windows

Unduh `MODO-Agent-Setup-0.1.0.exe` dari [Releases](https://github.com/Aisac-Indonesia/modo-agent/releases), lalu buka. Aplikasinya belum punya tanda tangan digital, jadi Windows bisa menampilkan peringatan: klik **More info**, lalu **Run anyway**. SHA-256 berkasnya ada di halaman rilis.

Dibangun di atas [Pi](https://pi.dev) (MIT), lihat `THIRD-PARTY.md`.
