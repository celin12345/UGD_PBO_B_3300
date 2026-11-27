const navigasi = {
    tampilkanRute(data) {
        console.log(this.nama + " menampilkan rute ke " + data + ".");
    }
};

const autopilot = {
    aktifkanAutopilot(data) {
        console.log(this.nama + " mengaktifkan autopilot menuju " + data + ".");
    }
};

const hiburan = {
    putarMusik(data) {
        console.log(this.nama + " memutar musik " + data + ".");
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class MobilPremium {
    constructor(nama) {
        this.nama = nama;
    }
}

class MobilKota {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(MobilPremium, navigasi, autopilot, hiburan);
applyCapabilities(MobilKota, navigasi);

function jalankanTugas(perangkat, tugas, data) {
    if (typeof perangkat[tugas] !== "function") {
        throw new Error(perangkat.nama + " tidak mendukung " + tugas + "()");
    }
    perangkat[tugas](data);
}

console.log("=== SMART CAR FEATURE ROUTER ===");

const Premium_3300 = new MobilPremium("Premium_3300");
const MobilKota_3300 = new MobilKota("MobilKota_3300");

try {
    jalankanTugas(Premium_3300, "tampilkanRute", "Kampus");
    jalankanTugas(Premium_3300, "aktifkanAutopilot", "Bandara");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(MobilKota_3300, "tampilkanRute", "Kampus");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(MobilKota_3300, "aktifkanAutopilot", "Bandara");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    jalankanTugas(MobilKota_3300, "putarMusik", "Lagu Santai");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}