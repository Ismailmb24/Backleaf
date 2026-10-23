// const routes = {
//     "/dashboard": () => "<h1>Dashboard Page</h1>",
//     "/books": () => "<h1>Books Page</h1>",
//     "/members": () => "<h1>Members Page</h1>",
//     "/loans": () => "<h1>Loans Page</h1>",
//     "/404": () => "<h1>Page not found</h1>",
// }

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

// function renderCurrentRoute() {
//     const path = window.location.pathname;
//     const routePath = path === "/" ? "/dashboard" : path;
//     const render = routes[routePath] ?? routes["/404"];

//     document.querySelector("#content-view").innerHTML = render();
// }

// export function navigate(url) {
//     history.pushState({}, "", url);
//     renderCurrentRoute();
// }

// export function initRouter() {
//     document.addEventListener("click", (event) => {
//         const link = event.target.closest("a[data-link]");

//         if (!link) return;

//          // Preserve browser behavior for modified clicks and non-primary clicks.
//         if (
//         event.button !== 0 ||
//         event.metaKey ||
//         event.ctrlKey ||
//         event.shiftKey ||
//         event.altKey
//         ) {
//         return;
//         }

//         // Only intercept same-origin links.
//         const url = new URL(link.href);

//         if (url.origin !== window.location.origin) return;

//         event.preventDefault()
//         navigate(url.pathname + url.search + url.hash);
//     })

//     window.addEventListener("popstate", renderCurrentRoute);
    
//     // Render the correct screen on initial load.
//     renderCurrentRoute();
// }