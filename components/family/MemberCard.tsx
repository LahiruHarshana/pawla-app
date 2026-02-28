'use client';

import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface MemberCardProps {
    nickname: string;
    role: string;
    spending: number;
    color: string;
    initials: string;
}

export default function MemberCard({ nickname, role, spending, color, initials }: MemberCardProps) {
    const { t } = useLanguage();

    const roleLabel = t(`family.role.${role}`);

    const roleColors: Record<string, string> = {
        admin: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        member: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        child: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        dependent: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    };

    return (
        <Card className="glass-card border border-white/5 p-5 hover:border-white/10 transition-all hover:scale-[1.02] duration-200">
            <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 border-2" style={{ borderColor: `${color}40` }}>
                    <AvatarFallback
                        className="text-white font-bold text-sm"
                        style={{ background: `linear-gradient(135deg, ${color}, ${color}80)` }}
                    >
                        {initials}
                    </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold text-white font-sinhala">{nickname}</p>
                        <Badge className={`text-[10px] ${roleColors[role] || roleColors.member}`}>
                            {roleLabel}
                        </Badge>
                    </div>
                    <p className="text-xs text-slate-400">This month&apos;s spending</p>
                    <p className="text-sm font-bold text-white mt-0.5">{formatLKR(spending)}</p>
                </div>
            </div>
        </Card>
    );
}
