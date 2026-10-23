export function initDrawer() {
    const sidebar = document.querySelector("#app-sidebar");
    const toggle = document.querySelector("#menu-toggle");
    const backdrop = document.querySelector("#drawer-backdrop");
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    if (!sidebar || !toggle || !backdrop) return;

    let isOpen = false;

    const isDesktop = () => desktopQuery.matches;

    const setOpen = (open) => {
        const nextOpen = open && !isDesktop();
        isOpen = nextOpen;

        sidebar.dataset.open = String(nextOpen);
        backdrop.dataset.open = String(nextOpen);
        toggle.setAttribute("aria-expanded", String(nextOpen));
        toggle.setAttribute("aria-label", nextOpen ? "Close navigation menu" : "Open navigation menu");

        if (isDesktop()) {
            sidebar.removeAttribute("aria-hidden");
            sidebar.inert = false;
            document.body.style.overflow = "";
            return;
        }

        sidebar.setAttribute("aria-hidden", String(!nextOpen));
        sidebar.inert = !nextOpen;
        document.body.style.overflow = nextOpen ? "hidden" : "";

        if (nextOpen) {
            sidebar.querySelector("a[data-link]")?.focus();
        } else if (sidebar.contains(document.activeElement)) {
            toggle.focus();
        }
    };

    toggle.addEventListener("click", () => setOpen(!isOpen));
    backdrop.addEventListener("click", () => setOpen(false));

    sidebar.addEventListener("click", (event) => {
        if (event.target.closest("a[data-link]")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isOpen) setOpen(false);
    });

    desktopQuery.addEventListener("change", () => setOpen(false));
    window.addEventListener("popstate", () => setOpen(false));

    setOpen(false);
}
