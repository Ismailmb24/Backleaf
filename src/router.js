export class Router {
    constructor(routes) {
        this.routes = routes;
        this.contentView = document.querySelector("#content-view")

        this._initListener()
    }

    // Resolves paths and activates controllers
    handleRouteRender(path) {
        const routePath = path === "/" ? "/dashboard" : path;
        console.log("Render: ", this.routes[routePath]?.render);
        const render = this.routes[routePath]?.render ?? this.routes["/404"].render;
        const layout = this.routes[routePath]?.layout ?? this.routes["/404"].layout;
        // Check for route guard and execute it if present
        if(this.routes[routePath]?.guard && !this.routes[routePath].guard()) return;

        // Apply the layout
        this._applyLayout(layout);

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

    // Hide app layout on independent routes like login, reset-password
    _applyLayout(layout) {
        const sideBar = document.querySelector("#app-sidebar");
        const header = document.querySelector("#header");

        if (layout === "blank") {
            sideBar.classList.add("hidden");
            header.classList.add("hidden");
        } else {
            sideBar.classList.remove("hidden");
            header.classList.remove("hidden");
        }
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