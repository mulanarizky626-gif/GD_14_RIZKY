class PesananDelivery {
    #koordinatGPS;

    constructor(idPesanan, namaPelanggan, koordinatGPS) {
        this.idPesanan = idPesanan;
        this.namaPelanggan = namaPelanggan;
        this.#koordinatGPS = koordinatGPS;
        this.statusPengiriman = "Diproses";
    }

    kirimPesanan_3165() {
        this.statusPengiriman = "Sedang Dikirim";
        console.log(`Pesanan ${this.idPesanan} sedang dikirim.`);
    }

    selesaikanPesanan_3165() {
        this.statusPengiriman = "Selesai";
        console.log(`Pesanan ${this.idPesanan} sudah selesai.`);
    }

    infoPesanan_3165() {
        console.log(
            `ID: ${this.idPesanan} | Pelanggan: ${this.namaPelanggan} | Status: ${this.statusPengiriman}`
        );
    }
}

module.exports = PesananDelivery;