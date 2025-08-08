class Vehicles {
    readonly id: number;
    public name: string;
    protected year: number;
    private company: string;
    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getVehicle(): string {
        return `ID: ${this.id}, Ten xe: ${this.name}, Nam san xuat: ${this.year}, Hang san xuat: ${this.company}`;
    }
    setVehicke(new_name: string, new_year: number, new_company: string): void {
        this.name = new_name;
        this.year = new_year;
        this.company = new_company;
    }
}
let car = new Vehicles(1, "Mecs", 2020, "Mercedes-Benz");
console.log(car.getVehicle());
