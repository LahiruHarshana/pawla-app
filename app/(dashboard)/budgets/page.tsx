'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { formatLKR, getBudgetColor } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Edit2, Check, X } from 'lucide-react';
import { demoBudgets } from '@/lib/demo-data';

export default function BudgetsPage() {
    const { t, language } = useLanguage();
    const [budgets, setBudgets] = useState(demoBudgets);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editAmount, setEditAmount] = useState('');

    const totalBudget = budgets.reduce((sum, b) => sum + b.amount, 0);
    const totalSpent = budgets.reduce((sum, b) => sum + (b.spent || 0), 0);
    const overallPercentage = Math.round((totalSpent / totalBudget) * 100);

    const handleEdit = (id: string, currentAmount: number) => {
        setEditingId(id);
        setEditAmount(currentAmount.toString());
    };

    const handleSave = (id: string) => {
        setBudgets((prev) =>
            prev.map((b) => (b.id === id ? { ...b, amount: parseFloat(editAmount) } : b))
        );
        setEditingId(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-xl sm:text-2xl font-bold text-white">{t('nav.budgets')}</h1>
                <p className="text-sm text-slate-400 mt-1">February 2026 — {t('budget.monthlyBudget')}</p>
            </div>

            {/* Overall Summary */}
            <Card className="glass-card border border-white/5 p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                        <p className="text-sm text-slate-400">Overall Budget Usage</p>
                        <p className="text-xl sm:text-2xl font-bold text-white mt-1">{formatLKR(totalSpent)} <span className="text-xs sm:text-sm font-normal text-slate-500">/ {formatLKR(totalBudget)}</span></p>
                    </div>
                    <div className="sm:text-right">
                        <p className="text-3xl font-bold" style={{ color: getBudgetColor(overallPercentage) }}>
                            {overallPercentage}%
                        </p>
                    </div>
                </div>
                <Progress value={overallPercentage} className="h-3 bg-white/5" />
            </Card>

            {/* Budget Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {budgets.map((budget) => {
                    const spent = budget.spent || 0;
                    const percentage = Math.round((spent / budget.amount) * 100);
                    const budgetColor = getBudgetColor(percentage);
                    const remaining = budget.amount - spent;
                    const isEditing = editingId === budget.id;

                    return (
                        <Card key={budget.id} className="glass-card border border-white/5 p-4 sm:p-5 hover:border-white/10 transition-colors">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                                        style={{ backgroundColor: `${budget.category?.color}15` }}
                                    >
                                        {budget.category?.icon}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">
                                            {language === 'si' && budget.category?.name_si ? budget.category.name_si : budget.category?.name}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {t('budget.spent')}: {formatLKR(spent)}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 self-end sm:self-auto">
                                    {isEditing ? (
                                        <>
                                            <Input
                                                type="number"
                                                value={editAmount}
                                                onChange={(e) => setEditAmount(e.target.value)}
                                                className="w-24 h-8 bg-white/5 border-white/10 text-white text-sm"
                                            />
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10" onClick={() => handleSave(budget.id)}>
                                                <Check size={14} />
                                            </Button>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-white/5" onClick={() => setEditingId(null)}>
                                                <X size={14} />
                                            </Button>
                                        </>
                                    ) : (
                                        <>
                                            <span className="text-sm font-semibold text-white">{formatLKR(budget.amount)}</span>
                                            <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500 hover:text-white hover:bg-white/5" onClick={() => handleEdit(budget.id, budget.amount)}>
                                                <Edit2 size={13} />
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span style={{ color: budgetColor }} className="font-medium">{percentage}%</span>
                                    <span className={`${remaining >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {remaining >= 0 ? `${t('budget.remaining')}: ${formatLKR(remaining)}` : `Over: ${formatLKR(Math.abs(remaining))}`}
                                    </span>
                                </div>
                                <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-500"
                                        style={{
                                            width: `${Math.min(percentage, 100)}%`,
                                            backgroundColor: budgetColor,
                                        }}
                                    />
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}
