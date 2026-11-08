import { generateId } from "../utils";

export class Book {
    constructor(title, author, isbn, category, total_copies) {
        this.id = this.getId();
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.category = category;
        this.total_copies = total_copies;
        this.created_at = Date.now();
        this.updated_at = Date.now();
    }

    getId () {
        return generateId("BK");
    }
}

export class LibraryModel {
    #books;

    constructor(repository) {
        this.repository = repository;
    }

    async init() {
        const data = await this.repository.load();
        this.#books = data || [
            { id: "1", title: 'The Metamorphosis', author: 'Franz Kafka', isbn: 1234567890, category: "Phylosophy", total_copies: 20, created_at: Date.now(), updated_at: Date.now() },
            { id: "2", title: 'Notes from Underground', author: 'Fyodor Dostoevsky', isbn: 2134567890, category: "Coding", total_copies: 50, created_at: Date.now(), updated_at: Date.now() },
            { id: "3", title: 'You Don\'t know JS', author: 'Kyle Sympsom', isbn: 1234567890, category: "JavaScript", total_copies: 20, created_at: Date.now(), updated_at: Date.now() },
            { id: "4", title: 'Notes from Underground', author: 'Fyodor Dostoevsky', isbn: 2134567890, category: "Coding", total_copies: 50, created_at: Date.now(), updated_at: Date.now() },
            { id: "5", title: 'The Metamorphosis', author: 'Franz Kafka', isbn: 1234567890, category: "Phylosophy", total_copies: 20, created_at: Date.now(), updated_at: Date.now() },
            { id: "6", title: 'Notes from Underground', author: 'Fyodor Dostoevsky', isbn: 2134567890, category: "Coding", total_copies: 50, created_at: Date.now(), updated_at: Date.now() },
            { id: "7", title: 'You Don\'t know JS', author: 'Kyle Sympsom', isbn: 1234567890, category: "JavaScript", total_copies: 20, created_at: Date.now(), updated_at: Date.now() },
            { id: "8", title: 'Notes from Underground', author: 'Fyodor Dostoevsky', isbn: 2134567890, category: "Coding", total_copies: 50, created_at: Date.now(), updated_at: Date.now() }
        ];
    }

    static async create(repository) {
        const libraryModel = new LibraryModel(repository);
        await libraryModel.init();
        return libraryModel;
    }
    
    get books() {
        return this.#books;
    }

    async _commit() {
        await this.repository.save(this.#books);
    }

    async addBook(book) {
        this.#books.push(book);
        await this._commit();
    }

    async removeBook(id) {
        this.#books = this.#books.filter((book) => book.id !== id);
        await this._commit();
    }

    async searchBook(query) {
        const searchResult = this.#books.filter((book) => book.title.toLowerCase().includes(query.toLowerCase()));
        return searchResult.length ? searchResult : null;
    }
}