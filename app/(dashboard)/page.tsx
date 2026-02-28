'use client';

import SummaryCards from '@/components/dashboard/SummaryCards';
import ExpensePieChart from '@/components/dashboard/ExpensePieChart';
import MonthlyBarChart from '@/components/dashboard/MonthlyBarChart';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import { demoTransactions, demoCategories, monthlyChartData } from '@/lib/demo-data';

export default function DashboardPage() {
    // Calculate totals from demo data
    const totalIncome = demoTransactions
        .filter((tx) => tx.type === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0);

    const totalExpenses = demoTransactions
        .filter((tx) => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0);

    // Budget usage calculation
    const totalBudget = 227000; // sum of demo budgets
    const budgetUsage = Math.round((totalExpenses / totalBudget) * 100);

    // Expense by category for pie chart
    const expenseByCategory = demoCategories
        .filter((c) => c.type === 'expense')
        .map((cat) => {
            const catExpenses = demoTransactions
                .filter((tx) => tx.category_id === cat.id && tx.type === 'expense')
                .reduce((sum, tx) => sum + tx.amount, 0);
            return {
                name: cat.name,
                name_si: cat.name_si,
                value: catExpenses,
                color: cat.color || '#6B7280',
                icon: cat.icon || '📦',
            };
        })
        .filter((d) => d.value > 0);

    // Sort transactions by date descending
    const sortedTransactions = [...demoTransactions].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">Dashboard</h1>
                <p className="text-sm text-slate-400 mt-1">February 2026 Overview</p>
            </div>

            {/* Summary Cards */}
            <SummaryCards
                totalIncome={totalIncome}
                totalExpenses={totalExpenses}
                budgetUsage={budgetUsage}
            />

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ExpensePieChart data={expenseByCategory} />
                <MonthlyBarChart data={monthlyChartData} />
            </div>

            {/* Recent Transactions */}
            <RecentTransactions transactions={sortedTransactions} />
        </div>
    );
}
