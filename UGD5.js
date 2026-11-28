
class SistemNilai {
    rekapNilai(...args) {
        if (args.length === 1) {
            const nilai_akhir = args[0];
            return `Nilai akhir mahasiswa adalah ${nilai_akhir}.`;
        } 
        else if (args.length === 2) {
            const [uts, uas] = args;
            return (uts + uas) / 2;
        } 
        else if (args.length === 3) {
            const [tugas, uts, uas] = args;
            return (tugas + uts + uas) / 3;
        } 
        else {
            return "Jumlah parameter tidak valid.";
        }
    }
}

const nilai = new SistemNilai();

console.log("=== BAGIAN 1: REKAP NILAI SIAKAD ===")

console.log("Input 1 (Nilai Akhir) :", nilai.rekapNilai(85));

console.log("Input 2 (Rata-rata 2) :", nilai.rekapNilai(80, 90));

console.log("Input 3 (Rata-rata 3) :", nilai.rekapNilai(80, 85, 90));
