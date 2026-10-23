export class DashboardController {
    constructor(view) {
        this.view = view;
    }

    init() {
        const container = document.querySelector("#content-view");
        this.view.render(container);
    }
}