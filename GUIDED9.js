
console.log("=== BAGIAN 1: DYNAMIC TYPING STATUS TRAFO ===");


let statusTrafo = 220;
console.log(`Voltase: ${statusTrafo} | Tipe Data: ${typeof statusTrafo}`);

statusTrafo = "TEGANGAN_STABIL_NORMAL";
console.log(`Status Operasi: ${statusTrafo} | Tipe Data: ${typeof statusTrafo}`);

statusTrafo = {
    frekuensiHz: 50,
    bebanPersen: 78,
    pendinginAktif: true
};

console.log(`Telemetri: ${JSON.stringify(statusTrafo)} | Tipe Data: ${typeof statusTrafo}`);


console.log("\n=== BAGIAN 2 & 3: UNIT BEBAN DAYA & ENGINE TRANSMISI ===");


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
        
        console.log(
            "[CLEANUP GRID] Memutus switch isolator tegangan tinggi, mereset relay detektor, dan menyimpan riwayat beban.\n"
        );
    }
}




const bat = new InverterBaterai();
const surya = new PanelSuryaHybrid();
const konslet = new GeneratorKonslet();

console.log("--- Uji 1: Sukses Baterai ---");
transmisiDaya(bat, {
    perangkat: "Pusat Data Lab",
    watt: 450
});


console.log("--- Uji 2: Sukses Panel Surya ---");
transmisiDaya(surya, {
    perangkat: "Lampu Penerangan Gedung",
    watt: 120
});


console.log("--- Uji 3: Error Spesifikasi Tipe ---");
transmisiDaya(bat, "Beban Darurat 500W");

console.log("--- Uji 4: Error Duck Typing ---");
transmisiDaya(konslet, {
    perangkat: "Pompa Sirkulasi",
    watt: 300
});
