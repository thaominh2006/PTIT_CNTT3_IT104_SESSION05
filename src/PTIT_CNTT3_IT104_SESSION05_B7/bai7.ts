class CustomBook {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    getId(): number {
        return this.id;
    }

    getInfo(): string {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }

    updateInfo(newTitle: string, newAuthor: string): void {
        this.title = newTitle;
        this.author = newAuthor;
    }
}

class CustomLibrary {
    private bookList: CustomBook[] = [];

    addBook(book: CustomBook): void {
        this.bookList.push(book);
    }

    viewBooks(): void {
        this.bookList.forEach(book => console.log(book.getInfo()));
    }

    updateBookById(id: number, newTitle: string, newAuthor: string): boolean {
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
} else {
    console.log("\nKhông tìm thấy sách để cập nhật");
}

console.log("Danh sách sau khi cập nhật: ");
mainLibrary.viewBooks();
