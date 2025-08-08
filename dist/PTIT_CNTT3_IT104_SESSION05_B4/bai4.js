class Vehicles {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getVehicle() {
        return `ID: ${this.id}, Ten xe: ${this.name}, Nam san xuat: ${this.year}, Hang san xuat: ${this.company}`;
    }
    setVehicke(new_name, new_year, new_company) {
        this.name = new_name;
        this.year = new_year;
        this.company = new_company;
    }
}
let car = new Vehicles(1, "Mecs", 2020, "Mercedes-Benz");
console.log(car.getVehicle());
