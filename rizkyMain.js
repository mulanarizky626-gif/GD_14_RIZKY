class MemberGym {
    constructor(nama, paket, idMember) {
        this.nama = nama;
        this.paket = paket;
        this.idMember = idMember;
        this.statusMembership = "Aktif";
    }

    suspendMember() {
        this.statusMembership = "Cuti";
        console.log(`Membership "${this.nama}" sedang cuti`);
    }

    aktifkanMember() {
        this.statusMembership = "Aktif";
        console.log(`Membership "${this.nama}" kembali aktif`);
    }

    infoMember() {
        console.log(
            `Nama: ${this.nama} | Paket: ${this.paket} | ID: ${this.idMember}`
        );
    }

    statusKeaktifan() {
        console.log(
            `Status membership ${this.nama}: ${this.statusMembership}`
        );
    }
}

let member1 = new MemberGym("Budi", "3 Bulan", "G001");
let member2 = new MemberGym("Siti", "6 Bulan", "G002");
let member3 = new MemberGym("Anton", "1 Tahun", "G003");

console.log("=== SUSPEND MEMBER ===");
member1.suspendMember();
member2.suspendMember();

console.log("\n=== AKTIFKAN MEMBER ===");
member1.aktifkanMember();

console.log("\n=== INFORMASI MEMBER ===");
member1.infoMember();
member2.infoMember();
member3.infoMember();

console.log("\n=== STATUS KEANGGOTAAN ===");
member1.statusKeaktifan();
member2.statusKeaktifan();
member3.statusKeaktifan();