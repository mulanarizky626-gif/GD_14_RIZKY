const PesananDelivery = require("./PesananDelivery");

// Membuat 3 objek
const pesanan1 = new PesananDelivery(
    "P01_3165",
    "Rizky",
    "-7.7956,110.3695"
);

const pesanan2 = new PesananDelivery(
    "P02_3165",
    "Fajar",
    "-7.7829,110.3671"
);

const pesanan3 = new PesananDelivery(
    "P03_3165",
    "Nadia",
    "-7.8014,110.3647"
);

// Mengubah status pengiriman
pesanan1.kirimPesanan_3165();
pesanan2.kirimPesanan_3165();
pesanan3.selesaikanPesanan_3165();

// Menampilkan informasi
pesanan1.infoPesanan_3165();
pesanan2.infoPesanan_3165();
pesanan3.infoPesanan_3165();