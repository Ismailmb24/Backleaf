export class LoginView {
    constructor(onLogin) {
        this.onLogin = onLogin;
        this.container = document.querySelector("#app");
    }

    renderSkeleton() {
        this.container.innerHTML = `
            <div class="flex items-center justify-center min-h-screen bg-gray-100">
                <div class="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
                    <h2 class="text-2xl font-bold text-center text-gray-800">Login</h2>
                    <p id="error-message" class="text-red-500 text-center"></p>

                    <form id="login-form" class="space-y-4">
                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" id="email" name="email" required class="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring focus:ring-indigo-200">
                        </div>
                        <div>
                            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
                            <input type="password" id="password" name="password" required class="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring focus:ring-indigo-200">
                            <div class="text-right mt-1">
                                <a href="/forgot-password" class="text-sm hover:underline">Forgot Password?</a>
                            </div>
                        </div>

                        <button type="submit" class="w-full px-4 py-2 text-white bg-accent rounded-md hover:bg-accent/90 focus:outline-none focus:ring focus:ring-indigo-200">Login</button>
                    </form>
                </div>
            </div>
        `;
    }

    render(errorMessage = "") {
        const errorMessageElement = document.querySelector("#error-message");
        if (errorMessageElement) {
            errorMessageElement.textContent = errorMessage;
        }
    }

    _initEventListeners() {
        const loginForm = document.querySelector("#login-form");
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const formData = new FormData(loginForm);
            const data = Object.fromEntries(formData.entries());

            await this.onLogin(data.email, data.password);
        });
    }
}