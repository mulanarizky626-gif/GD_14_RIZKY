
class Barang {
    constructor(nama, harga, stok) {
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }
}

class Gudang {
    static totalPengeluaran = 0;

    constructor(nama) {
        this.nama = nama;
        this.daftarBarang = [];
    }

    tambahBarang(barang) {
        if (!(barang instanceof Barang)) {
            throw new Error("Hanya objek Barang yang dapat ditambahkan!");
        }

        this.daftarBarang.push(barang);
    }

    keluarkan(nama, jumlah) {
        
        const barang = this.daftarBarang.find(
            item => item.nama === nama
        );

        if (!barang) {
            throw new Error(`Barang ${nama} tidak ditemukan!`);
        }

        if (barang.stok < jumlah) {
            throw new Error(`Stok ${nama} tidak mencukupi!`);
        }

        
        barang.stok -= jumlah;
        Gudang.totalPengeluaran++;

        const totalHarga = barang.harga * jumlah;

        console.log(`[KELUAR] ${jumlah} ${nama} senilai Rp ${totalHarga}.`);
    }


    static hitungNilaiStok(gudang) {
        return gudang.daftarBarang.reduce(
            (total, barang) => total + (barang.harga * barang.stok), 0
        );
    }
}

console.log("=== WAREHOUSE STOCK CONTROL ===");

const gudang = new Gudang("Gudang Sentral");

try {
    const semen = new Barang("Semen", 65000, 40);
    const cat = new Barang("Cat Tembok", 120000, 8);

    gudang.tambahBarang(semen);
    gudang.tambahBarang(cat);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    gudang.keluarkan("Semen", 5);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    gudang.keluarkan("Cat Tembok", 10);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    gudang.keluarkan("Pasir", 2);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    gudang.tambahBarang({ nama: "Barang Palsu" });
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

console.log("Nilai Stok Akhir: Rp " + Gudang.hitungNilaiStok(gudang));
console.log("Total Pengeluaran Berhasil: " + Gudang.totalPengeluaran);
