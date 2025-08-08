// tinh ke thua
class Animal {
    public name: string;
    constructor(name: string) {
        this.name = name;
    }
    sound(): void {
        console.log(`tieng keu ${this.name}`);
    }
}
class Meow extends Animal {
    sound(): void {
        console.log(`Tieng keu cua ${this.name}`);
    }
}
let meow1 = new Meow("meo");
console.log(meow1.sound());