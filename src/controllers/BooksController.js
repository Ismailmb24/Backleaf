import { Book } from "../models/LibraryModel.js";

export class BooksController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        
        // Wire callbacks once in constructor, MVC compliant
        this.view.onAddBook = this.handleAddBook.bind(this);
        this.view.onArchiveBook = this.handleArchiveBook.bind(this);
        this.view.onAddClick = () => this.view.openAddBookDialog();
        this.view.onSearchBook = this.handleSearchBook.bind(this);
        this.view.onClearSearch = this.handleClearSearch.bind(this);
    }

    init() {
        this.view.renderSkeleton();
        this.onBookListChanged();

        this.view._initListeners();
    }

    onBookListChanged(bookData = this.model.books) {
        const activeBooks = bookData.filter(book => !book.archived_at);
        this.view.render(activeBooks);
    }

    async handleArchiveBook(id) {
        await this.model.archiveBook(id);
        this.onBookListChanged();
    }

    async handleAddBook(book) {
         // Basic validation
        if (!book.title || !book.author) 
            throw new Error("Missing required field");

        const newBook = new Book(
            book.title,
            book.author,
            book.isbn,
            book.category,
            Number(book.copies || 0)
        );
        await this.model.addBook(newBook);
        this.onBookListChanged();
    }

    async handleSearchBook(query) {
        const searchResult = await this.model.searchBook(query) ?? [];
        this.onBookListChanged(searchResult);
    }

    handleClearSearch() {
        this.onBookListChanged();
    }
}