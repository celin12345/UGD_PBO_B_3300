class PenyimpananData {
    simpan(namaFile, isi) {
        throw new Error("Method simpan() wajib diimplementasikan!");
    }
}

class SimpanLokal extends PenyimpananData {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    simpan(namaFile, isi) {
        console.log("[LOKAL] " + this.nama + " menyimpan " + namaFile + " -> " + isi);
    }
}

class SimpanCloud extends PenyimpananData {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    simpan(namaFile, isi) {
        console.log("[CLOUD] " + this.nama + " menyimpan " + namaFile + " -> " + isi);
    }
}

class FlashdiskRusak extends PenyimpananData {
    constructor(nama) {
        super();
        this.nama = nama;
    }
}

class LayananLaporan {
    constructor(penyimpanan) {
        LayananLaporan.validasi(penyimpanan);
        this.penyimpanan = penyimpanan;
    }

    static validasi(penyimpanan) {
        if (!(penyimpanan instanceof PenyimpananData)) {
            throw new Error("Penyimpanan harus turunan PenyimpananData!");
        }
    }

    gantiPenyimpanan(penyimpananBaru) {
        LayananLaporan.validasi(penyimpananBaru);
        this.penyimpanan = penyimpananBaru;
        console.log("[INFO] Penyimpanan diganti ke " + penyimpananBaru.nama + ".");
    }

    buatLaporan(npm, nilai) {
        console.log("[LAPORAN] Nilai " + npm + " = " + nilai);
        this.penyimpanan.simpan("nilai_" + npm + ".txt", "nilai " + nilai);
    }
}

console.log("=== GRADE REPORT STORAGE SERVICE ===");

let layanan;

try {
    layanan = new LayananLaporan(new SimpanLokal("Lokal_3300"));
    layanan.buatLaporan("230711001", 85);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    layanan.gantiPenyimpanan(new SimpanCloud("Cloud_3300"));
    layanan.buatLaporan("230711002", 92);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    layanan.gantiPenyimpanan(new FlashdiskRusak("Flashdisk_3300"));
    layanan.buatLaporan("230711003", 78);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    const layananBiasa = new LayananLaporan({ simpan() {} });
    layananBiasa.buatLaporan("230711004", 80);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}