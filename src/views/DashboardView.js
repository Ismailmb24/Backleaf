import { createIcons, Clock, Book, HandCoins, Users } from "lucide";

export class DashboardView {
    constructor() {
        this.container = document.querySelector("#app");
    }
    render(
        totalBook,
        totalMember,
        activeLoan,
        overdueLoan,
        overdueLoansList,
        recentBooks,
        recentLoans
    ) {
        document.title = "Dashboard - Library Management System";
        this.container.innerHTML = `
            <div class="max-w-7xl mx-auto pt-12 pb-12 md:px-12 xl:px-5">
                <div class="flex items-center justify-between">
                    <h2 class="text-5xl font-semibold">Dashboard</h2>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                    <metric-card card-title="Total Books" value="${totalBook}" label="All books" icon="book" variant="dark"></metric-card>
                    <metric-card card-title="Total Members" value="${totalMember}" label="All members" icon="users"></metric-card>
                    <metric-card card-title="Active Loans" value="${activeLoan}" label="Not returned" icon="hand-coins"></metric-card>
                    <metric-card card-title="Overdue Loans" value="${overdueLoan}" label="Past due date" icon="clock" icon-color="#FF5E32"></metric-card>
                </div>

                <div class="w-full grid lg:grid-cols-3 gap-5 lg:items-start mt-16">
                    <div class="lg:col-span-2 min-h-120 flex flex-col gap-5 bg-white p-5 rounded-[20px] overflow-auto">
                        <h2 class="text-3xl font-bold">Overdue Loans</h2>
                        ${
                            overdueLoansList.length === 0 ? `
                                <div class="w-full flex-1 flex flex-col gap-10 justify-center items-center">
                                    <i data-lucide="clock" class="w-32 h-32"></i>
                                    <h3 class="text-lg text-[#6b7280]">Overdue Loan Empty</h3>
                                </div>
                            ` :
                            `<table class="border-collapse w-full">
                                <thead>
                                    <tr>
                                        <td class="text-left p-4 px-2">Date</td>
                                        <td class="text-left p-4 px-2">Member</td>
                                        <td class="text-left p-4 px-2">Book</td>
                                        <td class="text-left p-4 px-2">Due Date</td>
                                    </tr>
                                </thead>
                                <tbody id="overdue-loans-list">
                                    ${overdueLoansList.map((loan, index) => `
                                        <tr class="${((index + 1) % 2) !== 0 ? "bg-[#F9F9F9]" : ""}">
                                            <td class="text-left p-4 px-2">${new Date(loan.borrowed_at).toLocaleDateString()}</td>
                                            <td class="text-left p-4 px-2">${loan.member.full_name}</td>
                                            <td class="text-left p-4 px-2">${loan.book?.title}</td>
                                            <td class="text-left p-4 px-2">${new Date(loan.due_at).toLocaleDateString()}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>`
                        }
                    </div>
                    <div class="min-h-120 flex flex-col gap-5 bg-white p-5 rounded-[20px] overflow-auto">
                        <h2 class="text-3xl font-bold">Recent Books</h2>
                        ${
                            recentBooks.length === 0 ? `
                                <div class="w-full flex-1 flex flex-col gap-10 justify-center items-center">
                                    <i data-lucide="book" class="w-32 h-32"></i>
                                    <h3 class="text-lg text-[#6b7280]">Recent Books Empty</h3>
                                </div>
                            ` :
                            `<table class="border-collapse w-full">
                                <thead>
                                    <tr>
                                        <td class="text-left p-4 px-2">Title</td>
                                        <td class="text-left p-4 px-2">Author</td>
                                    </tr>
                                </thead>
                                <tbody id="overdue-loans-list">
                                    ${recentBooks.map((book, index) => `
                                        <tr class="${((index + 1) % 2) !== 0 ? "bg-[#F9F9F9]" : ""}">
                                            <td class="text-left p-4 px-2">${book.title}</td>
                                            <td class="text-left p-4 px-2">${book.author}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>`
                        }
                    </div>
                </div>

                <div class="w-full flex flex-col gap-5 mt-5 bg-white p-5 rounded-[20px] overflow-auto">
                    <h2 class="text-3xl font-bold">Recent Loans</h2>
                    ${recentLoans.length === 0 ? `
                        <div class="w-full flex-1 flex flex-col gap-5 justify-center items-center">
                            <i data-lucide="hand-coins" class="w-32 h-32"></i>
                            <h3 class="text-lg text-[#6b7280]">Recent Loans Empty</h3>
                        </div>
                    ` : `
                        <table class="border-collapse w-full">
                            <thead>
                                <tr>
                                    <td class="text-left p-4 px-2">Date</td>
                                    <td class="text-left p-4 px-2">Member</td>
                                    <td class="text-left p-4 px-2">Book</td>
                                    <td class="text-left p-4 px-2">Due Date</td>
                                </tr>
                            </thead>
                            <tbody id="recent-loans-list">
                                ${recentLoans.map((loan, index) => `
                                    <tr class="${((index + 1) % 2) !== 0 ? "bg-[#F9F9F9]" : ""}">
                                        <td class="text-left p-4 px-2">${new Date(loan.borrowed_at).toLocaleDateString()}</td>
                                        <td class="text-left p-4 px-2">${loan.member.full_name}</td>
                                        <td class="text-left p-4 px-2">${loan.book?.title}</td>
                                        <td class="text-left p-4 px-2">${new Date(loan.due_at).toLocaleDateString()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;

        // Initialize Lucide icons after rendering the HTML
        createIcons({
            icons: {
                Clock,
                Book,
                HandCoins,
                Users,
            }
        });
    }
}