class Student {
    constructor(id, age, email) {
        this.id = id,
            this.age = age;
        this.email = email;
    }
    getStudent() {
        return `ID: ${this.id}, Tuoi: ${this.age}, Email: ${this.email}`;
    }
    setStudent(new_id, new_age, new_email) {
        this.id = new_id;
        this.age = new_age;
        this.email = new_email;
    }
}
let students = [];
students.push(new Student(1, 19, "dothaominh2401@gmail.com"));
students.push(new Student(2, 20, "totuan@gmail.com"));
students.forEach(student => {
    console.log(student.getStudent());
});
