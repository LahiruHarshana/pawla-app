'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check, Users, Home, Tag, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { DEFAULT_CATEGORIES } from '@/lib/constants/defaultCategories';

const steps = [
    { key: 'familyName', icon: Home },
    { key: 'members', icon: Users },
    { key: 'joinCreate', icon: Sparkles },
    { key: 'categories', icon: Tag },
    { key: 'done', icon: Check },
];

interface MemberInput {
    name: string;
    role: string;
    email: string;
}

export default function FamilySetup() {
    const { t } = useLanguage();
    const [currentStep, setCurrentStep] = useState(0);
    const [familyName, setFamilyName] = useState('');
    const [joinMode, setJoinMode] = useState<'create' | 'join'>('create');
    const [inviteCode, setInviteCode] = useState('');
    const [members, setMembers] = useState<MemberInput[]>([
        { name: '', role: 'admin', email: '' },
    ]);
    const [selectedCategories, setSelectedCategories] = useState(
        DEFAULT_CATEGORIES.map((_, i) => i)
    );

    const addMember = () => {
        setMembers([...members, { name: '', role: 'member', email: '' }]);
    };

    const updateMember = (index: number, field: keyof MemberInput, value: string) => {
        const updated = [...members];
        updated[index][field] = value;
        setMembers(updated);
    };

    const toggleCategory = (index: number) => {
        setSelectedCategories((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };

    const canNext = () => {
        switch (currentStep) {
            case 0: return familyName.trim().length > 0;
            case 1: return members[0].name.trim().length > 0;
            case 2: return joinMode === 'create' || inviteCode.trim().length > 0;
            case 3: return selectedCategories.length > 0;
            default: return true;
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-1">
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-1 sm:gap-2 mb-8">
                {steps.map((step, index) => (
                    <div key={step.key} className="flex items-center">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all ${index < currentStep
                                ? 'bg-emerald-500 text-white'
                                : index === currentStep
                                    ? 'bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500'
                                    : 'bg-white/5 text-slate-500'
                            }`}>
                            {index < currentStep ? <Check size={18} /> : <step.icon size={18} />}
                        </div>
                        {index < steps.length - 1 && (
                            <div className={`w-8 h-0.5 mx-1 ${index < currentStep ? 'bg-emerald-500' : 'bg-white/10'}`} />
                        )}
                    </div>
                ))}
            </div>

            <Card className="glass-card border border-white/5 p-5 sm:p-8">
                {/* Step 0: Family Name */}
                {currentStep === 0 && (
                    <div className="space-y-6">
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg shadow-emerald-500/25">
                                ප
                            </div>
                            <h2 className="text-xl font-bold text-white">{t('setup.title')}</h2>
                            <p className="text-sm text-slate-400 mt-1 font-sinhala">{t('auth.tagline')}</p>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-300">{t('setup.step1')}</Label>
                            <Input
                                value={familyName}
                                onChange={(e) => setFamilyName(e.target.value)}
                                placeholder="e.g., Perera Family"
                                className="h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500 text-center text-lg"
                            />
                        </div>
                    </div>
                )}

                {/* Step 1: Add Members */}
                {currentStep === 1 && (
                    <div className="space-y-6">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-white">{t('setup.step2')}</h2>
                            <p className="text-sm text-slate-400 mt-1">Add your family members</p>
                        </div>
                        <div className="space-y-3">
                            {members.map((member, index) => (
                                <div key={index} className="flex flex-col sm:flex-row gap-2">
                                    <Input
                                        value={member.name}
                                        onChange={(e) => updateMember(index, 'name', e.target.value)}
                                        placeholder="Name or nickname"
                                        className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                                    />
                                    <div className="flex gap-2">
                                        <Select value={member.role} onValueChange={(v) => updateMember(index, 'role', v)}>
                                            <SelectTrigger className="w-full sm:w-[140px] bg-white/5 border-white/10 text-white">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="bg-[#1E293B] border-white/10">
                                                <SelectItem value="admin" className="text-slate-300">👨 Father</SelectItem>
                                                <SelectItem value="member" className="text-slate-300">👩 Mother</SelectItem>
                                                <SelectItem value="child" className="text-slate-300">👦 Child</SelectItem>
                                                <SelectItem value="dependent" className="text-slate-300">👤 Other</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Input
                                            value={member.email}
                                            onChange={(e) => updateMember(index, 'email', e.target.value)}
                                            placeholder="Email (optional)"
                                            className="bg-white/5 border-white/10 text-white placeholder:text-slate-500"
                                        />
                                    </div>
                                </div>
                            ))}
                            <Button
                                variant="outline"
                                onClick={addMember}
                                className="w-full bg-white/3 border-dashed border-white/10 text-slate-400 hover:text-white hover:bg-white/5"
                            >
                                + Add Member
                            </Button>
                        </div>
                    </div>
                )}

                {/* Step 2: Create or Join */}
                {currentStep === 2 && (
                    <div className="space-y-6">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-white">{t('setup.step3')}</h2>
                            <p className="text-sm text-slate-400 mt-1">Create a new family or join an existing one</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <Card
                                className={`p-6 cursor-pointer transition-all ${joinMode === 'create'
                                        ? 'bg-emerald-500/10 border-emerald-500/30'
                                        : 'glass-card border-white/5 hover:border-white/10'
                                    }`}
                                onClick={() => setJoinMode('create')}
                            >
                                <div className="text-center">
                                    <Sparkles className={`mx-auto mb-2 ${joinMode === 'create' ? 'text-emerald-400' : 'text-slate-500'}`} size={28} />
                                    <p className={`font-medium ${joinMode === 'create' ? 'text-emerald-400' : 'text-slate-400'}`}>{t('setup.createFamily')}</p>
                                </div>
                            </Card>
                            <Card
                                className={`p-6 cursor-pointer transition-all ${joinMode === 'join'
                                        ? 'bg-blue-500/10 border-blue-500/30'
                                        : 'glass-card border-white/5 hover:border-white/10'
                                    }`}
                                onClick={() => setJoinMode('join')}
                            >
                                <div className="text-center">
                                    <Users className={`mx-auto mb-2 ${joinMode === 'join' ? 'text-blue-400' : 'text-slate-500'}`} size={28} />
                                    <p className={`font-medium ${joinMode === 'join' ? 'text-blue-400' : 'text-slate-400'}`}>{t('setup.joinFamily')}</p>
                                </div>
                            </Card>
                        </div>
                        {joinMode === 'join' && (
                            <div className="space-y-2">
                                <Label className="text-slate-300">{t('family.inviteCode')}</Label>
                                <Input
                                    value={inviteCode}
                                    onChange={(e) => setInviteCode(e.target.value)}
                                    placeholder="Enter 8-digit code"
                                    className="h-12 bg-white/5 border-white/10 text-white placeholder:text-slate-500 text-center text-lg font-mono tracking-widest"
                                    maxLength={8}
                                />
                            </div>
                        )}
                    </div>
                )}

                {/* Step 3: Categories */}
                {currentStep === 3 && (
                    <div className="space-y-6">
                        <div className="text-center">
                            <h2 className="text-xl font-bold text-white">{t('setup.step4')}</h2>
                            <p className="text-sm text-slate-400 mt-1">Select default categories for your family</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {DEFAULT_CATEGORIES.map((cat, index) => (
                                <button
                                    key={index}
                                    onClick={() => toggleCategory(index)}
                                    className={`flex items-center gap-2 p-3 rounded-xl text-left text-sm transition-all ${selectedCategories.includes(index)
                                            ? 'bg-emerald-500/10 border border-emerald-500/30 text-white'
                                            : 'bg-white/3 border border-white/5 text-slate-400 hover:border-white/10'
                                        }`}
                                >
                                    <span className="text-lg">{cat.icon}</span>
                                    <span className="truncate">{cat.name}</span>
                                    {selectedCategories.includes(index) && (
                                        <Check size={14} className="ml-auto text-emerald-400 shrink-0" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 4: Done */}
                {currentStep === 4 && (
                    <div className="text-center py-8">
                        <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
                            <Check size={36} className="text-emerald-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">You&apos;re All Set! 🎉</h2>
                        <p className="text-slate-400 mb-1">Welcome to <span className="text-emerald-400 font-semibold">{familyName}</span></p>
                        <p className="text-sm text-slate-500 font-sinhala mb-8">ඔබේ පවුලේ මුදල් කළමනාකරණය කිරීමට සූදානම්!</p>
                        <Button
                            onClick={() => window.location.href = '/'}
                            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium px-8 shadow-lg shadow-emerald-500/25"
                        >
                            Go to Dashboard
                        </Button>
                    </div>
                )}

                {/* Navigation */}
                {currentStep < 4 && (
                    <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                        <Button
                            variant="ghost"
                            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                            disabled={currentStep === 0}
                            className="text-slate-400 hover:text-white"
                        >
                            <ArrowLeft size={16} className="mr-1" />
                            {t('setup.back')}
                        </Button>
                        <div className="flex items-center gap-1.5">
                            {steps.slice(0, -1).map((_, i) => (
                                <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentStep ? 'bg-emerald-400' : i < currentStep ? 'bg-emerald-500/40' : 'bg-white/10'}`} />
                            ))}
                        </div>
                        <Button
                            onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                            disabled={!canNext()}
                            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white disabled:opacity-50"
                        >
                            {currentStep === 3 ? t('setup.finish') : t('setup.next')}
                            <ArrowRight size={16} className="ml-1" />
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}
