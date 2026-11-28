class MejaVIP {
    #nomorTelepon;

    constructor(nomorMeja, namaTamu, nomorTelepon) {
        this.nomorMeja = nomorMeja;
        this.namaTamu = namaTamu;
        this.#nomorTelepon = nomorTelepon;
        this._statusReservasi = "Kosong";
    }

    bookingMeja_3165(nama, notelp) {
        this.namaTamu = nama;
        this.#nomorTelepon = notelp;
        this._statusReservasi = "Di-booking";

        console.log(`Meja VIP ${this.nomorMeja} berhasil di-booking oleh ${nama}`);
    }

    kosongkanMeja_3165() {
        this.namaTamu = "-";
        this.#nomorTelepon = null;
        this._statusReservasi = "Kosong";

        console.log(`Meja VIP ${this.nomorMeja} sekarang kosong`);
    }

    infoMeja_3165() {
        console.log(
            `Meja: ${this.nomorMeja} | Tamu: ${this.namaTamu} | Status: ${this._statusReservasi}`
        );
    }
}

const meja1 = new MejaVIP("V1", "-", null);
const meja2 = new MejaVIP("V2", "-", null);
const meja3 = new MejaVIP("V3", "-", null);

meja1.bookingMeja_3165("Rizky", "081298765432");
meja2.bookingMeja_3165("Fajar", "082176543210");

meja1.kosongkanMeja_3165();

meja1.infoMeja_3165();
meja2.infoMeja_3165();
meja3.infoMeja_3165();