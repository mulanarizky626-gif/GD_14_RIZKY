
class InverterBaterai {
    salurkanDaya(spek) {
        console.log(
            `[BATERAI] Menyimpan cadangan daya untuk ${spek.perangkat} sebesar ${spek.watt} Watt ke sel litium.`
        );
    }
}


class PanelSuryaHybrid {
    salurkanDaya(spek) {
        console.log(
            `[SURYA] Menyalurkan arus searah ke konverter untuk ${spek.perangkat} sebesar ${spek.watt} Watt.`
        );
    }
}


class GeneratorKonslet {
    picuPemutusArus() {
        console.log("[BAHAYA] Sekring pengaman terputus otomatis!");
    }
}

// Fungsi transmisiDaya dengan try-catch-finally
function transmisiDaya(unitPenerima, spek) {
    try {
        
        if (typeof spek !== "object" || spek === null) {
            throw new Error(
                "Spesifikasi beban tidak valid: Data harus bertipe objek!"
            );
        }

        
        if (typeof spek.watt !== "number" || spek.watt <= 0) {
            throw new Error(
                "Penyaluran ditolak: Nilai daya (Watt) harus bernilai positif!"
            );
        }

    
        unitPenerima.salurkanDaya(spek);

    } catch (error) {
        console.log(
            "[TRIP FAIL] Transmisi daya dihentikan mendadak: " +
            error.message
        );

    } finally {
        console.log(
            "[CLEANUP GRID] Memutus switch isolator tegangan tinggi, mereset relay detektor, dan menyimpan riwayat beban."
        );
    }
}

const baterai = new InverterBaterai();
const surya = new PanelSuryaHybrid();
const generator = new GeneratorKonslet();

console.log("=== Uji 1: Sukses Baterai ===");
transmisiDaya(baterai, {
    perangkat: "Pusat Data Lab",
    watt: 450
});

console.log("\n=== Uji 2: Sukses Surya ===");
transmisiDaya(surya, {
    perangkat: "Lampu Penerangan Gedung",
    watt: 120
});

console.log("\n=== Uji 3: Gagal Validasi Tipe ===");
transmisiDaya(baterai, "Beban Darurat 500W");

console.log("\n=== Uji 4: Gagal Duck Typing ===");
transmisiDaya(generator, {
    perangkat: "Pompa Sirkulasi",
    watt: 300
});