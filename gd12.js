
class KurirPengiriman {
    hitungOngkir(beratKg) {
        throw new Error("Method 'hitungOngkir' harus diimplementasikan oleh kelas kurir!");
    }
}

class KurirReguler extends KurirPengiriman {
    hitungOngkir(beratKg) {
        return beratKg * 10000;
    }
}

class KurirExpress extends KurirPengiriman {
    hitungOngkir(beratKg) {
        return beratKg * 25000;
    }
}

class KurirKargo extends KurirPengiriman {
    hitungOngkir(beratKg) {
        return beratKg * 6000;
    }
}

function prosesPengiriman(kurir, beratKg) {
    const totalOngkir = kurir.hitungOngkir(beratKg);

    console.log(`Berat Paket: ${beratKg} kg | Total Ongkos Kirim: Rp ${totalOngkir}`);
}

const reguler = new KurirReguler();
const express = new KurirExpress();
const kargo = new KurirKargo();

prosesPengiriman(reguler, 4);
prosesPengiriman(express, 4);
prosesPengiriman(kargo, 4);
