class Ruangan {
    constructor(namaRuangan, kapasitas, fasilitas) {

        this.namaRuangan = namaRuangan;
        this.kapasitas = kapasitas;
        this.fasilitas = fasilitas;
        this.statusPakai = "Kosong";
    }

    gunakan() {
        
        this.statusPakai = "Sedang digunakan";
        console.log(`${this.namaRuangan} sedang digunakan.`);
    }

    kosongkan() {
        
        this.statusPakai = "Kosong";
        console.log(`${this.namaRuangan} telah dikosongkan.`);
    }

    getInfo() {
        
        return `Nama Ruangan: ${this.namaRuangan}
Kapasitas: ${this.kapasitas} orang
Fasilitas: ${this.fasilitas}
Status: ${this.statusPakai}`;
    }
}


const ruang1 = new Ruangan("Lab Komputer A", 40, "Proyektor & AC");

console.log(ruang1.getInfo());

ruang1.gunakan();

console.log(ruang1.getInfo());

ruang1.kosongkan();

console.log(ruang1.getInfo());