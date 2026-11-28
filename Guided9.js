
console.log("=== BAGIAN 1: GATEWAY PEMBAYARAN ===");

class GatewayQRIS {
    otorisasi(transaksi) {
        console.log(
            `[QRIS] Berhasil memotong saldo Rp ${transaksi.jumlah} untuk merchant ${transaksi.merchant} via scan QR.`
        );
    }
}

class GatewayVirtualAccount {
    otorisasi(transaksi) {
        console.log(
            `[VA] Berhasil verifikasi transfer VA Rp ${transaksi.jumlah} untuk merchant ${transaksi.merchant} via jaringan ATM.`
        );
    }
}

class KartuKedaluwarsa {
    gesekKartu(transaksi) {
        console.log(
            `[KARTU] Memproses kartu untuk merchant ${transaksi.merchant}.`
        );
    }
}



function jalankanPembayaran(gateway, dataInput, merchant) {

    
    let koneksiBankTerbuka = false;

    try {
    
        koneksiBankTerbuka = true;

        console.log(
            "[BANK API] Koneksi TLS terenkripsi berhasil dibuka ke pusat kliring."
        );

        
        let nominalValid = dataInput;

        
        if (typeof nominalValid === "string") {
            nominalValid = Number(nominalValid);
        }

        
        if (
            typeof nominalValid !== "number" ||
            Number.isNaN(nominalValid)
        ) {
            throw new Error(
                "Tipe data nominal pembayaran tidak dapat diproses!"
            );
        }


        if (nominalValid <= 0) {
            throw new Error(
                "Jumlah transaksi harus lebih besar dari 0!"
            );
        }

        
        let transaksi = {
            jumlah: nominalValid,
            merchant: merchant
        };

        
        gateway.otorisasi(transaksi);

    
        console.log(
            "[SUKSES] Transaksi berhasil diselesaikan."
        );

    } catch (error) {

        
        console.log(
            "[TRANSAKSI BATAL] Terjadi kesalahan: " +
            error.message
        );

    } finally {

    
        if (koneksiBankTerbuka === true) {
            koneksiBankTerbuka = false;

            console.log(
                "[FINALLY CLEANUP] Menutup sesi soket koneksi bank, merilis memori enkripsi, dan menyimpan audit trail log.\n"
            );
        }
    }
}


const qris = new GatewayQRIS();
const va = new GatewayVirtualAccount();
const kartuGagal = new KartuKedaluwarsa();

console.log("--- Uji 1: Sukses QRIS ---");
jalankanPembayaran(qris, 75000, "Kopi Kenangan");

console.log("--- Uji 2: Sukses VA ---");
jalankanPembayaran(va, "250000", "Tokopedia");

console.log("--- Uji 3: Gagal Validasi Tipe ---");
jalankanPembayaran(kartuGagal, [10000, 20000], "Shopee");

console.log("--- Uji 4: Gagal Duck Typing ---");
jalankanPembayaran(kartuGagal, 100000, "Merchant Kartu");
