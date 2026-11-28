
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
            `[KARTU] Memproses transaksi Rp ${transaksi.jumlah}.`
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

        
        let nominalValid;

        if (typeof dataInput === "string") {
            nominalValid = Number(dataInput);
        } else if (typeof dataInput === "number") {
            nominalValid = dataInput;
        } else {
            throw new Error(
                "Tipe data nominal pembayaran tidak dapat diproses!"
            );
        }

    
        if (Number.isNaN(nominalValid)) {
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
                "[FINALLY CLEANUP] Menutup sesi soket koneksi bank, merilis memori enkripsi, dan menyimpan audit trail log."
            );
        }
    }
}

const qris = new GatewayQRIS();
const va = new GatewayVirtualAccount();
const kartu = new KartuKedaluwarsa();

console.log("=== UJI 1: SUKSES QRIS ===");
jalankanPembayaran(qris, 75000, "Kopi Kenangan");

console.log("\n=== UJI 2: SUKSES VA ===");
jalankanPembayaran(va, "250000", "Tokopedia");

console.log("\n=== UJI 3: GAGAL VALIDASI ===");
jalankanPembayaran(qris, [10000, 20000], "Shopee");

console.log("\n=== UJI 4: GAGAL DUCK TYPING ===");
jalankanPembayaran(kartu, 100000, "Merchant Kartu");
