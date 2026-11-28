
class Civitas {
    #idAkademik;

    constructor(idAkademik, nama) {
        this.#idAkademik = idAkademik;
        this.nama = nama;
    }

    kegiatanHarian() {
        console.log("Melakukan aktivitas umum di area kampus.");
    }
}

class Dosen extends Civitas {
    constructor(idAkademik, nama) {
        super(idAkademik, nama);
    }

    kegiatanHarian() {
        console.log(
            `Dosen ${this.nama} sedang mengajar kelas Pemrograman Berorientasi Objek.`
        );
    }
}

class Mahasiswa extends Civitas {
    constructor(idAkademik, nama) {
        super(idAkademik, nama);
    }

    kegiatanHarian() {
        console.log(
            `Mahasiswa ${this.nama} sedang mengerjakan tugas praktikum di laboratorium.`
        );
    }
}

const dosen1 = new Dosen("NIK198765", "Andi Pratama S.kom, M.cs");
const mahasiswa1 = new Mahasiswa("251713165", "Rizky Maulana");

console.log("=== BAGIAN 2: HIERARKI CIVITAS ===");
dosen1.kegiatanHarian();
mahasiswa1.kegiatanHarian();
