class Employee {
    public name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    };
    getEmployee(): string {
        return `Ten nhan vien: ${this.name}, Cong ty: ${this.company}, So dien thoai: ${this.phone}`;
    }
    setEmployee(new_name: string, new_company: string, new_phone: string): void {
        this.name = new_name;
        this.company = new_company;
        this.phone = new_phone;
    }
    printInfor(): void {
        console.log(this.getEmployee());
    }
}
let emp1 = new Employee("Do Thao Minh", "Rikkei", "0344623918");
let emp2 = new Employee("To Anh Tuan", "FPT", "0386806118");
emp1.printInfor();
emp2.printInfor();