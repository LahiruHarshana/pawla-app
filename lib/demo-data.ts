import type { Transaction, Category, FamilyMember, Budget } from '@/types';

// Demo categories
export const demoCategories: Category[] = [
    { id: 'cat-1', family_id: 'fam-1', name: 'Food & Groceries', name_si: 'කෑම බීම', type: 'expense', icon: '🛒', color: '#F59E0B', is_default: true, created_at: '' },
    { id: 'cat-2', family_id: 'fam-1', name: 'Electricity Bill', name_si: 'විදුලි බිල', type: 'expense', icon: '⚡', color: '#EF4444', is_default: true, created_at: '' },
    { id: 'cat-3', family_id: 'fam-1', name: 'Water Bill', name_si: 'වතුර බිල', type: 'expense', icon: '💧', color: '#3B82F6', is_default: true, created_at: '' },
    { id: 'cat-4', family_id: 'fam-1', name: 'Internet & Phone', name_si: 'ඉන්ටර්නෙට්', type: 'expense', icon: '📱', color: '#8B5CF6', is_default: true, created_at: '' },
    { id: 'cat-5', family_id: 'fam-1', name: 'Transport', name_si: 'ගමන් වියදම්', type: 'expense', icon: '🚌', color: '#6366F1', is_default: true, created_at: '' },
    { id: 'cat-6', family_id: 'fam-1', name: 'School & Education', name_si: 'ඉස්කෝලේ', type: 'expense', icon: '📚', color: '#10B981', is_default: true, created_at: '' },
    { id: 'cat-7', family_id: 'fam-1', name: 'Medical', name_si: 'බෙහෙත්', type: 'expense', icon: '💊', color: '#EC4899', is_default: true, created_at: '' },
    { id: 'cat-8', family_id: 'fam-1', name: 'Clothing', name_si: 'ඇඳුම්', type: 'expense', icon: '👕', color: '#F97316', is_default: true, created_at: '' },
    { id: 'cat-9', family_id: 'fam-1', name: 'Entertainment', name_si: 'විනෝදය', type: 'expense', icon: '🎉', color: '#14B8A6', is_default: true, created_at: '' },
    { id: 'cat-10', family_id: 'fam-1', name: 'House Rent', name_si: 'කුලිය', type: 'expense', icon: '🏠', color: '#84CC16', is_default: true, created_at: '' },
    { id: 'cat-11', family_id: 'fam-1', name: 'Loan Repayment', name_si: 'ණය ගෙවීම', type: 'expense', icon: '🏦', color: '#DC2626', is_default: true, created_at: '' },
    { id: 'cat-12', family_id: 'fam-1', name: 'Other Expenses', name_si: 'වෙනත්', type: 'expense', icon: '📦', color: '#6B7280', is_default: true, created_at: '' },
    { id: 'cat-13', family_id: 'fam-1', name: 'Salary', name_si: 'පඩිය', type: 'income', icon: '💰', color: '#10B981', is_default: true, created_at: '' },
    { id: 'cat-14', family_id: 'fam-1', name: 'Business Income', name_si: 'ව්‍යාපාර ආදායම', type: 'income', icon: '🏪', color: '#3B82F6', is_default: true, created_at: '' },
    { id: 'cat-15', family_id: 'fam-1', name: 'Rental Income', name_si: 'කුලී ආදායම', type: 'income', icon: '🏡', color: '#8B5CF6', is_default: true, created_at: '' },
    { id: 'cat-16', family_id: 'fam-1', name: 'Other Income', name_si: 'වෙනත් ආදායම', type: 'income', icon: '💵', color: '#F59E0B', is_default: true, created_at: '' },
];

// Demo family members
export const demoMembers: FamilyMember[] = [
    { id: 'mem-1', family_id: 'fam-1', user_id: 'usr-1', role: 'admin', nickname: 'තාත්තා', joined_at: '' },
    { id: 'mem-2', family_id: 'fam-1', user_id: 'usr-2', role: 'member', nickname: 'අම්මා', joined_at: '' },
    { id: 'mem-3', family_id: 'fam-1', user_id: 'usr-3', role: 'child', nickname: 'Malith', joined_at: '' },
    { id: 'mem-4', family_id: 'fam-1', user_id: 'usr-4', role: 'child', nickname: 'Nethmi', joined_at: '' },
];

// Demo transactions for current month
export const demoTransactions: Transaction[] = [
    { id: 'tx-1', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-13', amount: 185000, type: 'income', description: 'January Salary', date: '2026-02-01', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[12], member: demoMembers[0] },
    { id: 'tx-2', family_id: 'fam-1', member_id: 'mem-2', category_id: 'cat-13', amount: 95000, type: 'income', description: 'Teaching Salary', date: '2026-02-01', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-2', created_at: '', category: demoCategories[12], member: demoMembers[1] },
    { id: 'tx-3', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-15', amount: 35000, type: 'income', description: 'Rental Income - Annex', date: '2026-02-05', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[14], member: demoMembers[0] },
    { id: 'tx-4', family_id: 'fam-1', member_id: 'mem-2', category_id: 'cat-1', amount: 45000, type: 'expense', description: 'Monthly groceries - Keells', date: '2026-02-03', is_recurring: false, recurring_interval: null, created_by: 'usr-2', created_at: '', category: demoCategories[0], member: demoMembers[1] },
    { id: 'tx-5', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-2', amount: 8500, type: 'expense', description: 'CEB Bill - January', date: '2026-02-10', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[1], member: demoMembers[0] },
    { id: 'tx-6', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-3', amount: 3200, type: 'expense', description: 'Water Board Bill', date: '2026-02-10', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[2], member: demoMembers[0] },
    { id: 'tx-7', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-4', amount: 4500, type: 'expense', description: 'Dialog WiFi + Mobile', date: '2026-02-08', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[3], member: demoMembers[0] },
    { id: 'tx-8', family_id: 'fam-1', member_id: 'mem-3', category_id: 'cat-6', amount: 25000, type: 'expense', description: 'Tuition Fees - Malith', date: '2026-02-05', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[5], member: demoMembers[2] },
    { id: 'tx-9', family_id: 'fam-1', member_id: 'mem-4', category_id: 'cat-6', amount: 22000, type: 'expense', description: 'School Fees - Nethmi', date: '2026-02-05', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[5], member: demoMembers[3] },
    { id: 'tx-10', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-5', amount: 12000, type: 'expense', description: 'Fuel & commuting', date: '2026-02-12', is_recurring: false, recurring_interval: null, created_by: 'usr-1', created_at: '', category: demoCategories[4], member: demoMembers[0] },
    { id: 'tx-11', family_id: 'fam-1', member_id: 'mem-2', category_id: 'cat-7', amount: 7500, type: 'expense', description: 'Doctor visit + medicine', date: '2026-02-14', is_recurring: false, recurring_interval: null, created_by: 'usr-2', created_at: '', category: demoCategories[6], member: demoMembers[1] },
    { id: 'tx-12', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-10', amount: 45000, type: 'expense', description: 'House Rent', date: '2026-02-01', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[9], member: demoMembers[0] },
    { id: 'tx-13', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-11', amount: 18000, type: 'expense', description: 'Housing Loan EMI', date: '2026-02-15', is_recurring: true, recurring_interval: 'monthly', created_by: 'usr-1', created_at: '', category: demoCategories[10], member: demoMembers[0] },
    { id: 'tx-14', family_id: 'fam-1', member_id: 'mem-2', category_id: 'cat-9', amount: 5000, type: 'expense', description: 'Family dinner out', date: '2026-02-20', is_recurring: false, recurring_interval: null, created_by: 'usr-2', created_at: '', category: demoCategories[8], member: demoMembers[1] },
    { id: 'tx-15', family_id: 'fam-1', member_id: 'mem-3', category_id: 'cat-8', amount: 8500, type: 'expense', description: 'School uniform - Malith', date: '2026-02-18', is_recurring: false, recurring_interval: null, created_by: 'usr-2', created_at: '', category: demoCategories[7], member: demoMembers[2] },
    { id: 'tx-16', family_id: 'fam-1', member_id: 'mem-1', category_id: 'cat-14', amount: 15000, type: 'income', description: 'Side project payment', date: '2026-02-22', is_recurring: false, recurring_interval: null, created_by: 'usr-1', created_at: '', category: demoCategories[13], member: demoMembers[0] },
];

// Demo budgets
export const demoBudgets: Budget[] = [
    { id: 'bud-1', family_id: 'fam-1', category_id: 'cat-1', amount: 50000, month: 2, year: 2026, created_at: '', category: demoCategories[0], spent: 45000 },
    { id: 'bud-2', family_id: 'fam-1', category_id: 'cat-2', amount: 10000, month: 2, year: 2026, created_at: '', category: demoCategories[1], spent: 8500 },
    { id: 'bud-3', family_id: 'fam-1', category_id: 'cat-3', amount: 4000, month: 2, year: 2026, created_at: '', category: demoCategories[2], spent: 3200 },
    { id: 'bud-4', family_id: 'fam-1', category_id: 'cat-4', amount: 5000, month: 2, year: 2026, created_at: '', category: demoCategories[3], spent: 4500 },
    { id: 'bud-5', family_id: 'fam-1', category_id: 'cat-5', amount: 15000, month: 2, year: 2026, created_at: '', category: demoCategories[4], spent: 12000 },
    { id: 'bud-6', family_id: 'fam-1', category_id: 'cat-6', amount: 50000, month: 2, year: 2026, created_at: '', category: demoCategories[5], spent: 47000 },
    { id: 'bud-7', family_id: 'fam-1', category_id: 'cat-7', amount: 10000, month: 2, year: 2026, created_at: '', category: demoCategories[6], spent: 7500 },
    { id: 'bud-8', family_id: 'fam-1', category_id: 'cat-8', amount: 10000, month: 2, year: 2026, created_at: '', category: demoCategories[7], spent: 8500 },
    { id: 'bud-9', family_id: 'fam-1', category_id: 'cat-9', amount: 8000, month: 2, year: 2026, created_at: '', category: demoCategories[8], spent: 5000 },
    { id: 'bud-10', family_id: 'fam-1', category_id: 'cat-10', amount: 45000, month: 2, year: 2026, created_at: '', category: demoCategories[9], spent: 45000 },
    { id: 'bud-11', family_id: 'fam-1', category_id: 'cat-11', amount: 20000, month: 2, year: 2026, created_at: '', category: demoCategories[10], spent: 18000 },
];

// Monthly data for charts (last 6 months)
export const monthlyChartData = [
    { month: 'Sep', income: 280000, expenses: 195000 },
    { month: 'Oct', income: 295000, expenses: 210000 },
    { month: 'Nov', income: 310000, expenses: 225000 },
    { month: 'Dec', income: 330000, expenses: 285000 },
    { month: 'Jan', income: 315000, expenses: 205000 },
    { month: 'Feb', income: 330000, expenses: 204200 },
];

// 12-month trend data
export const trendData = [
    { month: 'Mar', income: 260000, expenses: 180000 },
    { month: 'Apr', income: 270000, expenses: 190000 },
    { month: 'May', income: 275000, expenses: 195000 },
    { month: 'Jun', income: 280000, expenses: 200000 },
    { month: 'Jul', income: 285000, expenses: 188000 },
    { month: 'Aug', income: 275000, expenses: 192000 },
    { month: 'Sep', income: 280000, expenses: 195000 },
    { month: 'Oct', income: 295000, expenses: 210000 },
    { month: 'Nov', income: 310000, expenses: 225000 },
    { month: 'Dec', income: 330000, expenses: 285000 },
    { month: 'Jan', income: 315000, expenses: 205000 },
    { month: 'Feb', income: 330000, expenses: 204200 },
];

// Per-member spending data
export const memberSpendingData = [
    { name: 'තාත්තා', spending: 88700, color: '#10B981' },
    { name: 'අම්මා', spending: 57500, color: '#3B82F6' },
    { name: 'Malith', spending: 33500, color: '#F59E0B' },
    { name: 'Nethmi', spending: 22000, color: '#8B5CF6' },
];
