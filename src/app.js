import { BooksController } from "./controllers/BooksController.js";
import { DashboardController } from "./controllers/DashboardController.js";
import { LoansController } from "./controllers/LoansController.js";
import { MembersController } from "./controllers/MembersController.js";
import { initDrawer } from "./drawer.js";
import { LibraryModel } from "./models/LibraryModel.js";
import { LoansModel } from "./models/LoansModel.js";
import { MembersModel } from "./models/MembersModel.js";
import { Repository } from "./repository.js";
import { Router } from "./router.js";
import { BooksView } from "./views/BooksView.js";
import { DashboardView } from "./views/DashboardView.js";
import { LoansView } from "./views/LoarnsView.js";
import { MembersView } from "./views/MembersView.js";
import { DashboardModel } from "./models/DashboardModel.js";
import "./components/metricCard.js";

// Core State & Storage Initialization
const libraryRepository = new Repository("books");
const libraryStateModel = await LibraryModel.create(libraryRepository);

const membersRepository = new Repository("members");
const membersStateModel = await MembersModel.create(membersRepository);

const loanRepository = new Repository("loans");
const loansStateModel = await LoansModel.create(loanRepository, libraryStateModel, membersStateModel);

const dashboardModel = new DashboardModel(loansStateModel, libraryStateModel, membersStateModel);

// Controller/View Initialization
const dashboardController = new DashboardController(dashboardModel, new DashboardView());
const booksController = new BooksController(libraryStateModel, new BooksView());
const membersController = new MembersController(membersStateModel, new MembersView());
const loansController = new LoansController(loansStateModel, new LoansView());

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