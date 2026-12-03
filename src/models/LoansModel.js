import supabase from "../lib/supabase.js";

export class Loan {
    constructor(book_id, member_id, due_at, returned_at = null) {
        this.book_id = book_id;
        this.member_id = member_id;
        this.due_at = due_at;
        this.returned_at = returned_at;
    }
}

export class LoansModel {
    #loans;
    constructor(libraryModel, membersModel) {
        this.libraryModel = libraryModel;
        this.membersModel = membersModel;
    }

    async init() {
        const { data, error } = await supabase
            .from("loans")
            .select("*, books(*), members(*)")
            .order("borrowed_at", { ascending: false });

        if (error) throw error;
        this.#loans = data?.map(loan => ({
            ...loan,
            book: loan.books ?? null,
            member: loan.members ?? null
        })) ?? [];
    }

    static async create(libraryModel, membersModel) {
        const loansModel = new LoansModel(libraryModel, membersModel);
        await loansModel.init();
        return loansModel;
    }

    get loans() {
        return this.#loans;
    }

    async addLoan(loan) {
        const { data, error } = await supabase
            .from("loans")
            .insert({
                book_id: loan.book_id,
                member_id: loan.member_id,
                due_at: new Date(loan.due_at).toISOString()
            })
            .select("*, books(*), members(*)");

        if (error) throw error;
        this.#loans.unshift({
            ...data[0],
            book: data[0].books ?? null,
            member: data[0].members ?? null
        });
    }

    async markAsReturned(id) {
        const { error } = await supabase
            .from("loans")
            .update({ returned_at: new Date().toISOString() })
            .eq("id", id);

        if (error) throw error;

        const loanIndex = this.#loans.findIndex(loan => loan.id === id);
        if (loanIndex !== -1) {
            this.#loans[loanIndex].returned_at = new Date().toISOString();
        }
    }

    async searchLoan(query) {
        const q = query.toString().trim().toLowerCase();
        if (!q) {
            return this.#loans;
        }

        const { data, error } = await supabase
            .from("loans")
            .select("*, books(*), members(*)")
            .or(`books.title.ilike.%${q}%,members.full_name.ilike.%${q}%,books.isbn.ilike.%${q}%`)
            .order("borrowed_at", { ascending: false });

        if (error) throw error;
        return data?.map(loan => ({
            ...loan,
            book: loan.books ?? null,
            member: loan.members ?? null
        })) ?? [];
    }
}
