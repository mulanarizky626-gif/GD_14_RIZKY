class Koki {
    #resepRahasia;

    constructor(nama, posisi, resepRahasia) {
        this.nama = nama;
        this.posisi = posisi;
        this.#resepRahasia = resepRahasia;
    }

    getInfo_3165() {
        console.log("Nama Koki    : " + this.nama);
        console.log("Posisi       : " + this.posisi);
        console.log("Resep Rahasia: " + this.#resepRahasia);
    }
}

const chef = new Koki(
    "Rizky",
    "Head Chef",
    "Saus Spesial Tomat"
);

chef.getInfo_3165();

console.log("Nama dari luar class   : " + chef.nama);
console.log("Posisi dari luar class : " + chef.posisi);
console.log(chef.#resepRahasia)