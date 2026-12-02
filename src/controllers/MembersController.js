import { Member } from "../models/MembersModel.js";

export class MembersController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // set handlers to the view
        this.view.onAddMember = this.handleAddMember.bind(this);
        this.view.onDeleteMember = this.handleArchiveMember.bind(this);
        this.view.onSearchMember = this.handleSearch.bind(this);
        this.view.onClearSearch = this.handleClearSearch.bind(this);
        this.view.onAddBtnClick = () => this.view.openAddMemberDialog();
    }

    init() {
        this.view.renderSkeleton();
        this.onMembersListChange();

        this.view._initListeners();
    }

    onMembersListChange(members = this.model.members) {
        const activeMembers = members.filter(member => !member.archived_at);
        this.view.render(activeMembers);
    }

    async handleAddMember(member) {
        // Basic validation
        if (!member.full_name || !member.email || !member.phone) 
            throw new Error("Missing required field");

        const newMember = new Member(member.full_name, member.email, member.phone);
        await this.model.addMember(newMember);
        this.onMembersListChange();
    }

    async handleArchiveMember(id) {
        await this.model.archiveMember(id);
        this.onMembersListChange();
    }

    async handleSearch(query) {
        const searchResult = await this.model.searchMember(query);
        this.onMembersListChange(searchResult);
    }
    
    handleClearSearch() {
        this.onMembersListChange();
    }
}