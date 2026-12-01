export class ResetPasswordView {
    constructor(onResetPassword) {
        this.onResetPassword = onResetPassword;
        this.container = document.querySelector("#app");
    }

    renderSkeleton() {
        this.container.innerHTML = `
            <div class="flex items-center justify-center min-h-screen bg-gray-100">
                <div class="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
                    <h2 class="text-2xl font-bold text-center text-gray-800">Reset Password</h2>
                    <p id="error-message" class="text-red-500 text-center"></p>
                    <form id="reset-password-form" class="space-y-4">
                        <div>
                            <label for="new-password" class="block text-sm font-medium text-gray-700">New Password</label>
                            <input type="password" id="new-password" name="new-password" required class="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring focus:ring-indigo-200">
                        </div>
                        <div>
                            <label for="confirm-password" class="block text-sm font-medium text-gray-700">Confirm Password</label>
                            <input type="password" id="confirm-password" name="confirm-password" required class="w-full px-3 py-2 mt-1 border rounded-md focus:outline-none focus:ring focus:ring-indigo-200">
                            <p id="password-match-message" class="text-sm text-gray-500 mt-1 hidden">Please make sure both passwords match.</p>
                        </div>
                        <button type="submit" class="w-full px-4 py-2 text-white bg-accent rounded-md hover:bg-accent/90 focus:outline-none focus:ring focus:ring-indigo-200">Reset Password</button>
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
        const resetPasswordForm = document.querySelector("#reset-password-form");
        resetPasswordForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            const formData = new FormData(resetPasswordForm);
            const data = Object.fromEntries(formData.entries());

            if (data["new-password"] !== data["confirm-password"]) {
                const passwordMatchMessage = document.querySelector("#password-match-message");
                passwordMatchMessage.classList.remove("hidden");
                return;
            }

            await this.onResetPassword(data["new-password"]);
        });
    }
}