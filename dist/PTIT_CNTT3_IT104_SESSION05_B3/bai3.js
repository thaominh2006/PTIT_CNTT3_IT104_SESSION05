class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    ;
    getEmployee() {
        return `Ten nhan vien: ${this.name}, Cong ty: ${this.company}, So dien thoai: ${this.phone}`;
    }
    setEmployee(new_name, new_company, new_phone) {
        this.name = new_name;
        this.company = new_company;
        this.phone = new_phone;
    }
    printInfor() {
        console.log(this.getEmployee());
    }
}
let emp1 = new Employee("Do Thao Minh", "Rikkei", "0344623918");
let emp2 = new Employee("To Anh Tuan", "FPT", "0386806118");
emp1.printInfor();
emp2.printInfor();
