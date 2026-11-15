export class DashboardController {
    constructor(view) {
        this.view = view;
    }

    init() {
        const container = document.querySelector("#app");
        this.view.render(container);
    }
}