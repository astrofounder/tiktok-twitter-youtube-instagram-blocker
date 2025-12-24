# Website Blocker Extension

Extension Chrome untuk memblokir akses ke YouTube, TikTok, dan X/Twitter. Extension ini kompatibel dengan Chromium 119 dan versi lebih tinggi.

## Fitur

- Mem blokir akses ke YouTube, TikTok, dan X/Twitter
- Interface yang sederhana dan mudah digunakan
- Dapat mengaktifkan/menonaktifkan pemblokiran untuk setiap website
- Pemblokiran terjadi sebelum halaman dimuat

## Cara Instalasi

1. Download atau clone repository ini
2. Buka Chrome/Chromium
3. Buka halaman Extensions dengan mengetik `chrome://extensions` di address bar
4. Aktifkan "Developer mode" dengan mengklik toggle di pojok kanan atas
5. Klik tombol "Load unpacked"
6. Pilih folder tempat extension ini disimpan
7. Extension akan muncul di daftar extensions dan icon akan muncul di toolbar

## Cara Penggunaan

1. Klik icon extension di toolbar Chrome
2. Akan muncul popup dengan daftar website yang dapat diblokir
3. Gunakan toggle switch untuk mengaktifkan atau menonaktifkan pemblokiran untuk setiap website:
   - YouTube: untuk memblokir youtube.com
   - TikTok: untuk memblokir tiktok.com
   - X/Twitter: untuk memblokir twitter.com dan x.com
4. Status akan menunjukkan website mana yang sedang diblokir
5. Perubahan akan disimpan otomatis dan berlaku segera

## Struktur File

```
├── manifest.json       # Konfigurasi extension
├── background.js       # Script untuk mengelola pemblokiran
├── popup.html          # Interface popup
├── popup.js            # Script untuk popup
├── rules.json          # Aturan pemblokiran statis
├── icons/              # Icon extension
│   ├── 16.png
│   ├── 48.png
│   └── 128.png
└── README.md           # Dokumentasi
```

## Kompatibilitas

- Chrome/Chromium 119 dan versi lebih tinggi
- Menggunakan Manifest V3
- Menggunakan Declarative Net Request API untuk pemblokiran yang efisien

## Cara Kerja

Extension ini menggunakan Declarative Net Request API yang tersedia di Manifest V3 untuk memblokir akses ke website sebelum halaman dimuat. Ketika pengguna mencoba mengakses website yang diblokir, request akan dihentikan sebelum mencapai server target.

## Troubleshooting

Jika extension tidak berfungsi:
1. Pastikan menggunakan Chrome/Chromium versi 119 atau lebih tinggi
2. Pastikan extension telah di-load dengan benar di chrome://extensions
3. Coba reload extension dengan mengklik tombol reload di halaman extensions
4. Periksa console untuk error message

## Lisensi

MIT License