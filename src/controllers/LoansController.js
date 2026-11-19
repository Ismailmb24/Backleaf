import { Loan } from "../models/LoansModel.js";

export class LoansController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // set handlers to the view
        this.view.onAddLoan = this.handleAddLoan.bind(this);
        this.view.onMarkAsReturned = this.handleMarkAsReturned.bind(this);
        this.view.onSearchLoan = this.handleSearch.bind(this);
        this.view.onClearSearch = this.handleClearSearch.bind(this);
        this.view.onAddBtnClick = () => {
            const activeLoans = this.model.loans.filter((loan) => !loan.returned_at);
            const activeLoanCounts = new Map();
            for (const loan of activeLoans) {
                const key = String(loan.book_id);
                activeLoanCounts.set(key, (activeLoanCounts.get(key) || 0) + 1);
            }

            const booksWithAvailability = this.model.libraryModel.books.map((book) => ({
                ...book,
                available_copies: book.total_copies - (activeLoanCounts.get(String(book.id)) || 0)
            }));

            this.view.openAddLoanDialog(this.model.membersModel.members, booksWithAvailability);
        };

    }

    init() {
        this.view.renderSkeleton();
        this.onLoansListChanged();

        this.view._initListeners();
    }

    onLoansListChanged(loans = this.model.loans) {
        const totalLoans = loans.length;
        const activeLoans = loans.filter((loan) => !loan.returned_at).length;
        const overdueLoans = loans.filter((loan) => !loan.returned_at && loan.due_at < Date.now()).length;
        this.view.render(loans, totalLoans, activeLoans, overdueLoans);
    }

    async handleAddLoan(loan) {
        // Basic validation
        if (!loan.book_id || !loan.member_id || !loan.due_at) 
            throw new Error("Missing required field");

        const newLoan = new Loan(loan.book_id, loan.member_id, loan.due_at);
        await this.model.addLoan(newLoan);
        this.onLoansListChanged();
    }

    async handleMarkAsReturned(id) {
        await this.model.markAsReturned(id);
        this.onLoansListChanged();
    }
    
    async handleSearch(query) {
        const searchResult = await this.model.searchLoan(query);
        console.log("Search Result: ", searchResult);
        this.onLoansListChanged(searchResult);
    }

    handleClearSearch() {
        this.onLoansListChanged();
    }
}