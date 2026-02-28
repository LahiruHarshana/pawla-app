'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Copy, UserPlus, Check } from 'lucide-react';

interface InviteMemberProps {
    inviteCode: string;
}

export default function InviteMember({ inviteCode }: InviteMemberProps) {
    const { t } = useLanguage();
    const [copied, setCopied] = useState(false);
    const [email, setEmail] = useState('');

    const handleCopy = () => {
        navigator.clipboard.writeText(inviteCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25">
                    <UserPlus size={18} className="mr-2" />
                    {t('family.invite')}
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1E293B] border-white/10 text-white max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-white">{t('family.invite')}</DialogTitle>
                </DialogHeader>
                <div className="space-y-5 mt-2">
                    {/* Invite Code */}
                    <Card className="bg-white/3 border-white/5 p-4">
                        <p className="text-xs text-slate-400 mb-2">{t('family.inviteCode')}</p>
                        <div className="flex items-center gap-2">
                            <div className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-dashed border-emerald-500/30 text-center">
                                <span className="text-2xl font-mono font-bold tracking-widest text-emerald-400">{inviteCode}</span>
                            </div>
                            <Button
                                size="icon"
                                variant="ghost"
                                onClick={handleCopy}
                                className="text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10"
                            >
                                {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                            </Button>
                        </div>
                        <p className="text-xs text-slate-500 mt-2 text-center">Share this code with family members</p>
                    </Card>

                    {/* Email Invite */}
                    <div>
                        <p className="text-xs text-slate-400 mb-2">Or invite by email</p>
                        <div className="flex gap-2">
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="family@example.com"
                                className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                            />
                            <Button
                                variant="outline"
                                className="bg-white/5 border-white/10 text-white hover:bg-white/10"
                            >
                                Send
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
