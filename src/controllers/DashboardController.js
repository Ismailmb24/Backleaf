export class DashboardController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
    }

    init() {
        this.updateDashboardStats();
    }

    updateDashboardStats() {
        const activeLoans = this.model.activeLoans;
        const overdueLoans = this.model.overdueLoans;
        const totalBooks = this.model.totalBooks;
        const totalMembers = this.model.totalMembers;
        const overdueLoansList = this.model.overdueLoansList;
        const recentBooks = this.model.recentBooks;
        const recentLoans = this.model.recentLoans;

        this.view.render(
            totalBooks,
            totalMembers,
            activeLoans,
            overdueLoans, 
            overdueLoansList, 
            recentBooks,
            recentLoans
        );
    }
}