class Book {
    getTitle() {
        throw new Error("Method not implemented.");
    }
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}
class Library {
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
}
let book1 = new Book(1, "Conan", "Aoyama Gosho");
let book2 = new Book(2, "Doraemon", "Fujiko F. Fujio");
let myLibrary = new Library();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.viewBook();
