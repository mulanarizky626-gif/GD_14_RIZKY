
class Kurir {
    kirimPaket(...args) {
        if (args.length === 2) {
            console.log(
                `${args[0]} mengirim paket ke ${args[1]}.`
            );
        } else if (args.length === 3) {
            console.log(
                `${args[0]} mengirim paket ke ${args[1]} dengan layanan ${args[2]}.`
            );
        } else if (args.length === 4) {
            console.log(
                `${args[0]} mengirim paket ke ${args[1]} dengan layanan ${args[2]} seberat ${args[3]} kg.`
            );
        } else {
            console.log("Jumlah parameter tidak valid!");
        }
    }
}

const petugas = new Kurir();

petugas.kirimPaket("Sinta", "Bandung");
petugas.kirimPaket("Rama", "Surabaya", "Express");
petugas.kirimPaket("Rama", "Surabaya", "Express", 3);
