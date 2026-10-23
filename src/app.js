import { BooksController } from "./controllers/BooksController.js";
import { DashboardController } from "./controllers/DashboardController.js";
import { LoansController } from "./controllers/LoansView.js";
import { MembersController } from "./controllers/MembersController.js";
import { initDrawer } from "./drawer.js";
import { Router } from "./router.js";
import { BooksView } from "./views/BooksView.js";
import { DashboardView } from "./views/DashboardView.js";
import { LoansView } from "./views/LoarnsView.js";
import { MembersView } from "./views/MembersView.js";


const dashboardController = new DashboardController(new DashboardView());
const booksController = new BooksController(new BooksView());
const membersController = new MembersController(new MembersView());
const loansController = new LoansController(new LoansView());

const routes = {
    "/dashboard": () => dashboardController.init(),
    "/books": () => booksController.init(),
    "/members": () => membersController.init(),
    "/loans": () => loansController.init(),
    "/404": () => loansController.init(),
}

initDrawer();

const appRouter = new Router(routes);
appRouter.handleRouteRender(window.location.pathname);