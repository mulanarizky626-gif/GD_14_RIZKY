
class HewanKonservasi {

    #koordinatGPS;

    constructor(namaHewan, zonaHabitat, koordinatGPS) {
    
        this.namaHewan = namaHewan;
        this.zonaHabitat = zonaHabitat;

    
        this.#koordinatGPS = koordinatGPS;

    
        this._statusKesehatan = "Sehat";
    }

    
    mulaiKarantina_3165() {
        this._statusKesehatan = "Dalam Karantina Medis";

        console.log(
            `[KONSERVASI] Hewan ${this.namaHewan} dimasukkan ke ruang karantina.`
        );
    }

    lepaskanKeHabitat_3165() {
        this._statusKesehatan = "Sehat";

        console.log(
            `[KONSERVASI] Hewan ${this.namaHewan} telah dikembalikan ke alam liar.`
        );
    }

    getGPS_3165() {
        return this.#koordinatGPS;
    }

    infoHewanDasar_3165() {
        console.log(`Nama Hewan: ${this.namaHewan}`);
        console.log(`Zona Habitat: ${this.zonaHabitat}`);
        console.log(`Status Kesehatan: ${this._statusKesehatan}`);
        console.log(`Koordinat GPS: ${this.getGPS_3165()}`);
    }
}


class Mamalia extends HewanKonservasi {

    constructor(namaHewan, zonaHabitat, koordinatGPS, jenisBulu) {
        super(namaHewan, zonaHabitat, koordinatGPS);

        this.jenisBulu = jenisBulu;
    }

    cekJenisBulu_3165() {
        return this.jenisBulu;
    }
}


class Reptil extends HewanKonservasi {

    constructor(namaHewan, zonaHabitat, koordinatGPS, panjangTubuh) {
        super(namaHewan, zonaHabitat, koordinatGPS);

        this.panjangTubuh = panjangTubuh;
    }

    cekPanjangReptil_3165() {
        return this.panjangTubuh;
    }
}


class HarimauSumatera extends Mamalia {

    constructor(
        namaHewan,
        zonaHabitat,
        koordinatGPS,
        jenisBulu,
        jumlahBelang
    ) {
        super(
            namaHewan,
            zonaHabitat,
            koordinatGPS,
            jenisBulu
        );

        this.jumlahBelang = jumlahBelang;
    }

    analisisPredator_3165() {
        return "Predator Puncak Dominan";
    }

    infoLengkap_3165() {
        console.log("\n--- LAPORAN HARIMAU SUMATERA ---");
        console.log(
            `Nama Hewan: ${this.namaHewan} | Zona: ${this.zonaHabitat}`
        );
        console.log(
            `Karakteristik Bulu: ${this.cekJenisBulu_3165()}`
        );
        console.log(
            `Jumlah Belang: ${this.jumlahBelang} | Kategori: ${this.analisisPredator_3165()}`
        );
        console.log(
            `Status Kesehatan: ${this._statusKesehatan}`
        );
        console.log(
            `Koordinat GPS: ${this.getGPS_3165()}`
        );
    }
}

class BuayaMuara extends Reptil {

    constructor(
        namaHewan,
        zonaHabitat,
        koordinatGPS,
        panjangTubuh,
        kekuatanGigitan
    ) {
        super(
            namaHewan,
            zonaHabitat,
            koordinatGPS,
            panjangTubuh
        );

        this.kekuatanGigitan = kekuatanGigitan;
    }

    analisisAmfibi_3165() {
        return "Predator Air Terkuat";
    }

    infoLengkap_3165() {
        console.log("\n--- LAPORAN BUAYA MUARA ---");
        console.log(
            `Nama Hewan: ${this.namaHewan} | Zona: ${this.zonaHabitat}`
        );
        console.log(
            `Panjang Tubuh: ${this.cekPanjangReptil_3165()} Meter`
        );
        console.log(
            `Kekuatan Gigitan: ${this.kekuatanGigitan} PSI | Kategori: ${this.analisisAmfibi_3165()}`
        );
        console.log(
            `Status Kesehatan: Dilepasliarkan / ${this._statusKesehatan}`
        );
        console.log(
            `Koordinat GPS: ${this.getGPS_3165()}`
        );
    }
}


const harimauSumatera_3165 = new HarimauSumatera(
    "Rimba",
    "Hutan 01",
    "GPS#-0.982, 100.45",
    "Oranye Loreng Hitam",
    120
);


const buayaMuara_3165 = new BuayaMuara(
    "Jago",
    "Rawa 04",
    "GPS#-0.122, 103.88",
    5.2,
    3700
);


harimauSumatera_3165.mulaiKarantina_3165();

buayaMuara_3165.lepaskanKeHabitat_3165();


harimauSumatera_3165.infoLengkap_3165();

buayaMuara_3165.infoLengkap_3165();