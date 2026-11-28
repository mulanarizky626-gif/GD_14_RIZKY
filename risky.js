
class MenuMakanan {
    constructor(namaMenu, kategori, modalBahan) {
        this.namaMenu = namaMenu;          
        this.kategori = kategori;          
        this._modalBahan = modalBahan;     
    }

    tampilkanData_3148() {
        console.log(
            "Menu " + this.namaMenu +
            " masuk kategori " + this.kategori
        );
    }
}

const menu1 = new MenuMakanan(
    "Ayam Geprek",
    "Makanan Utama",
    15000
);

function createMenuMakanan_3148(namaMenu, kategori, modalBahan) {
    return new MenuMakanan(namaMenu, kategori, modalBahan);
}

const menu2 = createMenuMakanan_3148(
    "Matcha Latte",
    "Minuman",
    10000
);


const menuProto = {
    tampilkanData_3148: function() {
        console.log(
            "Menu " + this.namaMenu +
            " masuk kategori " + this.kategori
        );
    }
};

const menu3 = Object.create(menuProto);

menu3.namaMenu = "Brownies Cokelat";
menu3.kategori = "Dessert";
menu3._modalBahan = 12000;

menu1.tampilkanData_3148();
menu2.tampilkanData_3148();
menu3.tampilkanData_3148();