'use client';

import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet, Target } from 'lucide-react';

interface SummaryCardsProps {
    totalIncome: number;
    totalExpenses: number;
    budgetUsage: number;
}

export default function SummaryCards({ totalIncome, totalExpenses, budgetUsage }: SummaryCardsProps) {
    const { t } = useLanguage();
    const balance = totalIncome - totalExpenses;

    const cards = [
        {
            title: t('dashboard.monthlyIncome'),
            value: formatLKR(totalIncome),
            icon: TrendingUp,
            color: 'from-emerald-500/20 to-emerald-600/10',
            iconColor: 'text-emerald-400',
            borderColor: 'border-emerald-500/20',
            change: '+12.5%',
            changePositive: true,
        },
        {
            title: t('dashboard.monthlyExpenses'),
            value: formatLKR(totalExpenses),
            icon: TrendingDown,
            color: 'from-red-500/20 to-red-600/10',
            iconColor: 'text-red-400',
            borderColor: 'border-red-500/20',
            change: '-3.2%',
            changePositive: true,
        },
        {
            title: t('dashboard.balance'),
            value: formatLKR(balance),
            icon: Wallet,
            color: balance >= 0 ? 'from-blue-500/20 to-blue-600/10' : 'from-red-500/20 to-red-600/10',
            iconColor: balance >= 0 ? 'text-blue-400' : 'text-red-400',
            borderColor: balance >= 0 ? 'border-blue-500/20' : 'border-red-500/20',
            change: balance >= 0 ? '+8.1%' : '-8.1%',
            changePositive: balance >= 0,
        },
        {
            title: t('dashboard.budgetUsage'),
            value: `${budgetUsage}%`,
            icon: Target,
            color: budgetUsage < 70 ? 'from-emerald-500/20 to-emerald-600/10' : budgetUsage < 90 ? 'from-yellow-500/20 to-yellow-600/10' : 'from-red-500/20 to-red-600/10',
            iconColor: budgetUsage < 70 ? 'text-emerald-400' : budgetUsage < 90 ? 'text-yellow-400' : 'text-red-400',
            borderColor: budgetUsage < 70 ? 'border-emerald-500/20' : budgetUsage < 90 ? 'border-yellow-500/20' : 'border-red-500/20',
            change: 'of budget',
            changePositive: budgetUsage < 90,
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card, index) => (
                <Card
                    key={index}
                    className={`glass-card border ${card.borderColor} p-5 hover:scale-[1.02] transition-transform duration-200`}
                >
                    <div className="flex items-start justify-between mb-3">
                        <div className={`p-2.5 rounded-xl bg-gradient-to-br ${card.color}`}>
                            <card.icon size={20} className={card.iconColor} />
                        </div>
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${card.changePositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                            {card.change}
                        </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-1">{card.title}</p>
                    <p className="text-xl font-bold text-white">{card.value}</p>
                </Card>
            ))}
        </div>
    );
}
