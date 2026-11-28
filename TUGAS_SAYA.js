class Pegawai {
    constructor(nama, departemen) {
        this.nama = nama;
        this.departemen = departemen;
    }

    mulaiKerja() {
        console.log("Pegawai mulai bekerja.");
    }

    istirahat() {
        console.log("Pegawai sedang istirahat.");
    }
}

class Manajer extends Pegawai {
    constructor(nama, departemen) {
        super(nama, departemen);
    }

    mulaiKerja() {
        console.log(`Manajer ${this.nama} memimpin meeting di departemen ${this.departemen}.`);
    }

    istirahat() {
        console.log(`Manajer ${this.nama} istirahat sambil minum kopi.`);
    }
}

class Programmer extends Pegawai {
    constructor(nama, departemen) {
        super(nama, departemen);
    }

    mulaiKerja() {
        console.log(`Programmer ${this.nama} mulai menulis kode di departemen ${this.departemen}.`);
    }

    istirahat() {
        console.log(`Programmer ${this.nama} istirahat sambil main game.`);
    }
}

const pegawai = new Pegawai("Rizky", "Umum");
const manajer = new Manajer("Budi", "HRD");
const programmer = new Programmer("Afreeza", "IT");

pegawai.mulaiKerja();
pegawai.istirahat();

console.log();

manajer.mulaiKerja();
manajer.istirahat();

console.log();

programmer.mulaiKerja();
programmer.istirahat();