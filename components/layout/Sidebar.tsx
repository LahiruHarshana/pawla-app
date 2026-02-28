'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/language-context';
import {
    LayoutDashboard,
    ArrowLeftRight,
    TrendingUp,
    TrendingDown,
    PiggyBank,
    Users,
    BarChart3,
    ChevronLeft,
    Menu,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
    { href: '/', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
    { href: '/transactions', icon: ArrowLeftRight, labelKey: 'nav.transactions' },
    { href: '/income', icon: TrendingUp, labelKey: 'nav.income' },
    { href: '/expenses', icon: TrendingDown, labelKey: 'nav.expenses' },
    { href: '/budgets', icon: PiggyBank, labelKey: 'nav.budgets' },
    { href: '/family', icon: Users, labelKey: 'nav.family' },
    { href: '/analytics', icon: BarChart3, labelKey: 'nav.analytics' },
];

export default function Sidebar() {
    const pathname = usePathname();
    const { t } = useLanguage();
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            {/* Desktop Sidebar */}
            <aside
                className={cn(
                    'hidden md:flex flex-col fixed left-0 top-0 h-screen z-40 transition-all duration-300 ease-in-out',
                    'bg-[#0B1120] border-r border-white/5',
                    collapsed ? 'w-[72px]' : 'w-[260px]'
                )}
            >
                {/* Logo Area */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-white/5">
                    {!collapsed && (
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">
                                ප
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white leading-none">Pawula</h1>
                                <p className="text-[10px] text-emerald-400/80 font-sinhala">පවුල</p>
                            </div>
                        </Link>
                    )}
                    {collapsed && (
                        <Link href="/" className="mx-auto">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">
                                ප
                            </div>
                        </Link>
                    )}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className={cn(
                            'p-1.5 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors',
                            collapsed && 'mx-auto mt-2'
                        )}
                    >
                        {collapsed ? <Menu size={18} /> : <ChevronLeft size={18} />}
                    </button>
                </div>

                {/* Nav Items */}
                <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                                    isActive
                                        ? 'bg-emerald-500/15 text-emerald-400 shadow-sm'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5',
                                    collapsed && 'justify-center px-2'
                                )}
                            >
                                <item.icon size={20} className={cn(isActive && 'text-emerald-400')} />
                                {!collapsed && <span>{t(item.labelKey)}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer */}
                {!collapsed && (
                    <div className="p-4 border-t border-white/5">
                        <div className="glass-card rounded-xl p-3 text-center">
                            <p className="text-xs text-slate-400">Built with ❤️ for</p>
                            <p className="text-xs text-emerald-400 font-sinhala">ශ්‍රී ලංකාවේ පවුල්</p>
                        </div>
                    </div>
                )}
            </aside>

            {/* Mobile Bottom Nav */}
            <nav className="bottom-nav md:hidden flex items-center justify-around py-2 px-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex flex-col items-center gap-0.5 py-1.5 rounded-lg transition-colors min-w-0 flex-1',
                                isActive ? 'text-emerald-400' : 'text-slate-500'
                            )}
                        >
                            <item.icon size={18} />
                            <span className="text-[9px] font-medium truncate max-w-[48px] text-center">{t(item.labelKey)}</span>
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
