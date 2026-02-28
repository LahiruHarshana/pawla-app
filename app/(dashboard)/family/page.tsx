'use client';

import { useLanguage } from '@/lib/language-context';
import { formatLKR } from '@/lib/utils';
import MemberCard from '@/components/family/MemberCard';
import InviteMember from '@/components/family/InviteMember';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { demoMembers, demoTransactions, memberSpendingData } from '@/lib/demo-data';

export default function FamilyPage() {
    const { t } = useLanguage();

    const familyName = 'Perera Family';
    const inviteCode = 'a3f8b2c1';

    const membersWithSpending = demoMembers.map((member, index) => {
        const spending = demoTransactions
            .filter((tx) => tx.member_id === member.id && tx.type === 'expense')
            .reduce((sum, tx) => sum + tx.amount, 0);
        return {
            ...member,
            spending,
            color: memberSpendingData[index]?.color || '#10B981',
            initials: member.nickname?.slice(0, 2) || 'XX',
        };
    });

    const totalFamilySpending = membersWithSpending.reduce((sum, m) => sum + m.spending, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-white">{t('nav.family')}</h1>
                    <p className="text-sm text-slate-400 mt-1">{familyName}</p>
                </div>
                <InviteMember inviteCode={inviteCode} />
            </div>

            {/* Family Summary */}
            <Card className="glass-card border border-white/5 p-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-emerald-500/20">
                            ප
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">{familyName}</h2>
                            <div className="flex items-center gap-2 mt-0.5">
                                <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs">
                                    {membersWithSpending.length} {t('family.members')}
                                </Badge>
                                <span className="text-xs text-slate-500">•</span>
                                <span className="text-xs text-slate-400">LKR Currency</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-slate-400">Total Family Spending (Feb)</p>
                        <p className="text-xl font-bold text-white">{formatLKR(totalFamilySpending)}</p>
                    </div>
                </div>
            </Card>

            {/* Member Cards */}
            <div>
                <h3 className="text-sm font-semibold text-white mb-3">{t('family.members')}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {membersWithSpending.map((member) => (
                        <MemberCard
                            key={member.id}
                            nickname={member.nickname || ''}
                            role={member.role}
                            spending={member.spending}
                            color={member.color}
                            initials={member.initials}
                        />
                    ))}
                </div>
            </div>

            {/* Invite Code Section */}
            <Card className="glass-card border border-white/5 p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <p className="text-sm font-semibold text-white">{t('family.inviteCode')}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Share this code to add family members</p>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-dashed border-emerald-500/30 text-center sm:text-left">
                        <span className="font-mono font-bold text-lg tracking-widest text-emerald-400">{inviteCode}</span>
                    </div>
                </div>
            </Card>
        </div>
    );
}
