# PulsaSCR Website

Website distributor pulsa dan PPOB terpercaya untuk agen digital Indonesia.

## 📁 Struktur File

```
project/
├── index.html          # Halaman utama
├── harga.html          # Halaman daftar harga
├── transaksi.html      # Halaman riwayat transaksi
├── galeri.html         # Halaman galeri kegiatan
├── ppob.html           # Halaman layanan PPOB
├── serambi.html        # Halaman blog/artikel
├── cek-harga.html      # Halaman cek harga real-time
├── globals.css         # CSS global
├── style.css           # CSS untuk halaman utama
├── harga.css           # CSS untuk halaman harga
├── transaksi.css       # CSS untuk halaman transaksi
├── galeri.css          # CSS untuk halaman galeri
├── ppob.css            # CSS untuk halaman PPOB
├── serambi.css         # CSS untuk halaman serambi
├── cek-harga.css       # CSS untuk halaman cek harga
├── cek-harga.js        # JavaScript untuk fitur cek harga
└── img/                # Folder untuk gambar (dari CDN)
```

## 🚀 Cara Menggunakan di VSCode

### Opsi 1: Langsung Buka di Browser

1. **Copy semua file** dari project ini ke folder lokal Anda
2. **Buka VSCode** dan buka folder project
3. **Klik kanan** pada file `index.html`
4. Pilih **"Open with Live Server"** (jika sudah install extension Live Server)
   
   Atau:
   
5. **Double click** file `index.html` untuk membuka di browser default

### Opsi 2: Menggunakan Live Server Extension (Recommended)

1. **Install Live Server Extension**:
   - Buka VSCode
   - Tekan `Ctrl+Shift+X` (Windows/Linux) atau `Cmd+Shift+X` (Mac)
   - Cari "Live Server"
   - Install extension oleh Ritwick Dey

2. **Jalankan Project**:
   - Buka folder project di VSCode
   - Klik kanan pada `index.html`
   - Pilih "Open with Live Server"
   - Website akan otomatis terbuka di browser di `http://localhost:5500`

3. **Auto Reload**:
   - Setiap perubahan yang Anda save akan otomatis reload di browser

### Opsi 3: Menggunakan Python HTTP Server

Jika Anda punya Python terinstall:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Kemudian buka browser dan akses `http://localhost:8000`

## 📝 Fitur Website

### Halaman yang Tersedia:

1. **Home** (`index.html`)
   - Hero section dengan CTA
   - Fitur unggulan
   - Form pendaftaran agen
   - Testimoni pelanggan

2. **Harga** (`harga.html`)
   - Daftar harga produk
   - Filter berdasarkan kategori
   - Harga real-time

3. **Transaksi** (`transaksi.html`)
   - Riwayat transaksi
   - Filter status transaksi
   - Detail transaksi lengkap

4. **Galeri** (`galeri.html`)
   - Dokumentasi kegiatan
   - Grid layout responsif
   - Hover effects

5. **PPOB** (`ppob.html`)
   - Layanan pembayaran online
   - Token listrik, air, internet, dll
   - Icon SVG untuk setiap layanan

6. **Serambi SCR** (`serambi.html`)
   - Blog dan artikel
   - Tips bisnis
   - Berita terbaru

7. **Cek Harga** (`cek-harga.html`)
   - Search produk real-time
   - Filter kategori
   - Detail harga modal dan jual
   - Kalkulasi keuntungan

## 🎨 Customisasi

### Mengubah Warna

Edit file `globals.css` atau CSS spesifik halaman:

```css
/* Warna utama */
#0067fd  /* Biru primary */
#00daa1  /* Hijau accent */
#0c162a  /* Dark text */
#61758d  /* Gray text */
```

### Mengubah Font

Font menggunakan Google Fonts "Plus Jakarta Sans". Untuk mengubah:

1. Buka `globals.css`
2. Ganti URL import font
3. Update `font-family` di seluruh CSS

### Menambah Halaman Baru

1. Copy struktur dari halaman yang ada
2. Sesuaikan konten
3. Buat file CSS baru jika diperlukan
4. Update navigasi di semua halaman

## 🔧 Troubleshooting

### Gambar Tidak Muncul
- Pastikan koneksi internet aktif (gambar dari CDN)
- Cek console browser untuk error

### CSS Tidak Terapply
- Clear browser cache (Ctrl+Shift+R)
- Pastikan path CSS benar di HTML

### JavaScript Tidak Jalan
- Buka Developer Tools (F12)
- Cek tab Console untuk error
- Pastikan file .js sudah di-link dengan benar

## 📱 Responsive Design

Website sudah responsive untuk:
- Desktop (1920px+)
- Laptop (1366px - 1920px)
- Tablet (768px - 1366px)
- Mobile (< 768px)

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📞 Support

Untuk pertanyaan atau bantuan:
- WhatsApp: 0812-3388-0011
- Email: support@pulsascr.com
- Alamat: Jl. Plengkung Indah No. 131 Tegaldlimo- Banyuwangi

## 📄 License

© 2024 PulsaSCR. Seluruh hak cipta dilindungi.
