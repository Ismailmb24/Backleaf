export class MembersController {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        // set handlers to the view
        this.view.onAddMember = this.handleAddMember.bind(this);
        this.view.onDeleteMember = this.handleDeleteMember.bind(this);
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
        console.log("Members: ", members);
        this.view.render(members);
    }

    async handleAddMember(member) {
        await this.model.addMember(member);
        this.onMembersListChange();
    }

    async handleDeleteMember(id) {
        await this.model.removeMember(id);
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