class Student {
    id: number;
    age: number;
    email: string;
    constructor(id: number, age: number, email: string) {
        this.id = id,
        this.age = age;
        this.email = email;
    }
    getStudent(): string {
        return `ID: ${this.id}, Tuoi: ${this.age}, Email: ${this.email}`;
    }
    setStudent(new_id: number, new_age: number, new_email: string): void {
        this.id = new_id;
        this.age = new_age;
        this.email = new_email;
    }
}
let students: Student[] = [];
students.push(new Student(1, 19, "dothaominh2401@gmail.com"));
students.push(new Student(2, 20, "totuan@gmail.com"));
students.forEach(student =>{
    console.log(student.getStudent());
})