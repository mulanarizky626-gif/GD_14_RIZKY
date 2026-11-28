
class Kurir {
    kirimPaket(...args) {
        var kirim1 = function (pengirim, tujuan) {
            console.log(`${pengirim} mengirim paket ke ${tujuan}.`);
        };

        var kirim2 = function (pengirim, tujuan, layanan) {
            console.log(
                `${pengirim} mengirim paket ke ${tujuan} dengan layanan ${layanan}.`
            );
        };

        if (args.length === 2) {
            return kirim1(args[0], args[1]);
        } else if (args.length === 3) {
            return kirim2(args[0], args[1], args[2]);
        } else {
            console.log("Jumlah parameter tidak valid!");
        }
    }
}

const petugas = new Kurir();

petugas.kirimPaket("Sinta", "Bandung");
petugas.kirimPaket("Rama", "Surabaya", "Express");
