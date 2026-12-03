import { BooksController } from "./controllers/BooksController.js";
import { DashboardController } from "./controllers/DashboardController.js";
import { LoansController } from "./controllers/LoansController.js";
import { MembersController } from "./controllers/MembersController.js";
import { initDrawer } from "./drawer.js";
import { LibraryModel } from "./models/LibraryModel.js";
import { LoansModel } from "./models/LoansModel.js";
import { MembersModel } from "./models/MembersModel.js";
import { Router } from "./router.js";
import { BooksView } from "./views/BooksView.js";
import { DashboardView } from "./views/DashboardView.js";
import { LoansView } from "./views/LoansView.js";
import { MembersView } from "./views/MembersView.js";
import { DashboardModel } from "./models/DashboardModel.js";
import "./components/metricCard.js";
import { AuthController } from "./controllers/AuthController.js";
import { LoginView } from "./views/LoginView.js";
import { ForgotPasswordView } from "./views/ForgotPasswordView.js";
import { ResetPasswordView } from "./views/ResetPasswordView.js";
import supabase from "./lib/supabase.js";

// Core State & Storage Initialization
let libraryStateModel, membersStateModel, loansStateModel, dashboardModel;
try {
    libraryStateModel = await LibraryModel.create();
    membersStateModel = await MembersModel.create();
    loansStateModel = await LoansModel.create(libraryStateModel, membersStateModel);
    dashboardModel = new DashboardModel(loansStateModel, libraryStateModel, membersStateModel);
} catch (error) {
    console.error("Failed to initialize app:", error);
    document.querySelector("#app").innerHTML = `
        <div class="max-w-7xl mx-auto pt-20 text-center">
            <h1 class="text-6xl font-bold text-primary">Something went wrong</h1>
            <p class="text-xl text-gray-600 mt-4">Unable to load data. Please try again later.</p>
            <button onclick="location.reload()" class="mt-8 inline-block px-6 py-3 bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors">
                Retry
            </button>
        </div>
    `;
    throw error;
}

// Controller/View Initialization
const dashboardController =
new DashboardController(dashboardModel, new DashboardView());

const booksController = 
new BooksController(libraryStateModel, new BooksView());

const membersController = 
new MembersController(membersStateModel, new MembersView());

const loansController = 
new LoansController(loansStateModel, new LoansView());
const authController = new AuthController(
    new LoginView(),
    new ForgotPasswordView(),
    new ResetPasswordView()
)

// Routing Configuration

// Routes guard function to check if the user is authenticated
const requireAuth = async (route) => {
    const session = await authController.getSession();
    if (!session) {
        authController.onUnauthenticated();
        return false; // Prevent navigation to the protected route
    }
    return true; // Allow navigation to the protected route
};

const routes = {
    "/dashboard": { guard: requireAuth, layout: "app", render: () => dashboardController.init() },
    "/books": { guard: requireAuth, layout: "app", render: () => booksController.init() },
    "/members": { guard: requireAuth, layout: "app", render: () => membersController.init() },
    "/loans": { guard: requireAuth, layout: "app", render: () => loansController.init() },
    "/404": { layout: "blank", render: () => {
        document.title = "404 - Library Management System";
        document.querySelector("#app").innerHTML = `
            <div class="max-w-7xl mx-auto pt-12 md:px-12 xl:px-5">
                <div class="text-center py-20">
                    <h1 class="text-6xl font-bold text-primary">404</h1>
                    <p class="text-xl text-gray-600 mt-4">Page not found</p>
                    <a href="/dashboard" class="mt-8 inline-block px-6 py-3 bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors">
                        Go to Dashboard
                    </a>
                </div>
            </div>
        `;
    }},
    "/login": { layout: "blank", render: () => authController.initLogin() },
    "/forgot-password": { layout: "blank", render: () => authController.initForgotPassword() },
    "/reset-password": { layout: "blank", render: () => authController.initResetPassword() },
};

// Initialize Router and handle the current route
const appRouter = new Router(routes);
appRouter.handleRouteRender(window.location.pathname);

// Initialize Drawer for mobile navigation and other UI components
initDrawer();

// Logout button functionality
const logoutButton = document.getElementById("logout-button");
if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            window.location.href = "/login";
        } catch (error) {
            console.error("Logout failed:", error);
        }
    });
}