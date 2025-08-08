class Books {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getTitle() {
        return this.title;
    }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}
class Librarys {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBook() {
        this.books.forEach(book => {
            console.log(book.getInfo());
        });
    }
    searchBookByTitle(key) {
        const results = this.books.filter(book => book.getTitle().toLowerCase().includes(key.toLowerCase()));
        if (results.length > 0) {
            console.log(`Da tim thay sach: ${key}`);
            results.forEach(book => {
                console.log(book.getInfo());
            });
        }
        else {
            console.log("Khong tim thay sach");
        }
    }
}
let bookOne = new Books(1, "Conan", "Aoyama Gōshō");
let bookTwo = new Books(2, "Doraemon", "Fujiko F. Fujio");
let myLibrarys = new Librarys();
myLibrarys.addBook(bookOne);
myLibrarys.addBook(bookTwo);
console.log("Danh sach sach trong thu vien: ");
myLibrarys.viewBook();
console.log("Tim kiem sach theo ten: ");
myLibrarys.searchBookByTitle("Conan");
myLibrarys.searchBookByTitle("Doraemon");
