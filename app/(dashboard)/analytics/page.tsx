'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { formatLKR, formatLKRShort } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download } from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    LineChart, Line, Legend,
} from 'recharts';
import { demoTransactions, demoCategories, trendData, memberSpendingData } from '@/lib/demo-data';

export default function AnalyticsPage() {
    const { t, language } = useLanguage();
    const [selectedMonth] = useState('February');

    // Expense by category for pie chart
    const expenseByCategory = demoCategories
        .filter((c) => c.type === 'expense')
        .map((cat) => {
            const total = demoTransactions
                .filter((tx) => tx.category_id === cat.id && tx.type === 'expense')
                .reduce((sum, tx) => sum + tx.amount, 0);
            return { name: language === 'si' && cat.name_si ? cat.name_si : cat.name, value: total, color: cat.color || '#6B7280', icon: cat.icon };
        })
        .filter((d) => d.value > 0)
        .sort((a, b) => b.value - a.value);

    // Top 5 expenses
    const topExpenses = [...demoTransactions]
        .filter((tx) => tx.type === 'expense')
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);

    const handleExportCSV = () => {
        const headers = ['Date', 'Type', 'Category', 'Amount', 'Member', 'Description'];
        const rows = demoTransactions.map((tx) => [
            tx.date,
            tx.type,
            tx.category?.name || '',
            tx.amount.toString(),
            tx.member?.nickname || '',
            tx.description || '',
        ]);
        const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pawula-${selectedMonth}-2026.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card rounded-lg p-3 border border-white/10 shadow-xl">
                    <p className="text-sm font-medium text-white mb-1">{label}</p>
                    {payload.map((p, i) => (
                        <p key={i} className={`text-xs ${p.dataKey === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                            {p.dataKey}: {formatLKRShort(p.value)}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white">{t('analytics.title')}</h1>
                    <p className="text-sm text-slate-400 mt-1">Detailed financial insights</p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                    <Select defaultValue="february">
                        <SelectTrigger className="w-[140px] sm:w-[150px] bg-white/5 border-white/10 text-white">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1E293B] border-white/10">
                            <SelectItem value="january" className="text-slate-300">January 2026</SelectItem>
                            <SelectItem value="february" className="text-slate-300">February 2026</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button
                        variant="outline"
                        className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                        onClick={handleExportCSV}
                    >
                        <Download size={16} className="mr-1 sm:mr-2" />
                        <span className="hidden sm:inline">{t('analytics.exportCsv')}</span>
                        <span className="sm:hidden">CSV</span>
                    </Button>
                </div>
            </div>

            {/* Row 1: Pie + Member Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Pie Chart */}
                <Card className="glass-card border border-white/5 p-4 sm:p-5">
                    <h3 className="text-sm font-semibold text-white mb-4">{t('dashboard.expenseByCategory')}</h3>
                    <div className="h-[240px] sm:h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={expenseByCategory}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={100}
                                    paddingAngle={2}
                                    dataKey="value"
                                    strokeWidth={0}
                                >
                                    {expenseByCategory.map((entry, index) => (
                                        <Cell key={index} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            const d = payload[0].payload;
                                            return (
                                                <div className="glass-card rounded-lg p-3 border border-white/10 shadow-xl">
                                                    <p className="text-sm text-white">{d.icon} {d.name}</p>
                                                    <p className="text-sm text-emerald-400 font-bold">{formatLKR(d.value)}</p>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                        {expenseByCategory.map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs">
                                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                                <span className="text-slate-400 truncate">{item.icon} {item.name}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Member Spending Comparison */}
                <Card className="glass-card border border-white/5 p-4 sm:p-5">
                    <h3 className="text-sm font-semibold text-white mb-4">{t('analytics.memberSpending')}</h3>
                    <div className="h-[240px] sm:h-[280px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={memberSpendingData} layout="vertical" barSize={24}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" horizontal={false} />
                                <XAxis type="number" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatLKRShort(v)} />
                                <YAxis type="category" dataKey="name" tick={{ fill: '#F1F5F9', fontSize: 12 }} axisLine={false} tickLine={false} width={65} />
                                <Tooltip
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="glass-card rounded-lg p-3 border border-white/10 shadow-xl">
                                                    <p className="text-sm text-white">{payload[0].payload.name}</p>
                                                    <p className="text-sm text-emerald-400 font-bold">{formatLKR(payload[0].value as number)}</p>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Bar dataKey="spending" radius={[0, 6, 6, 0]}>
                                    {memberSpendingData.map((entry, index) => (
                                        <Cell key={index} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
            </div>

            {/* Row 2: Monthly Trend Line Chart */}
            <Card className="glass-card border border-white/5 p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-white mb-4">{t('analytics.monthlyTrend')} (12 Months)</h3>
                <div className="h-[260px] sm:h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
                            <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatLKRShort(v)} width={65} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend
                                formatter={(value) => (
                                    <span className="text-xs text-slate-400">{value === 'income' ? t('transaction.income') : t('transaction.expense')}</span>
                                )}
                            />
                            <Line type="monotone" dataKey="income" stroke="#10B981" strokeWidth={2.5} dot={{ fill: '#10B981', strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2.5} dot={{ fill: '#EF4444', strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            {/* Row 3: Top 5 Expenses */}
            <Card className="glass-card border border-white/5 p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-white mb-4">{t('analytics.topExpenses')}</h3>
                <div className="space-y-3">
                    {topExpenses.map((tx, index) => (
                        <div key={tx.id} className="flex items-center gap-2.5 sm:gap-4 p-2.5 sm:p-3 rounded-xl bg-white/3">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/5 flex items-center justify-center text-xs sm:text-sm font-bold text-slate-400 shrink-0">
                                #{index + 1}
                            </div>
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-base sm:text-lg shrink-0"
                                style={{ backgroundColor: `${tx.category?.color}15` }}
                            >
                                {tx.category?.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                    {tx.description || tx.category?.name}
                                </p>
                                <p className="text-xs text-slate-500 truncate">{tx.member?.nickname} • {tx.date}</p>
                            </div>
                            <span className="text-sm font-bold text-red-400 shrink-0">{formatLKR(tx.amount)}</span>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
}
