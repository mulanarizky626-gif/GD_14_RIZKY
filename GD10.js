
class Lagu {
    constructor(judul, penyanyi, durasi) {
        this.judul = judul;
        this.penyanyi = penyanyi;
        this.durasi = durasi;
    }
}

class Playlist {
    constructor(namaPlaylist) {
        this.namaPlaylist = namaPlaylist;
        this.daftarLagu = [];
    }

    tambahLagu(lagu) {
        this.daftarLagu.push(lagu);
    }

    static hitungTotalDurasi(playlist) {
        let total = 0;

        for (const lagu of playlist.daftarLagu) {
            total += lagu.durasi;
        }

        return total;
    }

    static cariLaguTerpanjang(playlist) {
        if (playlist.daftarLagu.length === 0) {
            return null;
        }

        let laguTerpanjang = playlist.daftarLagu[0];

        for (const lagu of playlist.daftarLagu) {
            if (lagu.durasi > laguTerpanjang.durasi) {
                laguTerpanjang = lagu;
            }
        }

        return laguTerpanjang;
    }
}


const playlist1 = new Playlist("Lagu Favorit");

const lagu1 = new Lagu("Senja di Kota", "Arga", 180);
const lagu2 = new Lagu("Langit Biru", "Nadia", 220);
const lagu3 = new Lagu("Malam Terakhir", "Raka", 260);

playlist1.tambahLagu(lagu1);
playlist1.tambahLagu(lagu2);
playlist1.tambahLagu(lagu3);

const totalDurasi = Playlist.hitungTotalDurasi(playlist1);

const laguTerpanjang = Playlist.cariLaguTerpanjang(playlist1);

console.log("Playlist: " + playlist1.namaPlaylist);
console.log("Total durasi: " + totalDurasi + " detik");
console.log(
    "Lagu terpanjang: " +
    laguTerpanjang.judul + " - " +
    laguTerpanjang.penyanyi + " (" +
    laguTerpanjang.durasi + " detik)"
);
