'use client';

import TransactionList from '@/components/transactions/TransactionList';
import AddTransactionModal from '@/components/transactions/AddTransactionModal';
import { demoTransactions, demoCategories, demoMembers } from '@/lib/demo-data';
import { useLanguage } from '@/lib/language-context';

export default function IncomePage() {
    const { t } = useLanguage();
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white">{t('nav.income')}</h1>
                    <p className="text-sm text-slate-400 mt-1">Track all income sources</p>
                </div>
                <AddTransactionModal />
            </div>
            <TransactionList
                transactions={demoTransactions}
                categories={demoCategories}
                members={demoMembers}
                filterType="income"
            />
        </div>
    );
}
