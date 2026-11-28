
class Gedung {
    constructor(kode, kapasitas) {
        this.kode = kode;
        this.kapasitas = kapasitas;
    }
}

class Dosen {
    constructor(nama, bidang) {
        this.nama = nama;
        this.bidang = bidang;
    }
}

class Mahasiswa {
    static totalMahasiswa = 0;

    constructor(nama, prodi) {
        this.nama = nama;
        this.prodi = prodi;
        this.dosenWali = null;
        Mahasiswa.totalMahasiswa++;
    }

    pilihDosenWali(dosen) {
        this.dosenWali = dosen;
        console.log(`[PERWALIAN] ${this.nama} (${this.prodi}) memilih ${dosen.nama} (${dosen.bidang}) sebagai dosen wali.`);
    }
}

class Kampus {
    static totalKampus = 0;

    constructor(nama) {
        this.nama = nama;
        this.daftarGedung = [];
        this.daftarDosen = [];
        Kampus.totalKampus++;
    }

    bangunGedung(kode, kapasitas) {
        const gedung = new Gedung(kode, kapasitas);
        this.daftarGedung.push(gedung);
    }

    rekrutDosen(dosen) {
        this.daftarDosen.push(dosen);
    }

    static hitungTotalKapasitas(kampus) {
        return kampus.daftarGedung.reduce(
            (total, gedung) => total + gedung.kapasitas, 0
        );
    }

    static cariDosen(kampus, bidang) {
        return kampus.daftarDosen.find(
            dosen => dosen.bidang === bidang
        ) || null;
    }

    static ringkasan(kampus) {
        const totalKapasitas = Kampus.hitungTotalKapasitas(kampus);

        console.log(`[RINGKASAN] ${kampus.nama}: ${kampus.daftarGedung.length} gedung, kapasitas ${totalKapasitas} orang, ${kampus.daftarDosen.length} dosen.`);
    }
}


console.log("=== CAMPUS FACILITY & LECTURER REGISTRY ===");

const kampusUtara = new Kampus("Kampus Utara");
const kampusSelatan = new Kampus("Kampus Selatan");

kampusUtara.bangunGedung("G1", 200);
kampusUtara.bangunGedung("G2", 150);
kampusUtara.bangunGedung("G3", 80);

kampusSelatan.bangunGedung("S1", 120);

const rina = new Dosen("Rina", "Basis Data");
const tono = new Dosen("Tono", "Jaringan");

kampusUtara.rekrutDosen(rina);
kampusUtara.rekrutDosen(tono);
kampusSelatan.rekrutDosen(tono);

const ayu = new Mahasiswa("Ayu", "Informatika");

const dosenWali = Kampus.cariDosen(kampusUtara, "Basis Data");

if (dosenWali !== null) {
    ayu.pilihDosenWali(dosenWali);
}

const dosenAI = Kampus.cariDosen(kampusUtara, "Kecerdasan Buatan");

if (dosenAI === null) {
    console.log("[INFO] Dosen bidang Kecerdasan Buatan tidak tersedia.");
}

Kampus.ringkasan(kampusUtara);
Kampus.ringkasan(kampusSelatan);

console.log("Total Kampus:", Kampus.totalKampus);
console.log("Total Mahasiswa:", Mahasiswa.totalMahasiswa);
