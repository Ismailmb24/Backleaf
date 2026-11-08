import { Book } from "../models/LibraryModel.js";

export class BooksView {
    constructor({ onAddBook, onDeleteBook, onAddClick, onSearchBook, onClearSearch } = {}) {
        this.onAddBook = onAddBook;
        this.onDeleteBook = onDeleteBook;
        this.onAddClick = onAddClick;
        this.onSearchBook = onSearchBook;
        this.onClearSearch = onClearSearch;

        this.container = document.querySelector("#content-view");
        this.displayArea = null;
    }

    renderSkeleton() {
        this.container.innerHTML = `
            <div class="max-w-7xl mx-auto pt-12 md:px-12 xl:px-5">
                <header class="flex items-center justify-between">
                    <h2 class="text-5xl font-semibold">Books</h2>
                    <button id="add-btn" class="p-3 px-5 rounded-full bg-accent hover:*:font-bold *:text-white inline-flex gap-3 items-center cursor-pointer">
                        <i class="fa-solid fa-plus"></i>
                        <span>Add Book</span>
                    </button>
                </header>

                
                <form action="#" novalidate autocomplete="off" id="search-form">
                    <div class="w-full border border-gray-400 rounded-xl p-5 mt-16 flex items-center gap-10 shadow-md">
                        <div class="relative w-full">
                            <input type="text" name="search" id="search-input" class="w-full p-3 px-5 pr-16 border border-gray-400 rounded-full" placeholder="Search book" />
                            <button type="button" id="clear-search-btn" class="bg-white rounded-full w-7 h-7 text-center absolute top-3 right-7 cursor-pointer hidden"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <button class="bg-accent rounded-full p-3 px-7 inline-flex gap-2 items-center">
                            <i class="fa-solid fa-magnifying-glass text-white"></i> 
                            <span class="text-white">Search</span>
                        </button>
                    </div>
                </form>
                    
                <div id="display-base"></div>
            </div>
        `;
        this.displayArea = document.querySelector("#display-base");
    }
    
    render(books) {
        // Show clear search button when search input got value;
        const searchInput = this.container.querySelector("#search-input");
        const clearSearchBtn = this.container.querySelector("#clear-search-btn");
        if (searchInput.value) clearSearchBtn.classList.remove("hidden");

        this.displayArea.innerHTML = `
            ${
                !books.length ? `
                    <div class="w-full h-[400px] border border-gray-500 rounded-xl flex flex-col gap-5 items-center justify-center mt-16">
                        <div>
                            <i class="fa-solid fa-book text-5xl"></i>
                        </div>
                        <h3 class="text-2xl text-center">No book found, add one above</h3>
                    </div>
                ` : `
                    <div class="my-16 border border-gray-400 rounded-xl overflow-auto">
                        <table class="border-collapse w-full">
                            <thead>
                                <tr class="border-b border-b-gray-400">
                                    <th class="text-left p-4">Title</th>
                                    <th class="text-left p-4">Author</th>
                                    <th class="text-left p-4">ISBN</th>
                                    <th class="text-left p-4">Category</th>
                                    <th class="text-left p-4">Total Copies</th>
                                    <th class="text-left p-4">Action</th>
                                </tr>
                            </thead>
                            <tbody class="book-list">
                            ${
                                books.map((book) => `
                                    <tr class="border-b border-b-gray-400" data-id="${book.id}">
                                        <td class="text-left p-4">${book.title}</td>
                                        <td class="text-left p-4">${book.author}</td>
                                        <td class="text-left p-4">${book.isbn}</td>
                                        <td class="text-left p-4">${book.category}</td>
                                        <td class="text-left p-4">${book.total_copies}</td>
                                        <td class="text-left p-4"><button class="dlt-btn p-3 px-5 bg-red-500 rounded-xl cursor-pointer">
                                            <i class="fa-solid fa-trash-can text-white"></i>
                                        </button></td>
                                    </tr>
                                `).join("")
                            }
                            </tbody>
                        </table>
                    </div>
                `
            }
        `
    }

    _initListeners() {
        this.container.addEventListener("click", (event) => {
            const addBtn = event.target.closest("#add-btn");
            if(!addBtn) return;
            this.onAddClick?.();
        });

        this.container.addEventListener("click", (event) => {
            const deleteButton = event.target.closest(".dlt-btn");
            if (!deleteButton) return;
            
            const row = event.target.closest("tr");
            const id = row?.dataset.id;
            if (id) this.onDeleteBook?.(id);
        });

        const searchForm = this.container.querySelector("#search-form");
        searchForm.addEventListener("submit", async (event) => {
            event.preventDefault();

            console.log("Submittin search form");
            const formData = new FormData(searchForm);
            const data = Object.fromEntries(formData);
            await this.onSearchBook(data.search);
        })

        this.container.querySelector("#clear-search-btn").addEventListener("click", (event) => {
            this.container.querySelector("#search-input").value = "";
            event.currentTarget.classList.add("hidden");
            this.onClearSearch();
        }, false)
    }

    openAddBookDialog() {
        // Public API for Controller to trigger dialog
        this.showAddBookDialog();
    }

    showAddBookDialog() {
        const backdrop = document.createElement("div");
        backdrop.classList.add("fixed", "inset-0", "z-30", "bg-gray-500/20", "backdrop-blur-xs");

        const dialog = document.createElement("div");
        dialog.classList.add("fixed", "w-full", "max-w-[450px]", "left-1/2", "top-1/2", "-translate-x-1/2", 
            "-translate-y-1/2", "z-40", "bg-white", "rounded-2xl", "ring", "ring-gray-500/10", "grid", "gap-5", "shadow-sm",);

        dialog.innerHTML = `
            <div class="flex flex-col p-8 py-5 border-b border-gray-400">
                <h2 class="text-xl font-bold">Create Book</h2>
            </div>
            <form id="add-book-form" novalidate autocomplete="off" class="p-8 space-y-6">
                <div class="flex flex-col gap-2">
                    <label for="title-input" class="text-sm font-semibold">Book Title</label>
                    <input id="title-input" name="title" type="text" class="p-2 border border-gray-500 rounded-xl focus:ring focus:ring-gray-900">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="author-input" class="text-sm font-semibold">Author</label>
                    <input id="author-input" name="author" type="text" class="p-2 border border-gray-500 rounded-xl focus:ring focus:ring-gray-900">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="isbn-input" class="text-sm font-semibold">ISBN No.</label>
                    <input id="isbn-input" name="isbn" type="number" class="p-2 border border-gray-500 rounded-xl focus:border-none focus:ring focus:ring-red-500">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="category-input" class="text-sm font-semibold">Category</label>
                    <input id="category-input" name="category" type="text" class="p-2 border border-gray-500 rounded-xl focus:border-none focus:ring focus:ring-red-500">
                </div>
                <div class="flex flex-col gap-2">
                    <label for="copies-input" class="text-sm font-semibold">Copies</label>
                    <input id="copies-input" name="copies" type="number" class="p-2 border border-gray-500 rounded-xl focus:ring focus:ring-gray-900">
                </div>

                <div class="flex gap-2 justify-end">
                    <input type="submit" value="Add Book" class="p-2 bg-primary rounded-full text-white text-center w-1/3">
                </div>
            </form>
            <button id="close-btn" class="absolute top-5 right-5 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x" aria-hidden="true"><path d="M18 6 6 18">
                </path><path d="m6 6 12 12"></path>
                </svg>
            </button>
        `

        this.container.append(backdrop);
        this.container.append(dialog);
        
        const form = dialog.querySelector("#add-book-form");
        const closeBtn = dialog.querySelector("#close-btn");

        const closeDialog = () => {
            backdrop.remove();
            dialog.remove();
            document.removeEventListener("keydown", onEsc);
        };

        const onEsc = (event) => {
            if (event.key === "Escape") closeDialog();
        };
        document.addEventListener("keydown", onEsc);

        backdrop.addEventListener("click", closeDialog);
        closeBtn.addEventListener("click", closeDialog);

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(form));
            // Basic validation
            if (!data.title || !data.author) return;
            const book = new Book(
                data.title,
                data.author,
                data.isbn,
                data.category,
                Number(data.copies || 0)
            );
            this.onAddBook?.(book);
            closeDialog();
        });
    }
}
