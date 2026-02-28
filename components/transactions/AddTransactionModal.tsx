'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, CalendarIcon } from 'lucide-react';
import { demoCategories, demoMembers } from '@/lib/demo-data';

interface AddTransactionModalProps {
    onAdd?: (transaction: Record<string, unknown>) => void;
}

export default function AddTransactionModal({ onAdd }: AddTransactionModalProps) {
    const { t, language } = useLanguage();
    const [open, setOpen] = useState(false);
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [memberId, setMemberId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [description, setDescription] = useState('');
    const [isRecurring, setIsRecurring] = useState(false);
    const [recurringInterval, setRecurringInterval] = useState('monthly');

    const filteredCategories = demoCategories.filter((c) => c.type === type);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (onAdd) {
            onAdd({
                type,
                amount: parseFloat(amount),
                category_id: categoryId,
                member_id: memberId,
                date,
                description,
                is_recurring: isRecurring,
                recurring_interval: isRecurring ? recurringInterval : null,
            });
        }
        setOpen(false);
        // Reset form
        setAmount('');
        setCategoryId('');
        setDescription('');
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="fab md:hidden">
                    <Plus size={24} />
                </button>
            </DialogTrigger>
            <DialogTrigger asChild>
                <Button className="hidden md:flex bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25">
                    <Plus size={18} className="mr-2" />
                    {t('transaction.add')}
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1E293B] border-white/10 text-white max-w-lg w-[calc(100vw-2rem)] max-h-[85vh] overflow-y-auto rounded-2xl">
                <DialogHeader>
                    <DialogTitle className="text-white text-lg">{t('transaction.add')}</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5 mt-2">
                    {/* Type Toggle */}
                    <div className="flex rounded-xl bg-white/5 p-1">
                        <button
                            type="button"
                            onClick={() => setType('expense')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${type === 'expense'
                                    ? 'bg-red-500/20 text-red-400 shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {t('transaction.expense')}
                        </button>
                        <button
                            type="button"
                            onClick={() => setType('income')}
                            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${type === 'income'
                                    ? 'bg-emerald-500/20 text-emerald-400 shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                        >
                            {t('transaction.income')}
                        </button>
                    </div>

                    {/* Amount */}
                    <div className="space-y-2">
                        <Label className="text-slate-300">{t('transaction.amount')} (LKR)</Label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-sinhala">රු.</span>
                            <Input
                                type="number"
                                step="0.01"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                className="pl-10 h-11 bg-white/5 border-white/10 text-white text-lg font-semibold placeholder:text-slate-600"
                                required
                            />
                        </div>
                        {amount && (
                            <p className="text-xs text-slate-500">{formatLKR(parseFloat(amount) || 0)}</p>
                        )}
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                        <Label className="text-slate-300">{t('transaction.category')}</Label>
                        <Select value={categoryId} onValueChange={setCategoryId} required>
                            <SelectTrigger className="h-11 bg-white/5 border-white/10 text-white">
                                <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1E293B] border-white/10">
                                {filteredCategories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id} className="text-slate-300 focus:text-white focus:bg-white/5">
                                        <span className="flex items-center gap-2">
                                            <span>{cat.icon}</span>
                                            <span>{language === 'si' && cat.name_si ? cat.name_si : cat.name}</span>
                                        </span>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Family Member */}
                    <div className="space-y-2">
                        <Label className="text-slate-300">{t('transaction.member')}</Label>
                        <Select value={memberId} onValueChange={setMemberId} required>
                            <SelectTrigger className="h-11 bg-white/5 border-white/10 text-white">
                                <SelectValue placeholder="Select member" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1E293B] border-white/10">
                                {demoMembers.map((member) => (
                                    <SelectItem key={member.id} value={member.id} className="text-slate-300 focus:text-white focus:bg-white/5">
                                        {member.nickname}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                        <Label className="text-slate-300">{t('transaction.date')}</Label>
                        <div className="relative">
                            <CalendarIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <Input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="pl-9 h-11 bg-white/5 border-white/10 text-white [color-scheme:dark]"
                                required
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label className="text-slate-300">{t('transaction.description')}</Label>
                        <Textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional description..."
                            className="bg-white/5 border-white/10 text-white placeholder:text-slate-600 resize-none"
                            rows={2}
                        />
                    </div>

                    {/* Recurring */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-white/3">
                        <div>
                            <p className="text-sm text-white">{t('transaction.recurring')}</p>
                            <p className="text-xs text-slate-500">Repeats automatically</p>
                        </div>
                        <Switch checked={isRecurring} onCheckedChange={setIsRecurring} />
                    </div>

                    {isRecurring && (
                        <Select value={recurringInterval} onValueChange={setRecurringInterval}>
                            <SelectTrigger className="h-11 bg-white/5 border-white/10 text-white">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="bg-[#1E293B] border-white/10">
                                <SelectItem value="monthly" className="text-slate-300">Monthly</SelectItem>
                                <SelectItem value="weekly" className="text-slate-300">Weekly</SelectItem>
                            </SelectContent>
                        </Select>
                    )}

                    {/* Submit */}
                    <Button
                        type="submit"
                        className="w-full h-11 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium shadow-lg shadow-emerald-500/25"
                    >
                        {t('transaction.add')}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
