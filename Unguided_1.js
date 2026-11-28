
class DataReservasi {
    constructor(namaTamu, nomorKamar, lamaMenginap, hargaPerMalam) {
        this.namaTamu = namaTamu;
        this.nomorKamar = nomorKamar;
        this.lamaMenginap = lamaMenginap;
        this.hargaPerMalam = hargaPerMalam;
    }
}

class ValidatorReservasi {
    validasi(reservasi) {
        if (reservasi.lamaMenginap < 1 || reservasi.lamaMenginap > 30) {
            throw new Error(`Durasi menginap ${reservasi.lamaMenginap} malam tidak valid! Maksimal 30 malam.`);
        }
        return true;
    }
}

class KalkulatorTagihanHotel {
    hitungTotal(reservasi) {
        return (reservasi.lamaMenginap * reservasi.hargaPerMalam) + 50000;
    }
}

class VoucherPrinter {
    cetak(reservasi, totalTagihan) {
        console.log("====================================");
        console.log("          VOUCHER CHECK-IN HOTEL");
        console.log("====================================");
        console.log(`Nama Tamu    : ${reservasi.namaTamu}`);
        console.log(`Nomor Kamar  : ${reservasi.nomorKamar}`);
        console.log(`Durasi       : ${reservasi.lamaMenginap} malam`);
        console.log(`Total Bayar  : Rp ${totalTagihan.toLocaleString("id-ID")}`);
        console.log("====================================\n");
    }
}

class ReservasiRepository {
    simpan(reservasi) {
        console.log(`[DB HOTEL] Menyimpan reservasi kamar ${reservasi.nomorKamar} atas nama ${reservasi.namaTamu}...`);
        console.log("[DB HOTEL] Data reservasi berhasil disimpan.\n");
    }
}

function prosesBookingHotel(reservasi) {
    const validator = new ValidatorReservasi();
    const kalkulator = new KalkulatorTagihanHotel();
    const printer = new VoucherPrinter();
    const repository = new ReservasiRepository();

    try {
        validator.validasi(reservasi);
        const totalTagihan = kalkulator.hitungTotal(reservasi);
        printer.cetak(reservasi, totalTagihan);
        repository.simpan(reservasi);
    } catch (error) {
        console.log(`[ERROR] Booking gagal: ${error.message}\n`);
    }
}

console.log("========== UJI 1: SUKSES ==========");
const reservasiAndi = new DataReservasi("Andi Pratama", "304", 3, 750000);
prosesBookingHotel(reservasiAndi);

console.log("========== UJI 2: GAGAL VALIDASI ==========");
const reservasiSiska = new DataReservasi("Siska", "102", 45, 500000);
prosesBookingHotel(reservasiSiska);
