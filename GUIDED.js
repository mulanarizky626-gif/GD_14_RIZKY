function prosesTransaksi(dataPembayaran) {
    console.log("Tipe data transaksi:", typeof dataPembayaran);

    if (typeof dataPembayaran === "number") {
        console.log("Tagihan sebesar: Rp " + dataPembayaran + " diterima");
    } else if (typeof dataPembayaran === "string") {
        console.log("Status pembayaran: " + dataPembayaran);
    } else if (typeof dataPembayaran === "object" && dataPembayaran !== null) {
        console.log(
            "Pembayaran via " + dataPembayaran.metode +
            " sebesar Rp " + dataPembayaran.nominal +
            " dengan No Ref: " + dataPembayaran.referensi
        );
    }

    console.log("");
}

let transaksi = 275000; 
prosesTransaksi(transaksi);

transaksi = "LUNAS - Pembayaran via Transfer"; 
prosesTransaksi(transaksi);

transaksi = {
    metode: "Debit",
    nominal: 275000,
    referensi: "TRX-7654"
}; 
prosesTransaksi(transaksi);