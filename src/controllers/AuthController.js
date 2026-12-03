import supabase from "../lib/supabase.js";

export class AuthController {
    constructor(loginView, forgotPasswordView, resetPasswordView) {
        this.loginView = loginView;
        this.forgotPasswordView = forgotPasswordView;
        this.resetPasswordView = resetPasswordView;

        //Set handlers to the views
        this.loginView.onLogin = this.handleLogin.bind(this);
        this.forgotPasswordView.onForgotPassword = this.forgotPassword.bind(this);
        this.resetPasswordView.onResetPassword = this.handleResetPassword.bind(this);
    }

    initLogin() {
        this.loginView.renderSkeleton();
        this.loginView._initEventListeners();
    }

    initForgotPassword() {
        this.forgotPasswordView.renderSkeleton();
        this.forgotPasswordView._initEventListeners();
    }

    initResetPassword() {
        this.resetPasswordView.renderSkeleton();
        this.resetPasswordView._initEventListeners();
    }
    
    async handleLogin(email, password) {
        try {
            const {data, error} = await supabase.auth.signInWithPassword({
                email,
                password
            });
            if(error) throw error;

            window.location.href = "/dashboard";
        } catch (error) {
            console.error("Login failed:", error);
            this.loginView.render(error.message);
        }
    }

    async forgotPassword(email) {
        try {
            const { data, error } = await supabase.auth.resetPasswordForEmail(email);
            if (error) throw error;
        } catch (error) {
            console.error("Forgot password failed:", error);
            this.forgotPasswordView.render("Failed to send password reset link. Please try again.");
        }
    }
     
    async handleResetPassword(newPassword) {
        try {
            const { data, error } = await supabase.auth.updateUser({password: newPassword})
            if (error) throw error;
            
            window.location.href = "/login";
        } catch (error) {
            console.error("Reset password failed:", error);
            this.resetPasswordView.render("Failed to reset password. Please try again.");
        }
    }

    async logout() {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            window.location.href = "/login";
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    async getSession() {
        try {
            const {data, error} = await supabase.auth.getSession();
            if (error) throw new Error("No active session");
            return data.session;
        } catch (error) {
            console.error("Get session failed:", error);
            return null;
        }
    }

    onUnauthenticated() {
        window.location.href = "/login";
    }
}