class PeminjamanBuku {
    constructor(namaPeminjam, judulBuku, hariTerlambat) {
        this.namaPeminjam = namaPeminjam;
        this.judulBuku = judulBuku;
        this.hariTerlambat = hariTerlambat;
    }

    hitungDenda() {
        return this.hariTerlambat * 2000;
    }
}

class NotifikasiService {
    kirimNotifikasiEmail(peminjaman) {
        console.log(
            `[EMAIL] Mengirim pengingat pengembalian buku "${peminjaman.judulBuku}" kepada ${peminjaman.namaPeminjam}.`
        );
    }
}

class LogRepository {
    simpanLogPeminjaman(peminjaman) {
        console.log(
            `[LOG DB] Mencatat transaksi buku "${peminjaman.judulBuku}" (Denda: Rp ${peminjaman.hitungDenda()}) ke server.`
        );
    }
}

const pinjam1 = new PeminjamanBuku("Dimas", "Clean Code", 3);

const notifikasi = new NotifikasiService();
const log = new LogRepository();

notifikasi.kirimNotifikasiEmail(pinjam1);
log.simpanLogPeminjaman(pinjam1);
