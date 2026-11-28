function prosesTransaksi(dataPembayaran) {
    console.log("Tipe data transaksi:", typeof dataPembayaran);

    if (typeof dataPembayaran === "number") {
        console.log("Tagihan sebesar: Rp " + dataPembayaran + " diterima.");
    } else if (typeof dataPembayaran === "string") {
        console.log("Status pembayaran: " + dataPembayaran);
    } else if (typeof dataPembayaran === "object" && dataPembayaran !== null) {
        console.log(
            "Pembayaran via " + dataPembayaran.metode +
            " sebesar Rp " + dataPembayaran.nominal +
            " dengan No Ref: " + dataPembayaran.referensi
        );
    }
}

// Uji coba pertama: number
let transaksi = 150000;
prosesTransaksi(transaksi);

// Uji coba kedua: string
transaksi = "LUNAS - Pembayaran via Tunai";
prosesTransaksi(transaksi);

// Uji coba ketiga: object
transaksi = {
    metode: "QRIS",
    nominal: 150000,
    referensi: "TRX-9981"
};
prosesTransaksi(transaksi);