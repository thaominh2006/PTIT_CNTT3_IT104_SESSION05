class Person {
    public fullName:  string;
    private age: number;
    constructor(value_fullName: string, age: number) {
        this.fullName = value_fullName;
        this.age = age;
    }
    getInfor() {
        return `${this.fullName} hien tai ${this.age} tuoi`;;
    }
    setName(new_name: string): void{
        this.fullName =new_name;
    }
    getAge(): string {
        return `Tuoi hien tai: ${this.age}`;
    }
    setAge(new_age: number): void {
        this.age = new_age;
    }
}
let sv1 = new Person("Do Thao Minh", 19);
// console.log("sv1", sv1.fullName, sv1.age);
sv1.setAge(21);