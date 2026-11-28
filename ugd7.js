
class AlatTulis3165 {
    fungsi() {
        console.log("Alat tulis digunakan.");
    }
}

class Pensil3165 extends AlatTulis3165 {
    fungsi() {
        console.log("Pensil dipakai untuk menggambar sketsa");
    }
}

class Pulpen3165 extends AlatTulis3165 {
    fungsi() {
        console.log("Pulpen dipakai untuk menulis dengan tinta");
    }
}

class Penghapus3165 extends AlatTulis3165 {
    fungsi() {
        console.log("Penghapus dipakai untuk menghapus tulisan pensil");
    }
}

function tampilkanFungsiAlat3165(alat) {
    alat.fungsi();
}

const pensil3165 = new Pensil3165();
const pulpen3165 = new Pulpen3165();
const penghapus3165 = new Penghapus3165();

tampilkanFungsiAlat3165(pensil3165);
tampilkanFungsiAlat3165(pulpen3165);
tampilkanFungsiAlat3165(penghapus3165);
