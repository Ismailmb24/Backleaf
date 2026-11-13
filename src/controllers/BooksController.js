import { Book } from "../models/LibraryModel.js";

export class BooksController {

    constructor(model, view) {
        this.model = model;
        this.view = view;
        
        // Wire callbacks once in constructor, MVC compliant
        this.view.onAddBook = this.handleAddBook.bind(this);
        this.view.onDeleteBook = this.handleDeleteBook.bind(this);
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
        this.view.render(bookData);
    }

    handleDeleteBook(id) {
        this.model.removeBook(id);
        this.onBookListChanged();
    }

    handleAddBook(book) {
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
        this.model.addBook(newBook);
        this.onBookListChanged();
    }

    async handleSearchBook(query) {
        const searchResult = await this.model.searchBook(query) ?? [];
        this.onBookListChanged(searchResult);
    }

    handleClearSearch() {
        console.log("Handling clear search!");
        this.onBookListChanged();
    }
}