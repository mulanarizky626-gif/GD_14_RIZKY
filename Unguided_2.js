
class LayananCloud {
    constructor(namaInstance, jumlahJam) {
        this.namaInstance = namaInstance;
        this.jumlahJam = jumlahJam;
    }

    hitungBiaya() {
        throw new Error("Method 'hitungBiaya' wajib diimplementasikan!");
    }
}

class VirtualMachine extends LayananCloud {
    hitungBiaya() {
        return this.jumlahJam * 1500;
    }
}

class CloudStorage extends LayananCloud {
    hitungBiaya() {
        return this.jumlahJam * 500;
    }
}

class ManagedDatabase extends LayananCloud {
    hitungBiaya() {
        return (this.jumlahJam * 3000) + 100000;
    }
}

class GPUClusterAI extends LayananCloud {
    hitungBiaya() {
        return this.jumlahJam * 12000;
    }
}

class MesinBillingCloud {
    cetakTagihanBulanan(daftarLayanan) {
        let totalKeseluruhan = 0;

        console.log("==========================================");
        console.log("       TAGIHAN BULANAN CLOUD PROVIDER");
        console.log("==========================================");

        daftarLayanan.forEach((layanan) => {
            const biaya = layanan.hitungBiaya();
            totalKeseluruhan += biaya;

            console.log(`Nama Layanan : ${layanan.namaInstance}`);
            console.log(`Jumlah Jam   : ${layanan.jumlahJam} jam`);
            console.log(`Total Biaya  : Rp ${biaya.toLocaleString("id-ID")}`);
            console.log("------------------------------------------");
        });

        console.log(`TOTAL KESELURUHAN TAGIHAN : Rp ${totalKeseluruhan.toLocaleString("id-ID")}`);
        console.log("==========================================");
    }
}

const daftarLayanan = [
    new VirtualMachine("VM-Ubuntu-Prod", 100),
    new CloudStorage("S3-Bucket-Backup", 200),
    new ManagedDatabase("PostgreSQL-Cluster", 50),
    new GPUClusterAI("NVIDIA-H100-Node", 20)
];

const billing = new MesinBillingCloud();
billing.cetakTagihanBulanan(daftarLayanan);
