class Person {
    constructor(value_fullName, age) {
        this.fullName = value_fullName;
        this.age = age;
    }
    getInfor() {
        return `${this.fullName} hien tai ${this.age} tuoi`;
        ;
    }
    setName(new_name) {
        this.fullName = new_name;
    }
    getAge() {
        return `Tuoi hien tai: ${this.age}`;
    }
    setAge(new_age) {
        this.age = new_age;
    }
}
let sv1 = new Person("Do Thao Minh", 19);
// console.log("sv1", sv1.fullName, sv1.age);
sv1.setAge(21);
