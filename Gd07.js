
class Karyawan {
    tugas() {
        console.log("Karyawan sedang menjalankan tugas.");
    }
}

class Dosen extends Karyawan {
    tugas() {
        console.log("Dosen mengajar dan membimbing mahasiswa.");
    }
}

class Satpam extends Karyawan {
    tugas() {
        console.log("Satpam menjaga keamanan kampus.");
    }
}

function tampilkanTugas(objek) {
    objek.tugas();
}

const dosen = new Dosen();
const satpam = new Satpam();

tampilkanTugas(dosen);
tampilkanTugas(satpam);
