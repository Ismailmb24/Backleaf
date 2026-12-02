import supabase from "../lib/supabase.js";

export class Book {
    constructor(title, author, isbn, category, total_copies) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.category = category;
        this.total_copies = total_copies;
    }
}

export class LibraryModel {
    #books;

    async init() {
        const {data, error} = await supabase.from("books")
        .select()
        .is("archived_at", null)
        .order("created_at", { ascending: false });

        if (error) throw error;
        this.#books = data ?? [];
    }

    static async create() {
        const libraryModel = new LibraryModel();
        await libraryModel.init();
        return libraryModel;
    }

    get books() {
        return this.#books;
    }

    async addBook(book) {
        const { data, error } = await supabase.from("books").insert(book).select();
        console.log("Book Data: ", data);
        console.log("Book Error: ", error);

        if (error) throw error;
        this.#books.unshift(data[0]);
    }

    async archiveBook(id) {
        console.log("Archiving book with ID:", id);
        const {data, error} = await supabase.from("books").update({ archived_at: new Date().toISOString() }).eq("id", id).select();
        if (error) {
            console.error("Error archiving book:", error);
            throw error;
        } else {
            console.log("Book archived:", data);
            // Update the local state to reflect the change
            const bookIndex = this.#books.findIndex(book => book.id === id);
            if (bookIndex !== -1) {
                this.#books[bookIndex].archived_at = data[0].archived_at;
            }
        }
    }

    async searchBook(query) {
        const { data, error } = await supabase
            .from("books")
            .select()
            .is("archived_at", null)
            .ilike("title", `%${query}%`);
        if (error) throw error;
        return data;
    }
}