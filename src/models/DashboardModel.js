export class DashboardModel {
    constructor(loansModel, libraryModel, membersModel) {
        this.loansModel = loansModel;
        this.libraryModel = libraryModel;
        this.membersModel = membersModel;
    }

    get totalLoans() {
        return this.loansModel.loans.length;
    }

    get activeLoans() {
        return this.loansModel.loans.filter((loan) => !loan.returned_at).length;
    }

    get overdueLoans() {
        return this.loansModel.loans.filter((loan) => !loan.returned_at && loan.due_at < Date.now()).length;
    }

    get totalBooks() {
        return this.libraryModel.books.length;
    }

    get totalMembers() {
        return this.membersModel.members.length;
    }

    get recentLoans() {
        return this.loansModel.loans
            .filter((loan) => !loan.returned_at)
            .sort((a, b) => b.borrowed_at - a.borrowed_at)
            .slice(0, 5);
    }

    get overdueLoansList() {
        const overdueLoans = this.loansModel.loans.filter((loan) => !loan.returned_at && loan.due_at < Date.now());
        overdueLoans.sort((a, b) => a.due_at - b.due_at).slice(0, 5);

        return overdueLoans;
    }

    get recentBooks() {
        return this.libraryModel.books
            .sort((a, b) => b.added_at - a.added_at)
            .slice(0, 5);
    }
}