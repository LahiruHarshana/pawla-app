'use client';

import { useLanguage } from '@/lib/language-context';
import { Globe, Bell, Search } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function TopBar() {
    const { language, setLanguage, t } = useLanguage();

    return (
        <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 md:px-6 border-b border-white/5 bg-[#0F172A]/80 backdrop-blur-xl">
            {/* Left: Logo on mobile, Search on desktop */}
            <div className="flex items-center gap-3 flex-1 max-w-md">
                <Link href="/" className="flex sm:hidden items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-emerald-500/20">
                        ප
                    </div>
                    <h1 className="text-base font-bold text-white leading-none">Pawula</h1>
                </Link>
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/5 w-full group focus-within:border-emerald-500/30 transition-colors">
                    <Search size={16} className="text-slate-500" />
                    <input
                        type="text"
                        placeholder={t('common.search') + '...'}
                        className="bg-transparent text-sm text-white placeholder:text-slate-500 outline-none w-full"
                    />
                </div>
            </div>

            {/* Right: Language + Notifications + Profile */}
            <div className="flex items-center gap-2">
                {/* Language Toggle */}
                <button
                    onClick={() => setLanguage(language === 'en' ? 'si' : 'en')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-colors text-sm"
                >
                    <Globe size={15} className="text-emerald-400" />
                    <span className={language === 'si' ? 'font-sinhala text-white' : 'text-white'}>
                        {language === 'en' ? 'සිං' : 'EN'}
                    </span>
                </button>

                {/* Notifications */}
                <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
                    <Bell size={18} className="text-slate-400" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full" />
                </button>

                {/* Profile */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-2 p-1 rounded-lg hover:bg-white/5 transition-colors">
                            <Avatar className="h-8 w-8 border border-emerald-500/20">
                                <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white text-xs font-medium">
                                    LP
                                </AvatarFallback>
                            </Avatar>
                            <div className="hidden sm:block text-left">
                                <p className="text-sm font-medium text-white leading-none">Perera Family</p>
                                <p className="text-[11px] text-slate-400">Admin</p>
                            </div>
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 bg-[#1E293B] border-white/10">
                        <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-white/5">
                            Profile Settings
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-white/5">
                            Family Settings
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-white/5" />
                        <DropdownMenuItem className="text-red-400 focus:text-red-300 focus:bg-red-500/10">
                            Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
