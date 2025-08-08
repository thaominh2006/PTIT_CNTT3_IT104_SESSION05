class Vehicle {
    name: string;
    year: number;
    company: string;
    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getVehicle(): string {
        return `Ten xe: ${this.name}, Nam san xuat: ${this.year}, Hang san xuat: ${this.company}`;
    }
    setVehicle(new_name: string, new_year: number, new_company: string): void {
        this.name = new_name;
        this.year = new_year;
        this.company = new_company;
    }
}
let car1 = new Vehicle("Toyota", 2022, "Toyota Motor Corporation");
let car2 = new Vehicle("Mecs", 2021, "Mercedes-Benz");
console.log(car1.getVehicle());
console.log(car2.getVehicle());