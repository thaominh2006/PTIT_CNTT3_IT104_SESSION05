// tinh ke thua
class Animal {
    constructor(name) {
        this.name = name;
    }
    sound() {
        console.log(`tieng keu ${this.name}`);
    }
}
class Meow extends Animal {
    sound() {
        console.log(`Tieng keu cua ${this.name}`);
    }
}
let meow1 = new Meow("meo");
console.log(meow1.sound());
