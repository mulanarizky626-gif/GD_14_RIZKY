
class Vektor3165 {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    add(v) {
        return new Vektor3165(
            this.x + v.x,
            this.y + v.y
        );
    }

    toString() {
        return `(${this.x}, ${this.y})`;
    }
}

const a = new Vektor3165(3, 5);
const b = new Vektor3165(5, 7);

const hasil = a.add(b);

console.log(a.add(b).toString());
