
class Produk {
    constructor(nama, harga) {
        if (new.target === Produk) {
            throw new Error("Produk adalah kelas abstrak!");
        }

        this.nama = nama;
        this.harga = harga;
        this.diskon = 0;
    }

    hitungDiskon() {
        throw new Error("Metode hitungDiskon() harus diimplementasikan!");
    }

    hargaAkhir() {
        return this.harga - this.diskon;
    }

    getInfo() {
        return `${this.nama}: Rp${this.harga.toLocaleString("id-ID")} - Rp${this.diskon.toLocaleString("id-ID")} = Rp${this.hargaAkhir().toLocaleString("id-ID")}`;
    }
}

class Elektronik extends Produk {
    hitungDiskon() {
        this.diskon = this.harga * 0.10;
    }
}

class Pakaian extends Produk {
    hitungDiskon() {
        this.diskon = this.harga * 0.25;
    }
}

const laptop = new Elektronik("Laptop", 8000000);
laptop.hitungDiskon();
console.log(laptop.getInfo());

const jaket = new Pakaian("Jaket", 400000);
jaket.hitungDiskon();
console.log(jaket.getInfo());

try {
    const produk = new Produk("Barang", 100000);
} catch (error) {
    console.log("Error:", error.message);
}
