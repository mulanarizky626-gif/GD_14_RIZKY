
function formatRupiah(angka) {
  const digit = angka.toString().split("").reverse();
  const hasil = digit.map((d, i) => (i > 0 && i % 3 === 0 ? d + "." : d));
  return "Rp" + hasil.reverse().join("");
}

class MetodePembayaran {
  constructor(nama, saldo) {
    if (new.target === MetodePembayaran) {
      throw new Error("MetodePembayaran adalah kelas abstrak!");
    }
    this.nama = nama;
    this.saldo = saldo;
    this.riwayat = []; 
  }

  bayar(jumlah) {
    throw new Error("Metode bayar() harus diimplementasikan!");
  }

  cekSaldo() {
    return `Saldo ${this.nama}: ${formatRupiah(this.saldo)}`;
  }


  _proses(jumlah, alasanGagal) {
    const sukses = this.saldo >= jumlah;
    if (sukses) {
      this.saldo -= jumlah;
      this.riwayat.push(jumlah);
    }
    const status = sukses ? "berhasil." : `gagal: ${alasanGagal}.`;
    return `Pembayaran ${formatRupiah(jumlah)} via ${this.nama} ${status}`;
  }

  _jumlahTerakhir() {
    return this.riwayat[this.riwayat.length - 1] ?? 0;
  }
}

const IStruk = {
  cetakStruk: function () {
    throw new Error("Metode cetakStruk() harus diimplementasikan!");
  },
};

const INotifikasi = {
  kirimNotifikasi: function () {
    throw new Error("Metode kirimNotifikasi() harus diimplementasikan!");
  },
};

class EWallet extends MetodePembayaran {
  bayar(jumlah) {
    return this._proses(jumlah, "saldo tidak mencukupi");
  }
}

Object.assign(EWallet.prototype, {
  cetakStruk() {
    return `Struk: ${this.nama} - ${formatRupiah(this._jumlahTerakhir())} - LUNAS`;
  },
  kirimNotifikasi() {
    return `Notifikasi ke ${this.nama}: pembayaran ${formatRupiah(this._jumlahTerakhir())} diterima.`;
  },
});

class KartuKredit extends MetodePembayaran {
  bayar(jumlah) {
    return this._proses(jumlah, "limit tidak cukup");
  }
}

Object.assign(KartuKredit.prototype, {
  cetakStruk() {
    return `Struk: ${this.nama} - ${formatRupiah(this._jumlahTerakhir())} - LUNAS`;
  },
});

Object.assign(KartuKredit.prototype, INotifikasi);


const tampil = (teks) => console.log(teks);

try {
  new MetodePembayaran("Umum", 0);
} catch (err) {
  tampil(`Error: ${err.message}`);
}

const dompet = new EWallet("GoPay", 500000);
tampil(dompet.cekSaldo());
tampil(dompet.bayar(150000));
tampil(dompet.cekSaldo());
tampil(dompet.cetakStruk());
tampil(dompet.kirimNotifikasi());

const kartu = new KartuKredit("Visa", 800000);
tampil(kartu.bayar(1200000));
tampil(kartu.bayar(400000));
tampil(kartu.cetakStruk());

try {
  kartu.kirimNotifikasi();
} catch (err) {
  tampil(`Error: ${err.message}`);
}