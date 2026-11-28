
class Mobil {
    bergerak(tujuan) {
        console.log(`Mobil melaju di jalan raya menuju: ${tujuan}`);
    }
}

class KapalFeri {
    bergerak(tujuan) {
        console.log(`Kapal feri berlayar menyeberangi laut menuju: ${tujuan}`);
    }
}

function berangkatkanArmada(kendaraan, tujuan) {
    kendaraan.bergerak(tujuan);
}

const mobil1 = new Mobil();
const kapal1 = new KapalFeri();

berangkatkanArmada(mobil1, "Solo");
berangkatkanArmada(kapal1, "Bali");
