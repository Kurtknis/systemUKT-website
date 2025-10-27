// Data Peserta UKT Taekwondo - Taekwondo Bulungan
// Kelompok K-1 (Kuning Polos)

const participantsData = [
  { 
    no: '073', 
    nama: 'Muhammad Kaisyar Arsy', 
    unit: 'CITOS', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '074', 
    nama: 'Zainab Ali Heyder', 
    unit: 'PEJATEN', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '075', 
    nama: 'Alfaza Narenda Syafi Hakim', 
    unit: 'GREEN MONTESSORI', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '076', 
    nama: 'ILHAM HARTADI', 
    unit: 'T-Fly Suralaya', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '077', 
    nama: 'Andi Muhammad Fahri Akbar', 
    unit: 'GREEN MONTESSORI', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '078', 
    nama: 'MOESHEAN BARRACK ENDARTA', 
    unit: 'T-Fly Suralaya', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '079', 
    nama: 'Farhana Malika Budiana', 
    unit: 'GREEN MONTESSORI', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '080', 
    nama: 'NUANSA HANAN ANDARU', 
    unit: 'T-Fly Suralaya', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '081', 
    nama: 'Meidina Alyssa. Q', 
    unit: 'Bulungan Bintaro', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '082', 
    nama: 'Dita Maheswari Prabowo', 
    unit: 'CITOS', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '083', 
    nama: 'Fatima Shereen Shahab', 
    unit: 'GREEN MONTESSORI', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  },
  { 
    no: '084', 
    nama: 'Shazana Umar Basalamah', 
    unit: 'GREEN MONTESSORI', 
    kelompok: 'K-1', 
    sabuk: 'Kuning Polos', 
    hadir: null, 
    gibon: null, 
    poomsae: null, 
    fisik: null, 
    catatanAbsensi: '', 
    catatanPenguji: '' 
  }
];

// Fungsi untuk mendapatkan data peserta
function getParticipantsData() {
  return participantsData;
}

// Fungsi untuk menyimpan data peserta ke localStorage
function saveParticipantsToStorage(participants) {
  localStorage.setItem('ukt_participants', JSON.stringify(participants));
}

// Fungsi untuk memuat data peserta dari localStorage
function loadParticipantsFromStorage() {
  const savedData = localStorage.getItem('ukt_participants');
  if (savedData) {
    return JSON.parse(savedData);
  } else {
    // Jika belum ada data tersimpan, gunakan data default
    saveParticipantsToStorage(participantsData);
    return participantsData;
  }
}

// Fungsi untuk menghitung nilai akhir
function calculateFinalScore(gibon, poomsae, fisik) {
  if (gibon === null || poomsae === null || fisik === null) return null;
  return ((parseFloat(gibon) + parseFloat(poomsae) + parseFloat(fisik)) / 3).toFixed(2);
}

// Fungsi untuk menentukan status kelulusan
function getPassStatus(finalScore) {
  if (finalScore === null) return 'Belum Dinilai';
  return parseFloat(finalScore) >= 60 ? 'Lulus' : 'Tidak Lulus';
}

// Fungsi untuk mendapatkan status kehadiran
function getAttendanceStatus(hadir) {
  if (hadir === true) return 'Hadir';
  if (hadir === false) return 'Tidak Hadir';
  return 'Belum Absen';
}
