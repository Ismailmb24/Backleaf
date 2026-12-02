import { generateId } from "../lib/utils.js";

export class Loan {
    constructor(book_id, member_id, due_at, returned_at = null) {
        this.id = this.getId();
        this.book_id = book_id;
        this.member_id = member_id;
        this.borrowed_at = Date.now();
        this.due_at = due_at;
        this.returned_at = returned_at;
    }

    getId() {
        return generateId("LN");
    }
}

export class LoansModel {
    #loans;
    constructor(repository, libraryModel, membersModel) {
        this.repository = repository;
        this.libraryModel = libraryModel;
        this.membersModel = membersModel;
    }

    async init() {
        const data = await this.repository.load();
        const now = Date.now();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);

        this.#loans = data ?? [
            {id: 1, book_id: 3, member_id: 3, borrowed_at: now, due_at: tomorrow.getTime(), returned_at: null},
            {id: 2, book_id: 4, member_id: 4, borrowed_at: now, due_at: tomorrow.getTime(), returned_at: null},
            {id: 3, book_id: 5, member_id: 5, borrowed_at: now, due_at: tomorrow.getTime(), returned_at: null}
        ];

        this.enrichedLoans = await this.getEnrichedLoans();
    }

    static async create(repository, libraryModel, membersModel) {
        const loansModel = new LoansModel(repository, libraryModel, membersModel);
        await loansModel.init();

        return loansModel;
    }

    get loans() {
        return this.enrichedLoans;
    }

    async getEnrichedLoans() {
        const loans  = this.#loans;
        const books = this.libraryModel.books;
        const members = this.membersModel.members;

        const bookMap = new Map(books?.map(book => [book.id, book]));
        const memberMap = new Map(members?.map(member => [member.id, member]));

        const enrichedLoans = loans.map(loan => ({
            ...loan,
            book: bookMap.get(String(loan.book_id)) ?? null,
            member: memberMap.get(String(loan.member_id)) ?? null
        }));
        return enrichedLoans;
    }

    async _commit() {
        await this.repository.save(this.#loans);
        this.enrichedLoans = await this.getEnrichedLoans(); 
    }

    async addLoan(loan) {
        this.#loans.push(loan);
        await this._commit();
    }

    async markAsReturned(id) {
        const targetLoan = this.#loans.find((loan) => loan.id == id);
        if (!targetLoan) return;

        targetLoan.returned_at = Date.now();

        await this._commit();
    }

    async searchLoan(query) {
        const q = query.toString().toLowerCase();
        const searchResult = (await this.getEnrichedLoans())
        .filter((loan) =>
            loan.member?.full_name?.toString().toLowerCase().includes(q) ||
            loan.book?.title?.toString().toLowerCase().includes(q) ||
            String(loan.book?.isbn).toLowerCase().includes(q)
        );
        return searchResult;
    }
}