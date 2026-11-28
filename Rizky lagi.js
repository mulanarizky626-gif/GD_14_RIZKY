class KamarHotel {
    constructor(nomorKamar, tipeKamar, harga) {
        this.nomorKamar = nomorKamar;
        this.tipeKamar = tipeKamar;
        this.harga = harga;
        this.statusKamar = "Kosong";
    }

    checkIn() {
        this.statusKamar = "Terisi";
        console.log(`Kamar "${this.nomorKamar}" berhasil diisi`);
    }

    checkOut() {
        this.statusKamar = "Kosong";
        console.log(`Kamar "${this.nomorKamar}" berhasil dikosongkan`);
    }

    infoKamar() {
        console.log(
            `Nomor: ${this.nomorKamar} | Tipe: ${this.tipeKamar} | Harga: ${this.harga}`
        );
    }

    statusKetersediaan() {
        console.log(
            `Status Kamar ${this.nomorKamar}: ${this.statusKamar}`
        );
    }
}

let kamar1 = new KamarHotel("101", "Standard", 350000);
let kamar2 = new KamarHotel("205", "Deluxe", 550000);
let kamar3 = new KamarHotel("310", "Suite", 1200000);


console.log("=== CHECK-IN KAMAR ===");
kamar1.checkIn();
kamar2.checkIn();

console.log("\n=== CHECK-OUT KAMAR ===");
kamar1.checkOut();

console.log("\n=== INFORMASI KAMAR ===");
kamar1.infoKamar();
kamar2.infoKamar();
kamar3.infoKamar();

console.log("\n=== STATUS KAMAR ===");
kamar1.statusKetersediaan();
kamar2.statusKetersediaan();
kamar3.statusKetersediaan();