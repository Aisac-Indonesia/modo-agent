# MCP MODO Agent

Dua server MCP lokal tentang **aplikasi MODO Agent**, supaya Claude atau aplikasi AI lain bisa membantu memakai dan merawatnya. Tanpa dependensi npm, cukup Node 18 ke atas.

| Server | Untuk | Yang bisa dilakukan |
|---|---|---|
| `modo-agent` (`mcp/user.mjs`) | pengguna aplikasi | cara memasang, perintah, AI yang didukung, dan yang dijaga |
| `modo-agent-admin` (`mcp/admin.mjs`) | pengelola aplikasi | semua modul, pengaturan build dan workflow, memeriksa dan mengubah versi |

## Data MODO ada di server situsnya

Server di folder ini tidak membuka proyek, cerita, naskah, atau akun MODO. Semua itu dibaca dan diubah lewat **server MCP situs MODO**, yang punya pintu pengguna dan pintu admin sendiri. Pintu pengguna ada di `https://stoodio.qmodo.co/mcp`, dan itu yang dipakai MODO Agent. Sambungan itu tidak diubah. Pintu admin dijelaskan di dokumentasi situsnya.

Repo ini juga tidak berisi kode aplikasinya (jendela, IPC, instruksi AI): hanya dokumen dan pembuat paket Linux. Karena itu tidak ada tool untuk bagian tersebut.

## Menyambungkan

**Claude Code.** Buka folder ini, lalu jalankan `claude`. Kedua server sudah tertulis di `.mcp.json` dan masing-masing meminta persetujuanmu sekali. Setujui `modo-agent` saja kalau cukup membaca.

**Claude Desktop.** Buka Settings, Developer, Edit Config, lalu tambahkan (sesuaikan alamat foldernya):

```json
{
  "mcpServers": {
    "modo-agent": { "command": "node", "args": ["C:/proyek/modo-agent/mcp/user.mjs"] },
    "modo-agent-admin": { "command": "node", "args": ["C:/proyek/modo-agent/mcp/admin.mjs"] }
  }
}
```

## Modul dan tool

| Modul | Isi | `modo-agent` | Tambahan di `modo-agent-admin` |
|---|---|---|---|
| Aplikasi | Kegunaan, cara memasang, perintah, AI, privasi, pihak ketiga | `get_app`, `get_guide`, `list_commands` | - |
| Paket Linux | Memindahkan aplikasi Windows yang sudah dirilis ke Electron Linux | tidak ada | - |
| Build dan rilis | Versi, pengaturan electron-builder, workflow Linux | tidak ada | `get_release_setup`, `check_project`, `set_version` |
| Semua modul | File di dalamnya | `list_files`, `read_file`, `search_files` | `replace_text`, `write_file`, `delete_file`, `pending_changes` |

Contoh permintaan: "Bagaimana cara memasang di Ubuntu?" atau "Periksa pengaturan rilisnya."

## Batasnya

- Perubahan hanya masuk ke file di komputermu. Tidak ada yang di-commit atau dirilis, dan workflow tidak dijalankan. Lihat dulu lewat `pending_changes`, lalu commit sendiri.
- File yang boleh diubah tertulis di `edit` pada `mcp/modules.mjs`. `.env`, kunci, `.git`, dan `node_modules` tidak pernah dibuka.
- Server ini berjalan di komputermu dengan hak aksesmu sendiri. Pemisahan user dan admin menentukan tool mana yang dilihat AI, bukan pengaman terhadap orang yang sudah memegang folder ini.
- `mcp/` dan `.mcp.json` tidak ikut ke paket: workflow Linux hanya membungkus isi installer Windows.

## Menambah tool

Tulis di `ops` pada `mcp/modules.mjs`. `kit.mjs` sama di semua proyek, jadi tidak perlu diubah.
