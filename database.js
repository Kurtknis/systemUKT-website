// Database Manager untuk Sistem UKT Taekwondo
// Taekwondo Bulungan - Real-time Sync System

class UKTDatabase {
  constructor() {
    this.storageKey = 'ukt_participants_v2';
    this.syncKey = 'ukt_last_sync';
    this.version = '2.0.0';
    this.listeners = [];
    this.syncInterval = null;
    this.isOnline = navigator.onLine;
    
    this.init();
  }

  init() {
    // Setup online/offline listeners
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.syncData();
    });
    
    window.addEventListener('offline', () => {
      this.isOnline = false;
    });

    // Auto-sync setiap 5 detik
    this.syncInterval = setInterval(() => {
      this.syncData();
    }, 5000);

    // Storage change listener untuk multi-tab sync
    window.addEventListener('storage', (e) => {
      if (e.key === this.storageKey) {
        this.notifyListeners();
      }
    });
  }

  // Simpan data dengan timestamp dan version
  saveData(data) {
    const dataWithMeta = {
      participants: data,
      timestamp: Date.now(),
      version: this.version,
      checksum: this.generateChecksum(data)
    };
    
    localStorage.setItem(this.storageKey, JSON.stringify(dataWithMeta));
    localStorage.setItem(this.syncKey, Date.now().toString());
    
    this.notifyListeners();
    return true;
  }

  // Load data dengan validasi
  loadData() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (!stored) {
        return this.getDefaultData();
      }

      const parsed = JSON.parse(stored);
      
      // Validasi version dan checksum
      if (parsed.version !== this.version) {
        console.warn('Version mismatch, migrating data...');
        return this.migrateData(parsed.participants);
      }

      if (!this.validateChecksum(parsed.participants, parsed.checksum)) {
        console.warn('Data corruption detected, using backup...');
        return this.getDefaultData();
      }

      return parsed.participants;
    } catch (error) {
      console.error('Error loading data:', error);
      return this.getDefaultData();
    }
  }

  // Generate checksum untuk validasi data
  generateChecksum(data) {
    const str = JSON.stringify(data);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return hash.toString();
  }

  // Validasi checksum
  validateChecksum(data, checksum) {
    return this.generateChecksum(data) === checksum;
  }

  // Data default peserta
  getDefaultData() {
    return [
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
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
        catatanPenguji: '',
        lastModified: Date.now()
      }
    ];
  }

  // Migrasi data dari versi lama
  migrateData(oldData) {
    const migrated = oldData.map(p => ({
      ...p,
      lastModified: Date.now()
    }));
    
    this.saveData(migrated);
    return migrated;
  }

  // Update peserta dengan timestamp
  updateParticipant(index, updates) {
    const data = this.loadData();
    if (data[index]) {
      data[index] = {
        ...data[index],
        ...updates,
        lastModified: Date.now()
      };
      this.saveData(data);
      return true;
    }
    return false;
  }

  // Sync data antar tab
  syncData() {
    if (!this.isOnline) return;
    
    const lastSync = localStorage.getItem(this.syncKey);
    const now = Date.now();
    
    if (lastSync && (now - parseInt(lastSync)) < 1000) {
      return; // Skip jika sudah sync dalam 1 detik terakhir
    }
    
    // Trigger storage event untuk tab lain
    localStorage.setItem(this.syncKey, now.toString());
  }

  // Register listener untuk perubahan data
  addListener(callback) {
    this.listeners.push(callback);
  }

  // Remove listener
  removeListener(callback) {
    this.listeners = this.listeners.filter(l => l !== callback);
  }

  // Notify semua listeners
  notifyListeners() {
    this.listeners.forEach(callback => {
      try {
        callback(this.loadData());
      } catch (error) {
        console.error('Error in listener:', error);
      }
    });
  }

  // Export data dengan metadata
  exportData() {
    const data = this.loadData();
    const metadata = {
      exportDate: new Date().toISOString(),
      version: this.version,
      totalParticipants: data.length,
      systemInfo: {
        userAgent: navigator.userAgent,
        timestamp: Date.now()
      }
    };
    
    return {
      participants: data,
      metadata: metadata
    };
  }

  // Import data dengan validasi
  importData(importedData) {
    try {
      if (importedData.participants && Array.isArray(importedData.participants)) {
        // Validasi struktur data
        const isValid = importedData.participants.every(p => 
          p.no && p.nama && p.unit && p.kelompok && p.sabuk
        );
        
        if (isValid) {
          this.saveData(importedData.participants);
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Import error:', error);
      return false;
    }
  }

  // Cleanup
  destroy() {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
    }
    this.listeners = [];
  }
}

// Global instance
window.uktDatabase = new UKTDatabase();

// Helper functions untuk backward compatibility
function getParticipantsData() {
  return window.uktDatabase.loadData();
}

function saveParticipantsToStorage(participants) {
  return window.uktDatabase.saveData(participants);
}

function loadParticipantsFromStorage() {
  return window.uktDatabase.loadData();
}

function calculateFinalScore(gibon, poomsae, fisik) {
  if (gibon === null || poomsae === null || fisik === null) return null;
  return ((parseFloat(gibon) + parseFloat(poomsae) + parseFloat(fisik)) / 3).toFixed(2);
}

function getPassStatus(finalScore) {
  if (finalScore === null) return 'Belum Dinilai';
  return parseFloat(finalScore) >= 60 ? 'Lulus' : 'Tidak Lulus';
}

function getAttendanceStatus(hadir) {
  if (hadir === true) return 'Hadir';
  if (hadir === false) return 'Tidak Hadir';
  return 'Netral';
}
