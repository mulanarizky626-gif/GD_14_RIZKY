class MejaVIP {
    #nomorTelepon; // Private

    constructor(nomorMeja, namaTamu, nomorTelepon) {
        this.nomorMeja = nomorMeja;
        this.namaTamu = namaTamu;
        this.#nomorTelepon = nomorTelepon;
        this._statusReservasi = "Kosong";
    }

    bookingMeja(nama, notelp) {
        this.namaTamu = nama;
        this.#nomorTelepon = notelp;
        this._statusReservasi = "Di-booking";

        console.log(`Meja VIP ${this.nomorMeja} berhasil di-booking oleh ${nama}`);
    }

    kosongkanMeja() {
        this.namaTamu = "-";
        this.#nomorTelepon = null;
        this._statusReservasi = "Kosong";

        console.log(`Meja VIP ${this.nomorMeja} sekarang kosong`);
    }

    infoMeja() {
        console.log(
            `Meja: ${this.nomorMeja} | Tamu: ${this.namaTamu} | Status: ${this._statusReservasi}`
        );
    }
}

// Membuat 3 objek
const meja1 = new MejaVIP("V1", "-", null);
const meja2 = new MejaVIP("V2", "-", null);
const meja3 = new MejaVIP("V3", "-", null);

// Booking 2 meja
meja1.bookingMeja("Ahmad", "081234567890");
meja2.bookingMeja("Budi", "082345678901");

// Kosongkan 1 meja
meja1.kosongkanMeja();

// Menampilkan informasi meja
meja1.infoMeja();
meja2.infoMeja();
meja3.infoMeja();