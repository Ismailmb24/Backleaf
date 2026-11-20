export class Router {
    constructor(routes) {
        this.routes = routes;
        this.contentView = document.querySelector("#content-view")

        this._initListener()
    }

    // Resolves paths and activates controllers
    handleRouteRender(path) {
        const routePath = path === "/" ? "/dashboard" : path;
        const render = this.routes[routePath] ?? this.routes["/404"];

        // Resolves paths and activates controllers
        Array.from(document.querySelectorAll("a[data-link]")).forEach(link => {
            link.setAttribute("data-status", link.getAttribute("href") === routePath);
        });

        render();
    }

    // Explicit programmatically targeted transition path
    navigate(path) {
        window.history.pushState({}, "", path);
        this.handleRouteRender(path);
    }

    // Set up listeners for the history lifecycle event states
    _initListener() {
        // 1. Intercept back/forward navigation operations
        window.addEventListener("popstate", () => this.handleRouteRender(window.location.pathname));

        // 2. Click delegation handler across navigation layout links
        document.addEventListener("click", (event) => {
            const link = event.target.closest("a[data-link]");

            if(!link) return;

            event.preventDefault();
            const url = new URL(link.href);

            if (url.origin !== window.location.origin) return;

            this.navigate(url.pathname)
        })
    }
}