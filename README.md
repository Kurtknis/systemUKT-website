# Sistem UKT Taekwondo - Raihan Pamulang

Sistem penilaian Ujian Kenaikan Tingkat Taekwondo untuk Kelompok K-1 (Kuning Polos) dengan aplikasi terpisah untuk absensi dan penilaian penguji.

## 📁 Struktur File

- **Main.html** - Halaman utama yang menghubungkan kedua aplikasi
- **absensi.html** - Aplikasi untuk mengelola kehadiran peserta
- **penguji.html** - Aplikasi untuk penilaian penguji
- **participants.js** - File data peserta yang akan diuji

# Sistem UKT Taekwondo - Taekwondo Bulungan

Sistem penilaian Ujian Kenaikan Tingkat Taekwondo untuk Kelompok K-1 (Kuning Polos) dengan aplikasi terpisah untuk absensi dan penilaian penguji.

## 📁 Struktur File

- **Main.html** - Halaman utama yang menghubungkan kedua aplikasi
- **absensi.html** - Aplikasi untuk mengelola kehadiran peserta
- **penguji.html** - Aplikasi untuk penilaian penguji
- **database.js** - Database manager dengan real-time sync
- **participants.js** - File data peserta (legacy, digantikan database.js)

## 🚀 Cara Menggunakan

### 1. Buka Main.html
- Buka file `Main.html` di browser
- Halaman utama akan menampilkan statistik peserta dan dua aplikasi
- **Tidak ada login** - langsung klik aplikasi yang ingin digunakan

### 2. Sistem Absensi (absensi.html)
- Klik "Buka Aplikasi Absensi" di halaman utama
- Fitur yang tersedia:
  - ✅ Pencatatan kehadiran peserta (Hadir/Tidak Hadir/Netral)
  - 🔄 **Double-click tombol NETRAL** untuk reset status
  - 📝 Catatan khusus untuk absensi
  - 📊 Statistik kehadiran real-time
  - 🔍 Pencarian nama atau nomor ujian
  - 🏷️ Filter berdasarkan kelompok (K-1 Kuning Polos, K-2 Kuning Strip Kuning, dll)
  - 📥 Export data absensi ke Excel
  - 🏠 Tombol kembali ke halaman utama

### 3. Sistem Penilaian Penguji (penguji.html)
- Klik "Buka Aplikasi Penguji" di halaman utama
- Fitur yang tersedia:
  - 🎯 **Spinner interaktif** untuk penilaian (0-100)
  - 🥋 Penilaian Gibon dengan spinner visual
  - 🎯 Penilaian Poomsae dengan spinner visual
  - 💪 Penilaian Fisik dengan spinner visual
  - 📊 Kalkulasi nilai akhir otomatis
  - ✅ **Tombol Lulus/Tidak Lulus** untuk penilaian cepat
  - 🔒 **Pesan khusus** untuk peserta tidak hadir
  - 📝 Catatan evaluasi penguji
  - 🔍 Pencarian nama atau nomor ujian
  - 🏷️ Filter berdasarkan kelompok (K-1 Kuning Polos, K-2 Kuning Strip Kuning, dll)
  - 📥 Export hasil penilaian ke Excel
  - 🏠 Tombol kembali ke halaman utama

## 📊 Data Peserta

File `participants.js` berisi data 12 peserta:
- Muhammad Kaisyar Arsy (073) - CITOS
- Zainab Ali Heyder (074) - PEJATEN
- Alfaza Narenda Syafi Hakim (075) - GREEN MONTESSORI
- ILHAM HARTADI (076) - T-Fly Suralaya
- Andi Muhammad Fahri Akbar (077) - GREEN MONTESSORI
- MOESHEAN BARRACK ENDARTA (078) - T-Fly Suralaya
- Farhana Malika Budiana (079) - GREEN MONTESSORI
- NUANSA HANAN ANDARU (080) - T-Fly Suralaya
- Meidina Alyssa. Q (081) - Bulungan Bintaro
- Dita Maheswari Prabowo (082) - CITOS
- Fatima Shereen Shahab (083) - GREEN MONTESSORI
- Shazana Umar Basalamah (084) - GREEN MONTESSORI

## 💾 Database & Real-time Sync

### Database Manager (database.js)
- **Versioned storage** dengan checksum validation
- **Real-time sync** antar tab dan aplikasi
- **Auto-migration** untuk update versi
- **Data integrity** dengan backup system
- **Multi-tab synchronization** tanpa konflik
- **Offline support** dengan sync saat online

### Fitur Sync
- **Real-time updates** setiap 5 detik
- **Storage events** untuk perubahan instant
- **Conflict resolution** otomatis
- **Data validation** dengan checksum
- **Backup & restore** functionality
- **Export/Import** dengan metadata

## 📈 Fitur Statistik

### Halaman Utama
- Total peserta
- Jumlah yang hadir
- Jumlah yang lulus
- Rata-rata nilai
- **Real-time updates** dari semua aplikasi

### Aplikasi Absensi
- Total peserta
- Jumlah hadir
- Jumlah tidak hadir
- **Jumlah netral** (status reset)
- Persentase kehadiran

### Aplikasi Penguji
- Total peserta
- Jumlah hadir
- Jumlah lulus
- Rata-rata nilai

## 🎯 Sistem Penilaian

### Kriteria Penilaian
- **Gibon**: Teknik dasar (0-100)
- **Poomsae**: Form dan gerakan (0-100)
- **Fisik**: Kondisi fisik dan stamina (0-100)

### Kalkulasi Nilai
- Nilai Akhir = (Gibon + Poomsae + Fisik) ÷ 3
- Status Lulus: Nilai Akhir ≥ 60
- Status Tidak Lulus: Nilai Akhir < 60

## 📥 Export Data

### Format Export
- File CSV yang dapat dibuka di Excel
- Nama file otomatis dengan tanggal
- Data lengkap termasuk semua informasi peserta

### Data yang Diekspor
- Informasi peserta (No. Ujian, Nama, Unit, Kelompok, Sabuk)
- Status kehadiran
- Nilai per aspek (Gibon, Poomsae, Fisik)
- Nilai akhir dan status kelulusan
- Catatan absensi dan penguji

## 🔧 Teknologi

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- JavaScript (ES6+)
- LocalStorage untuk penyimpanan data
- Responsive design untuk mobile dan desktop

## 📱 Responsive Design

Sistem mendukung penggunaan di:
- Desktop/Laptop
- Tablet
- Smartphone

## 🎨 UI/UX Features

- **Dark theme** dengan gradient background
- **Smooth animations** dan transitions
- **Real-time updates** tanpa perlu refresh
- **Intuitive navigation** tanpa login
- **Modern card-based layout**
- **Color-coded status indicators**
- **🎯 Spinner interaktif** untuk penilaian yang lebih intuitif
- **Visual score displays** dengan angka besar dan jelas
- **✅ Tombol Lulus/Tidak Lulus** untuk penilaian cepat
- **🔒 Pesan khusus** untuk peserta tidak hadir
- **Responsive design** untuk semua perangkat
- **Filter dan pencarian** yang mudah digunakan

## 🔄 Sinkronisasi Data

- Data tersinkronisasi antar aplikasi secara real-time
- Perubahan di satu aplikasi langsung terlihat di aplikasi lain
- Statistik otomatis terupdate

## 📋 Workflow Penggunaan

1. **Persiapan**: Buka Main.html untuk overview
2. **Absensi**: Gunakan aplikasi absensi untuk pencatatan kehadiran
   - Gunakan filter kelompok untuk memudahkan pencarian
   - **Double-click tombol NETRAL** untuk reset status
   - Pencarian nama atau nomor ujian
3. **Penilaian**: Gunakan aplikasi penguji untuk evaluasi peserta
   - **Klik spinner** untuk input nilai dengan modal
   - **Gunakan tombol Lulus/Tidak Lulus** untuk penilaian cepat
   - **Peserta tidak hadir** akan ditampilkan dengan pesan khusus
   - Filter berdasarkan kelompok untuk fokus evaluasi
4. **Monitoring**: Pantau statistik di halaman utama (real-time)
5. **Export**: Download data untuk arsip atau laporan
6. **Navigasi**: Gunakan tombol "Kembali ke Home" untuk berpindah aplikasi
7. **Multi-user**: Buka aplikasi di tab berbeda untuk akses bersamaan

---

**© 2024 Sistem UKT Taekwondo - Taekwondo Bulungan**
