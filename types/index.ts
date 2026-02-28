export interface Profile {
  id: string;
  full_name: string;
  display_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  role: 'admin' | 'member';
  family_id: string | null;
  created_at: string;
}

export interface Family {
  id: string;
  name: string;
  invite_code: string;
  created_by: string;
  currency: string;
  created_at: string;
}

export interface FamilyMember {
  id: string;
  family_id: string;
  user_id: string;
  role: 'admin' | 'member' | 'child' | 'dependent';
  nickname: string | null;
  joined_at: string;
  profile?: Profile;
}

export interface Category {
  id: string;
  family_id: string;
  name: string;
  name_si: string | null;
  type: 'income' | 'expense';
  icon: string | null;
  color: string | null;
  is_default: boolean;
  created_at: string;
}

export interface Transaction {
  id: string;
  family_id: string;
  member_id: string;
  category_id: string;
  amount: number;
  type: 'income' | 'expense';
  description: string | null;
  date: string;
  is_recurring: boolean;
  recurring_interval: 'monthly' | 'weekly' | null;
  created_by: string;
  created_at: string;
  category?: Category;
  member?: FamilyMember;
}

export interface Budget {
  id: string;
  family_id: string;
  category_id: string;
  amount: number;
  month: number;
  year: number;
  created_at: string;
  category?: Category;
  spent?: number;
}

export type Language = 'en' | 'si';

export interface TranslationStrings {
  [key: string]: {
    en: string;
    si: string;
  };
}
