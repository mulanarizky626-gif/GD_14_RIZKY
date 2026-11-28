class Koki {
    constructor(nama, posisi, resepRahasia) {
        this.nama = nama;                 // Public
        this.posisi = posisi;             // Public
        this.#resepRahasia = resepRahasia; // Private
    }

    
    getInfo_3148() {
        console.log("Nama Koki   : " + this.nama);
        console.log("Posisi       : " + this.posisi);
        console.log("Resep Rahasia: " + this.#resepRahasia);
    }
}

const chef = new Koki(
    "Rizky",
    "Head Chef",
    "Saus Spesial Tomat"
);

chef.getInfo_3148();

console.log("Nama dari luar class   : " + chef.nama);
console.log("Posisi dari luar class : " + chef.posisi);

// Private property tidak boleh diakses dari luar class
// Jika baris di bawah diaktifkan, akan ERROR
// console.log(chef.#resepRahasia);

