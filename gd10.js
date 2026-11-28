class Ruangan {
    constructor(nama, panjang, lebar) {
        this.nama = nama;
        this.panjang = panjang;
        this.lebar = lebar;
    }
}

class Rumah {
    static totalRumah = 0;

    constructor(alamat) {
        this.alamat = alamat;
        this.daftarRuangan = [];
        Rumah.totalRumah++;
    }

    tambahRuangan(nama, panjang, lebar) {
        const ruanganBaru = new Ruangan(nama, panjang, lebar);
        this.daftarRuangan.push(ruanganBaru);
    }

    static hitungTotalLuas(rumah) {
        let totalLuas = 0;

        for (const ruangan of rumah.daftarRuangan) {
            totalLuas += ruangan.panjang * ruangan.lebar;
        }

        return totalLuas;
    }

    static getTotalRumah() {
        return Rumah.totalRumah;
    }
}

const rumah1 = new Rumah("Jl. Melati No. 7");
rumah1.tambahRuangan("Kamar Tidur", 4, 3);
rumah1.tambahRuangan("Dapur", 3, 2);

const rumah2 = new Rumah("Jl. Kenanga No. 12");
rumah2.tambahRuangan("Ruang Tamu", 5, 4);

console.log("Total luas rumah Jl. Melati No. 7: " +
    Rumah.hitungTotalLuas(rumah1) + " m²");

console.log("Jumlah rumah dibuat: " +
    Rumah.getTotalRumah());