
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
        // Pembersihan siklus daya
        console.log(
            "[CLEANUP GRID] Memutus switch isolator tegangan tinggi, mereset relay detektor, dan menyimpan riwayat beban."
        );
    }
}


const baterai = new InverterBaterai();
const surya = new PanelSuryaHybrid();
const generator = new GeneratorKonslet();

console.log("=== PENGUJIAN 1 ===");
transmisiDaya(baterai, {
    perangkat: "Lampu",
    watt: 100
});


console.log("\n=== PENGUJIAN 2 ===");
transmisiDaya(surya, {
    perangkat: "Pompa Air",
    watt: -50
});

console.log("\n=== PENGUJIAN 3 ===");
transmisiDaya(generator, {
    perangkat: "Kipas",
    watt: 150
});

console.log("\n=== PENGUJIAN 4 ===");
transmisiDaya(baterai, null);