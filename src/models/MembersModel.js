import supabase from "../lib/supabase.js";

export class Member {
    constructor(full_name, email, phone) {
        this.full_name = full_name;
        this.email = email;
        this.phone = phone;
    }
}

export class MembersModel {
    #members;

    constructor() {
    }

    async init() {
        const { data, error } = await supabase
            .from("members")
            .select()
            .is("archived_at", null)
            .order("created_at", { ascending: false });

        if (error) throw error;
        this.#members = data ?? [];
    }

    static async create() {
        const membersModel = new MembersModel();
        await membersModel.init();
        return membersModel;
    }

    get members() {
        return this.#members;
    }

    async addMember(member) {
        const { data, error } = await supabase
            .from("members")
            .insert(member)
            .select();

        if (error) throw error;
        this.#members.unshift(data[0]);
    }

    async archiveMember(id) {
        const { data, error } = await supabase
            .from("members")
            .update({ archived_at: new Date().toISOString() })
            .eq("id", id)
            .select();

        if (error) throw error;

        const memberIndex = this.#members.findIndex(member => member.id === id);
        if (memberIndex !== -1) {
            this.#members[memberIndex].archived_at = data[0].archived_at;
        }
    }

    async searchMember(query) {
        const { data, error } = await supabase
            .from("members")
            .select()
            .is("archived_at", null)
            .ilike("full_name", `%${query}%`);

        if (error) throw error;
        return data;
    }
}
