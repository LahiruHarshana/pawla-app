'use client';

import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ExpenseData {
    name: string;
    name_si: string | null;
    value: number;
    color: string;
    icon: string;
}

interface ExpensePieChartProps {
    data: ExpenseData[];
}

export default function ExpensePieChart({ data }: ExpensePieChartProps) {
    const { t, language } = useLanguage();

    const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: ExpenseData }> }) => {
        if (active && payload && payload.length) {
            const item = payload[0].payload;
            return (
                <div className="glass-card rounded-lg p-3 border border-white/10 shadow-xl">
                    <p className="text-sm font-medium text-white">
                        {item.icon} {language === 'si' && item.name_si ? item.name_si : item.name}
                    </p>
                    <p className="text-sm text-emerald-400 font-semibold">{formatLKR(item.value)}</p>
                </div>
            );
        }
        return null;
    };

    const total = data.reduce((sum, d) => sum + d.value, 0);

    return (
        <Card className="glass-card border border-white/5 p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-white mb-4">{t('dashboard.expenseByCategory')}</h3>
            <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-full sm:w-1/2 h-[200px] sm:h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={90}
                                paddingAngle={3}
                                dataKey="value"
                                strokeWidth={0}
                            >
                                {data.map((entry, index) => (
                                    <Cell key={index} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div className="w-full sm:w-1/2 space-y-2 max-h-[180px] sm:max-h-[220px] overflow-y-auto pr-1">
                    {data.map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-slate-300 truncate">
                                    {item.icon} {language === 'si' && item.name_si ? item.name_si : item.name}
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-white font-medium">{formatLKR(item.value)}</span>
                                <span className="text-slate-500 text-xs">
                                    {((item.value / total) * 100).toFixed(0)}%
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
}
