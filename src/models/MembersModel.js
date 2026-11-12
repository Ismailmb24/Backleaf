import { generateId } from "../utils.js";

export class Member {
    constructor(full_name, email, phone) {
        this.id = this.getId();
        this.full_name = full_name;
        this.email = email;
        this.phone = phone;
        this.createdAt = Date.now();
    }

    getId () {
        return generateId("MEM");
    }
}

export class MembersModel {
    #members;
    constructor(repository) {
        this.repository = repository;
    }

    async init() {
        const data = await this.repository.load();
        this.#members = data ?? [
            { id: "1", full_name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', createdAt: Date.now() },
            { id: "2", full_name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210', createdAt: Date.now() },
            { id: "3", full_name: 'Alice Johnson', email: 'alice@example.com', phone: '555-123-4567', createdAt: Date.now() },
            { id: "4", full_name: 'Bob Brown', email: 'bob@example.com', phone: '555-987-6543', createdAt: Date.now() },
            { id: "5", full_name: 'Charlie Davis', email: 'charlie@example.com', phone: '555-555-5555', createdAt: Date.now() },
        ];
        console.log("Model members: ", this.#members);
    }

    static async create(repository) {
        const membersModel = new MembersModel(repository);
        await membersModel.init();

        return membersModel;
    }

    get members() {
        return this.#members;
    }

    async _commit() {
        await this.repository.save(this.#members);
    }

    async addMember(member) {
        const newMember = new Member(member.full_name, member.email, member.phone);
        this.#members.push(newMember);
        this._commit();
    }

    async removeMember(id) {
        this.#members = this.#members.filter((member) => member.id !== id);
        this._commit();
    }

    async searchMember(query) {
        const searchResult = this.#members.filter((member) => member.full_name.toLowerCase().includes(query.toLowerCase()));
        return searchResult.length ? searchResult : null;
    }
}