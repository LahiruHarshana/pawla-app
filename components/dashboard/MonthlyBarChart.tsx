'use client';

import { useLanguage } from '@/lib/language-context';
import { formatLKRShort } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface MonthlyData {
    month: string;
    income: number;
    expenses: number;
}

interface MonthlyBarChartProps {
    data: MonthlyData[];
}

export default function MonthlyBarChart({ data }: MonthlyBarChartProps) {
    const { t } = useLanguage();

    const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; dataKey: string }>; label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card rounded-lg p-3 border border-white/10 shadow-xl">
                    <p className="text-sm font-medium text-white mb-1">{label}</p>
                    {payload.map((p, i) => (
                        <p key={i} className={`text-sm ${p.dataKey === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                            {p.dataKey === 'income' ? t('transaction.income') : t('transaction.expense')}: {formatLKRShort(p.value)}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <Card className="glass-card border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-white mb-4">{t('dashboard.incomeVsExpense')}</h3>
            <div className="h-[220px] sm:h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barGap={4}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => formatLKRShort(v)} width={50} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            wrapperStyle={{ paddingTop: 10 }}
                            formatter={(value) => (
                                <span className="text-xs text-slate-400">{value === 'income' ? t('transaction.income') : t('transaction.expense')}</span>
                            )}
                        />
                        <Bar dataKey="income" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={32} />
                        <Bar dataKey="expenses" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={32} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
