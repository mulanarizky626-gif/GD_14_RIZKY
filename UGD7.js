
class Sapaan3165 {
    sapa(...param) {
        if (param.length === 1) {
            console.log(`Halo, ${param[0]}!`);
        } else if (param.length === 2) {
            console.log(`Halo, ${param[0]}! ${param[1]}.`);
        } else {
            console.log("Terlalu banyak informasi.");
        }
    }
}

const sapaan3165 = new Sapaan3165();

sapaan3165.sapa("Dina");
sapaan3165.sapa("Dina", "Selamat pagi");
sapaan3165.sapa("Dina", "Selamat pagi", "Apa kabar");
