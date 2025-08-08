class CustomBook {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
    updateInfo(newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class CustomLibrary {
    constructor() {
        this.bookList = [];
    }
    addBook(book) {
        this.bookList.push(book);
    }
    viewBooks() {
        this.bookList.forEach(book => console.log(book.getInfo()));
    }
    updateBookById(id, newTitle, newAuthor) {
        let foundBook = this.bookList.find(book => book.getId() === id);
        if (foundBook) {
            foundBook.updateInfo(newTitle, newAuthor);
            return true;
        }
        return false;
    }
}
let firstBook = new CustomBook(1, "Conan", "Aoyama Gōshō");
let secondBook = new CustomBook(2, "Doraemon", "Fujiko F. Fujio");
let mainLibrary = new CustomLibrary();
mainLibrary.addBook(firstBook);
mainLibrary.addBook(secondBook);
mainLibrary.viewBooks();
if (mainLibrary.updateBookById(1, "Conan - Tập đặc biệt", "Aoyama Gōshō")) {
    console.log("\nCập nhật thành công\n");
}
else {
    console.log("\nKhông tìm thấy sách để cập nhật");
}
console.log("Danh sách sau khi cập nhật: ");
mainLibrary.viewBooks();
