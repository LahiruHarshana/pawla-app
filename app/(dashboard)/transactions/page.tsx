'use client';

import TransactionList from '@/components/transactions/TransactionList';
import AddTransactionModal from '@/components/transactions/AddTransactionModal';
import { demoTransactions, demoCategories, demoMembers } from '@/lib/demo-data';

export default function TransactionsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white">Transactions</h1>
                    <p className="text-sm text-slate-400 mt-1">All income and expenses</p>
                </div>
                <AddTransactionModal />
            </div>
            <TransactionList
                transactions={demoTransactions}
                categories={demoCategories}
                members={demoMembers}
            />
        </div>
    );
}
