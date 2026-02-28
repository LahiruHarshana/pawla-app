'use client';

import { useState, useMemo } from 'react';
import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { format } from 'date-fns';
import type { Transaction, Category, FamilyMember } from '@/types';

interface TransactionListProps {
    transactions: Transaction[];
    categories: Category[];
    members: FamilyMember[];
    filterType?: 'all' | 'income' | 'expense';
}

export default function TransactionList({ transactions, categories, members, filterType = 'all' }: TransactionListProps) {
    const { t, language } = useLanguage();
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedMember, setSelectedMember] = useState('all');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'highest' | 'lowest'>('newest');

    const filtered = useMemo(() => {
        let result = transactions;

        // Type filter
        if (filterType !== 'all') {
            result = result.filter((tx) => tx.type === filterType);
        }

        // Category filter
        if (selectedCategory !== 'all') {
            result = result.filter((tx) => tx.category_id === selectedCategory);
        }

        // Member filter
        if (selectedMember !== 'all') {
            result = result.filter((tx) => tx.member_id === selectedMember);
        }

        // Search
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(
                (tx) =>
                    tx.description?.toLowerCase().includes(q) ||
                    tx.category?.name.toLowerCase().includes(q) ||
                    tx.category?.name_si?.toLowerCase().includes(q) ||
                    tx.member?.nickname?.toLowerCase().includes(q)
            );
        }

        // Sort
        switch (sortOrder) {
            case 'newest':
                result.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
                break;
            case 'oldest':
                result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
                break;
            case 'highest':
                result.sort((a, b) => b.amount - a.amount);
                break;
            case 'lowest':
                result.sort((a, b) => a.amount - b.amount);
                break;
        }

        return result;
    }, [transactions, filterType, selectedCategory, selectedMember, search, sortOrder]);

    const relevantCategories = categories.filter(
        (c) => filterType === 'all' || c.type === filterType
    );

    return (
        <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col gap-3">
                <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={`${t('common.search')}...`}
                        className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                    />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger className="w-full bg-white/5 border-white/10 text-white">
                            <Filter size={14} className="mr-1 text-slate-400 shrink-0" />
                            <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1E293B] border-white/10">
                            <SelectItem value="all" className="text-slate-300">{t('common.all')}</SelectItem>
                            {relevantCategories.map((cat) => (
                                <SelectItem key={cat.id} value={cat.id} className="text-slate-300">
                                    {cat.icon} {language === 'si' && cat.name_si ? cat.name_si : cat.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select value={selectedMember} onValueChange={setSelectedMember}>
                        <SelectTrigger className="w-full bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="Member" />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1E293B] border-white/10">
                            <SelectItem value="all" className="text-slate-300">{t('common.all')}</SelectItem>
                            {members.map((m) => (
                                <SelectItem key={m.id} value={m.id} className="text-slate-300">{m.nickname}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as typeof sortOrder)}>
                        <SelectTrigger className="w-full col-span-2 sm:col-span-1 bg-white/5 border-white/10 text-white">
                            <ArrowUpDown size={14} className="mr-1 text-slate-400 shrink-0" />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1E293B] border-white/10">
                            <SelectItem value="newest" className="text-slate-300">Newest</SelectItem>
                            <SelectItem value="oldest" className="text-slate-300">Oldest</SelectItem>
                            <SelectItem value="highest" className="text-slate-300">Highest</SelectItem>
                            <SelectItem value="lowest" className="text-slate-300">Lowest</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Results count */}
            <p className="text-xs text-slate-500">{filtered.length} transactions</p>

            {/* Transaction List */}
            <Card className="glass-card border border-white/5 divide-y divide-white/5">
                {filtered.length === 0 ? (
                    <div className="p-8 text-center text-slate-500">
                        <p>{t('common.noData')}</p>
                    </div>
                ) : (
                    filtered.map((tx) => (
                        <div
                            key={tx.id}
                            className="flex items-center justify-between p-3 sm:p-4 hover:bg-white/3 transition-colors"
                        >
                            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                                <div
                                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-base sm:text-lg shrink-0"
                                    style={{ backgroundColor: `${tx.category?.color}15` }}
                                >
                                    {tx.category?.icon}
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-medium text-white truncate">
                                        {tx.description || (language === 'si' && tx.category?.name_si ? tx.category.name_si : tx.category?.name)}
                                    </p>
                                    <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 flex-wrap">
                                        <Badge variant="secondary" className="hidden sm:inline-flex bg-white/5 text-slate-400 text-[10px] px-1.5 py-0">
                                            {language === 'si' && tx.category?.name_si ? tx.category.name_si : tx.category?.name}
                                        </Badge>
                                        <span className="text-xs text-slate-500">{tx.member?.nickname}</span>
                                        <span className="text-xs text-slate-600">•</span>
                                        <span className="text-xs text-slate-500">{format(new Date(tx.date), 'MMM d')}</span>
                                        {tx.is_recurring && (
                                            <Badge variant="outline" className="border-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0">
                                                🔄
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <span className={`text-sm font-bold shrink-0 ml-2 ${tx.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                                {tx.type === 'income' ? '+' : '-'}{formatLKR(tx.amount)}
                            </span>
                        </div>
                    ))
                )}
            </Card>
        </div>
    );
}
