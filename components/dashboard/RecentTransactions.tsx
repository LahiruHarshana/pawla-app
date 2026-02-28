'use client';

import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { format } from 'date-fns';
import type { Transaction } from '@/types';

interface RecentTransactionsProps {
    transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
    const { t, language } = useLanguage();

    return (
        <Card className="glass-card border border-white/5 p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white">{t('dashboard.recentTransactions')}</h3>
                <a href="/transactions" className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">
                    View all →
                </a>
            </div>
            <div className="space-y-2 sm:space-y-3">
                {transactions.slice(0, 10).map((tx) => (
                    <div
                        key={tx.id}
                        className="flex items-center justify-between py-2 px-2 sm:py-2.5 sm:px-3 rounded-xl hover:bg-white/3 transition-colors"
                    >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-base sm:text-lg shrink-0"
                                style={{ backgroundColor: `${tx.category?.color}15` }}
                            >
                                {tx.category?.icon}
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                    {language === 'si' && tx.category?.name_si ? tx.category.name_si : tx.category?.name}
                                </p>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <span>{tx.member?.nickname || 'Unknown'}</span>
                                    <span>•</span>
                                    <span>{format(new Date(tx.date), 'MMM d')}</span>
                                </div>
                            </div>
                        </div>
                        <span className={`text-sm font-semibold shrink-0 ${tx.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                            {tx.type === 'income' ? '+' : '-'}{formatLKR(tx.amount)}
                        </span>
                    </div>
                ))}
            </div>
        </Card>
    );
}
