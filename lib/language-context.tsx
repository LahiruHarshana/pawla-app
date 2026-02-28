'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Language } from '@/types';

const translations: Record<string, Record<Language, string>> = {
    // Nav
    'nav.dashboard': { en: 'Dashboard', si: 'උපකරණ පුවරුව' },
    'nav.transactions': { en: 'Transactions', si: 'ගනුදෙනු' },
    'nav.income': { en: 'Income', si: 'ආදායම' },
    'nav.expenses': { en: 'Expenses', si: 'වියදම්' },
    'nav.budgets': { en: 'Budgets', si: 'අය වැය' },
    'nav.family': { en: 'Family', si: 'පවුල' },
    'nav.analytics': { en: 'Analytics', si: 'විශ්ලේෂණ' },
    // Dashboard
    'dashboard.monthlyIncome': { en: 'Monthly Income', si: 'මාසේ ආදායම' },
    'dashboard.monthlyExpenses': { en: 'Monthly Expenses', si: 'මාසේ වියදම' },
    'dashboard.balance': { en: 'Balance', si: 'ඉතිරිය' },
    'dashboard.budgetUsage': { en: 'Budget Usage', si: 'අය වැය භාවිතය' },
    'dashboard.recentTransactions': { en: 'Recent Transactions', si: 'මෑත ගනුදෙනු' },
    'dashboard.expenseByCategory': { en: 'Expenses by Category', si: 'ප්‍රවර්ග අනුව වියදම්' },
    'dashboard.incomeVsExpense': { en: 'Income vs Expenses', si: 'ආදායම vs වියදම්' },
    // Transactions
    'transaction.add': { en: 'Add Transaction', si: 'ගනුදෙනුවක් එකතු කරන්න' },
    'transaction.type': { en: 'Type', si: 'වර්ගය' },
    'transaction.amount': { en: 'Amount', si: 'මුදල' },
    'transaction.category': { en: 'Category', si: 'ප්‍රවර්ගය' },
    'transaction.member': { en: 'Family Member', si: 'පවුලේ සාමාජිකයා' },
    'transaction.date': { en: 'Date', si: 'දිනය' },
    'transaction.description': { en: 'Description', si: 'විස්තරය' },
    'transaction.recurring': { en: 'Recurring', si: 'පුනරාවර්තන' },
    'transaction.income': { en: 'Income', si: 'ආදායම' },
    'transaction.expense': { en: 'Expense', si: 'වියදම' },
    // Family
    'family.name': { en: 'Family Name', si: 'පවුලේ නම' },
    'family.members': { en: 'Members', si: 'සාමාජිකයින්' },
    'family.inviteCode': { en: 'Invite Code', si: 'ආරාධනා කේතය' },
    'family.invite': { en: 'Invite Member', si: 'සාමාජිකයෙකු ආරාධනා කරන්න' },
    'family.role.admin': { en: 'Admin', si: 'පරිපාලක' },
    'family.role.member': { en: 'Member', si: 'සාමාජික' },
    'family.role.child': { en: 'Child', si: 'දරුවා' },
    'family.role.dependent': { en: 'Dependent', si: 'යැපෙන්නා' },
    // Budget
    'budget.setAmount': { en: 'Set Budget', si: 'අය වැය සකසන්න' },
    'budget.spent': { en: 'Spent', si: 'වැය කළ' },
    'budget.remaining': { en: 'Remaining', si: 'ඉතිරි' },
    'budget.monthlyBudget': { en: 'Monthly Budget', si: 'මාසික අය වැය' },
    // Common
    'common.save': { en: 'Save', si: 'සුරකින්න' },
    'common.cancel': { en: 'Cancel', si: 'අවලංගු' },
    'common.delete': { en: 'Delete', si: 'මකන්න' },
    'common.edit': { en: 'Edit', si: 'සංස්කරණය' },
    'common.search': { en: 'Search', si: 'සොයන්න' },
    'common.filter': { en: 'Filter', si: 'පෙරහන' },
    'common.all': { en: 'All', si: 'සියල්ල' },
    'common.loading': { en: 'Loading...', si: 'පූරණය වෙමින්...' },
    'common.noData': { en: 'No data available', si: 'දත්ත නොමැත' },
    // Auth
    'auth.login': { en: 'Login', si: 'පිවිසුම' },
    'auth.register': { en: 'Register', si: 'ලියාපදිංචිය' },
    'auth.email': { en: 'Email', si: 'ඊමේල්' },
    'auth.password': { en: 'Password', si: 'මුරපදය' },
    'auth.fullName': { en: 'Full Name', si: 'සම්පූර්ණ නම' },
    'auth.googleLogin': { en: 'Continue with Google', si: 'Google මගින් පිවිසෙන්න' },
    'auth.tagline': { en: 'Manage your family finances wisely', si: 'ඔබේ පවුලේ සල්ලි හොඳින් කළමනාකරණය කරන්න' },
    // Analytics
    'analytics.title': { en: 'Analytics', si: 'විශ්ලේෂණ' },
    'analytics.memberSpending': { en: 'Member Spending', si: 'සාමාජික වියදම්' },
    'analytics.monthlyTrend': { en: 'Monthly Trend', si: 'මාසික ප්‍රවණතාව' },
    'analytics.topExpenses': { en: 'Top Expenses', si: 'ප්‍රධාන වියදම්' },
    'analytics.exportCsv': { en: 'Export CSV', si: 'CSV බාගන්න' },
    // Setup
    'setup.title': { en: 'Set Up Your Family', si: 'ඔබේ පවුල සකසන්න' },
    'setup.step1': { en: 'Family Name', si: 'පවුලේ නම' },
    'setup.step2': { en: 'Add Members', si: 'සාමාජිකයින් එකතු කරන්න' },
    'setup.step3': { en: 'Join or Create', si: 'එකතු වන්න හෝ සාදන්න' },
    'setup.step4': { en: 'Categories', si: 'ප්‍රවර්ග' },
    'setup.createFamily': { en: 'Create Family', si: 'පවුල සාදන්න' },
    'setup.joinFamily': { en: 'Join Family', si: 'පවුලට එකතු වන්න' },
    'setup.next': { en: 'Next', si: 'ඊළඟ' },
    'setup.back': { en: 'Back', si: 'ආපසු' },
    'setup.finish': { en: 'Finish Setup', si: 'සකසන්න අවසන්' },
};

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    const t = useCallback(
        (key: string): string => {
            const entry = translations[key];
            if (!entry) return key;
            return entry[language] || entry['en'] || key;
        },
        [language]
    );

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
