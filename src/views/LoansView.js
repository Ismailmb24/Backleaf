import { createIcons, Plus, RotateCcw, Search } from "lucide";
import { debounce } from "../lib/utils.js";

export class LoansView {
    constructor({onAddLoan, onMarkAsReturned, onSearchLoan, onClearSearch, onAddBtnClick} = {}) {
        this.onAddLoan = onAddLoan;
        this.onMarkAsReturned = onMarkAsReturned;
        this.onSearchLoan = onSearchLoan;
        this.onClearSearch = onClearSearch;
        this.onAddBtnClick = onAddBtnClick;

        this.container = document.getElementById("app");
        this.displayArea = null;
    }

    renderSkeleton() {
        document.title = "Loans - Library Management System";
        this.container.innerHTML = `
            <div class="max-w-7xl mx-auto pt-12 md:px-12 xl:px-5">
                <div class="flex items-center justify-between">
                    <h2 class="text-5xl font-semibold">Loans</h2>
                    <button id="add-btn" class="p-3 px-5 rounded-full bg-accent hover:*:font-bold *:text-white inline-flex gap-3 items-center cursor-pointer">
                        <i data-lucide="Plus"></i>
                        <span>Add Loan</span>
                    </button>
                </div>

                <div id="metric-cards" class="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16"></div>
                
                <form action="#" novalidate autocomplete="off" id="search-form">
                    <div class="w-full border border-gray-400 rounded-[20px] p-5 mt-16 flex items-center gap-10 shadow-md bg-white">
                        <div class="relative w-full">
                            <input type="text" name="search" id="search-input" class="w-full p-3 px-5 pr-16 border border-gray-400 rounded-full" placeholder="Search member" />
                            <button type="button" id="clear-search-btn" class="bg-white rounded-full w-7 h-7 text-center absolute top-3 right-7 cursor-pointer hidden"><i data-lucide="X"></i></button>
                        </div>
                        <button class="bg-accent rounded-full p-3 md:px-7 inline-flex gap-2 items-center">
                            <i data-lucide="Search" class="text-white"></i>
                            <span class="text-white hidden md:inline">Search</span>
                        </button>
                    </div>
                </form>
                    
                <div id="display-base"></div>
            </div>
        `;
        this.displayArea = document.querySelector("#display-base");
        createIcons({
            icons: {
                Plus,
                Search,
                RotateCcw
            }
        });
    }

    render(loans, totalLoans = 0, activeLoans = 0, overdueLoans = 0) {
        // Render metric cards
        const metricCardsContainer = this.container.querySelector("#metric-cards");
        
        metricCardsContainer.innerHTML = `
            <metric-card card-title="Total Loans" value="${totalLoans}" label="All loans" icon="book" variant="dark"></metric-card>
            <metric-card card-title="Active Loans" value="${activeLoans}" label="Not returned" icon="book-open"></metric-card>
            <metric-card card-title="Overdue Loans" value="${overdueLoans}" label="Past due date" icon="clock"></metric-card>
        `;

        // Show clear search button when search input got value;
        const searchInput = this.container.querySelector("#search-input");
        const clearSearchBtn = this.container.querySelector("#clear-search-btn");
        if (searchInput.value) clearSearchBtn.classList.remove("hidden");

        this.displayArea.innerHTML = `
            ${
                !loans.length ? `
                    <div class="w-full h-[400px] border border-gray-500 rounded-xl flex flex-col gap-5 items-center justify-center mt-16">
                        <div>
                            <i data-lucide="Book" class="w-10 h-10"></i>
                        </div>
                        <h3 class="text-2xl text-center">No loan found, add one above</h3>
                    </div>
                ` : `
                    <div class="my-16 border border-gray-400 rounded-[20px] overflow-auto bg-white">
                        <table class="border-collapse w-full">
                            <thead>
                                <tr class="px-5">
                                    <th class="text-left p-4 py-6">Date</th>
                                    <th class="text-left p-4 py-6">Member</th>
                                    <th class="text-left p-4 py-6">Book</th>
                                    <th class="text-left p-4 py-6">Due Date</th>
                                    <th class="text-left p-4 py-6">Status</th>
                                    <th class="text-left p-4 py-6">Action</th>
                                </tr>
                            </thead>
                            <tbody class="member-list">
                            ${
                                loans.map((laon, index) => `
                                    <tr class="${((index + 1) % 2) !== 0 ? "bg-[#F9F9F9]" : ""}" data-id="${laon.id}">
                                        <td class="text-left p-4 py-6">${new Date(laon.borrowed_at).toLocaleDateString()}</td>
                                        <td class="text-left p-4 py-6">${laon.member?.full_name || "Unknown Member"}</td>
                                        <td class="text-left p-4 py-6">${laon.book?.title || "Unknown Book"}</td>
                                        <td class="text-left p-4 py-6">${new Date(laon.due_at).toLocaleDateString()}</td>
                                        <td class="text-left p-4 py-6">${
                                            laon.returned_at ? "Returned" : 
                                            new Date(laon.due_at).getTime() < Date.now() ? "Over Due" : "Not Returned"
                                        }</td>
                                        <td class="text-left p-4 py-6">${
                                            laon.returned_at ? "" : `
                                            <button class="rtn-btn rounded-xl cursor-pointer">
                                                <i data-lucide="RotateCcw" class="text-green-500"></i>
                                            </button>
                                            `
                                        }</td>
                                    </tr>
                                `).join("")
                            }
                            </tbody>
                        </table>
                    </div>
                `
            }
        `;
        createIcons({
            icons: {
                Plus,
                Search,
                RotateCcw
            }
        });
    }

    _initListeners() {
        // Add loan button click event
        const addLoanBtn = this.container.querySelector("#add-btn");
        addLoanBtn.addEventListener("click", (event) => {
            this.onAddBtnClick?.();
        });

        // Mark as returned button click event
        this.displayArea
        .addEventListener("click", async (event) => {
            const markAsReturnedButton = event.target.closest(".rtn-btn");
            if (!markAsReturnedButton) return;
            
            const row = event.target.closest("tr");
            const id = row?.dataset.id;
            if (id) await this.onMarkAsReturned?.(id);
        });

        // Search form submit event
        const searchForm = this.container.querySelector("#search-form");
        searchForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(searchForm).entries());
            await this.onSearchLoan(data.search);
        })

        // Clear search button click event
        this.container.querySelector("#clear-search-btn")
        .addEventListener("click", (event) => {
            this.container.querySelector("#search-input").value = "";
            this.onClearSearch?.();
        });
    }

    openAddLoanDialog(members = [], books = []) {
        // Public API for Controller to trigger dialog
        this.showAddLoanDialog(members, books);
    }

    showAddLoanDialog(members = [], books = []) {
        const backdrop = document.createElement("div");
        backdrop.classList.add("fixed", "inset-0", "z-30", "bg-gray-500/20", "backdrop-blur-xs");

        const dialog = document.createElement("div");
        dialog.classList.add("fixed", "w-full", "max-w-[450px]", "left-1/2", "top-1/2", "-translate-x-1/2", 
            "-translate-y-1/2", "z-40", "bg-white", "rounded-2xl", "ring", "ring-gray-500/10", "grid", "gap-5", "shadow-sm",);
        
        dialog.innerHTML = `
            <div class="flex flex-col p-8 py-5 border-b border-gray-400">
                <h2 class="text-xl font-bold">Create Loan</h2>
            </div>
            <form id="add-loan-form" novalidate autocomplete="off" class="p-8 space-y-6">
                <div class="flex flex-col gap-2 relative autocomplete-wrapper">
                    <label for="member-input" class="text-sm font-semibold">Member</label>
                    <input id="member-input" name="member_search" type="text" placeholder="Search by name or email"
                        class="p-2 border border-gray-500 rounded-xl focus:ring focus:ring-gray-900">
                    <input type="hidden" name="member_id">
                    <ul id="member-suggestions" class="hidden absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-auto bg-white border border-gray-400 rounded-xl shadow-md"></ul>
                    <p class="field-error text-sm text-red-500 hidden"></p>
                </div>

                <div class="flex flex-col gap-2 relative autocomplete-wrapper">
                    <label for="book-input" class="text-sm font-semibold">Book</label>
                    <input id="book-input" name="book_search" type="text" placeholder="Search by title or ISBN"
                        class="p-2 border border-gray-500 rounded-xl focus:ring focus:ring-gray-900">
                    <input type="hidden" name="book_id">
                    <ul id="book-suggestions" class="hidden absolute left-0 right-0 top-full z-10 mt-1 max-h-48 overflow-auto bg-white border border-gray-400 rounded-xl shadow-md"></ul>
                    <p class="field-error text-sm text-red-500 hidden"></p>
                </div>

                <div class="flex flex-col gap-2">
                    <label for="due-input" class="text-sm font-semibold">Due Date</label>
                    <input id="due-input" name="due_at" type="date" class="p-2 border border-gray-500 rounded-xl focus:ring focus:ring-gray-900">
                    <p class="field-error text-sm text-red-500 hidden"></p>
                </div>

                <div class="flex gap-2 justify-end">
                    <input type="submit" value="Add Loan" class="p-2 bg-accent rounded-full text-white text-center w-1/3 cursor-pointer">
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
        
        const form = dialog.querySelector("#add-loan-form");
        const closeBtn = dialog.querySelector("#close-btn");
        const memberInput = form.querySelector("#member-input");
        const bookInput = form.querySelector("#book-input");
        const dueInput = form.querySelector("#due-input");

        const setFieldError = (input, message) => {
            const errorEl = input.closest("div").querySelector(".field-error");
            if (message) {
                input.classList.add("border-red-500");
                errorEl.textContent = message;
                errorEl.classList.remove("hidden");
            } else {
                input.classList.remove("border-red-500");
                errorEl.textContent = "";
                errorEl.classList.add("hidden");
            }
        };

        [memberInput, bookInput, dueInput].forEach((input) =>
            input.addEventListener("input", () => setFieldError(input, null))
        );

        const defaultDue = new Date();
        defaultDue.setDate(defaultDue.getDate() + 14);
        dueInput.value = `${defaultDue.getFullYear()}-${String(defaultDue.getMonth() + 1).padStart(2, "0")}-${String(defaultDue.getDate()).padStart(2, "0")}`;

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

        // Searchable autocomplete for members (match on full_name and email)
        const memberClose = this._attachAutocomplete({
            input: memberInput,
            hiddenInput: form.querySelector("input[name='member_id']"),
            listEl: form.querySelector("#member-suggestions"),
            items: members,
            getLabel: (member) => `${member.full_name} • ${member.email}`,
            matches: (member, query) =>
                member.full_name?.toLowerCase().includes(query) ||
                member.email?.toLowerCase().includes(query)
        });

        // Searchable autocomplete for books (match on title and isbn)
        const bookClose = this._attachAutocomplete({
            input: bookInput,
            hiddenInput: form.querySelector("input[name='book_id']"),
            listEl: form.querySelector("#book-suggestions"),
            items: books,
            getLabel: (book) => `${book.title} – ${book.author}`,
            matches: (book, query) =>
                book.title?.toLowerCase().includes(query) ||
                String(book.isbn).includes(query),
            getMeta: (book) => `${book.available_copies ?? book.total_copies}/${book.total_copies} available`,
            isDisabled: (book) => (book.available_copies ?? book.total_copies) <= 0
        });

        // Close suggestion lists when clicking outside the autocomplete fields
        dialog.addEventListener("click", (event) => {
            if (!event.target.closest(".autocomplete-wrapper")) {
                memberClose();
                bookClose();
            }
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(form));

            const fieldChecks = [
                { input: memberInput, valid: !!data.member_id, message: "Select a member from the list" },
                { input: bookInput, valid: !!data.book_id, message: "Select an available book from the list" },
                { input: dueInput, valid: !!data.due_at, message: "Choose a due date" }
            ];

            const isValid = fieldChecks
                .map(({ input, valid, message }) => {
                    setFieldError(input, valid ? null : message);
                    return valid;
                })
                .every(Boolean);

            if (!isValid) return;

            this.onAddLoan?.({
                member_id: data.member_id,
                book_id: data.book_id,
                due_at: new Date(data.due_at).getTime()
            });
            closeDialog();
        });
    }

    _attachAutocomplete({ input, hiddenInput, listEl, items, getLabel, matches, getMeta = null, isDisabled = null }) {
        const MAX_RESULTS = 8;
        let activeIndex = -1;

        const closeList = () => {
            listEl.classList.add("hidden");
            listEl.innerHTML = "";
            activeIndex = -1;
        };

        const selectSuggestion = (li) => {
            const selected = items.find((item) => String(item.id) === li.dataset.id);
            if (!selected || isDisabled?.(selected)) return;
            input.value = getLabel(selected);
            hiddenInput.value = selected.id;
            closeList();
        };

        const renderList = (results) => {
            listEl.innerHTML = results.length
                ? results.map((item, i) => `
                    <li data-id="${item.id}"
                        class="flex items-center justify-between gap-2 p-2 text-sm cursor-pointer hover:bg-gray-100 ${i === activeIndex ? "bg-gray-100" : ""} ${isDisabled?.(item) ? "opacity-50 cursor-not-allowed" : ""}">
                        <span>${getLabel(item)}</span>
                        ${getMeta ? `<span class="text-xs text-gray-500 whitespace-nowrap">${getMeta(item)}</span>` : ""}
                    </li>
                `).join("")
                : `<li class="p-2 text-sm text-gray-500">No matches found</li>`;
            listEl.classList.remove("hidden");
        };

        const filter = debounce(() => {
            const query = input.value.trim().toLowerCase();
            hiddenInput.value = "";
            if (!query) { closeList(); return; }
            const results = items.filter((item) => matches(item, query)).slice(0, MAX_RESULTS);
            activeIndex = -1;
            renderList(results);
        }, 500);

        input.addEventListener("input", filter);

        listEl.addEventListener("mousedown", (event) => {
            event.preventDefault();
            const li = event.target.closest("li[data-id]");
            if (li) selectSuggestion(li);
        });

        input.addEventListener("keydown", (event) => {
            const options = [...listEl.querySelectorAll("li[data-id]")];

            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                if (!options.length) return;
                activeIndex = event.key === "ArrowDown"
                    ? (activeIndex + 1) % options.length
                    : (activeIndex - 1 + options.length) % options.length;
                options.forEach((el, i) => el.classList.toggle("bg-gray-100", i === activeIndex));
            } else if (event.key === "Enter" && !listEl.classList.contains("hidden")) {
                event.preventDefault();
                if (activeIndex >= 0 && options[activeIndex]) {
                    selectSuggestion(options[activeIndex]);
                }
            } else if (event.key === "Escape" && !listEl.classList.contains("hidden")) {
                event.stopPropagation();
                closeList();
            }
        });

        return closeList;
    }
}