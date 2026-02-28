import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatLKR(amount: number): string {
  return new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount).replace('LKR', 'රු.');
}

export function formatLKRShort(amount: number): string {
  if (amount >= 1000000) {
    return `රු. ${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `රු. ${(amount / 1000).toFixed(1)}K`;
  }
  return formatLKR(amount);
}

export function getMonthName(month: number): string {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month - 1] || '';
}

export function getMonthNameSi(month: number): string {
  const months = [
    'ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි',
    'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්'
  ];
  return months[month - 1] || '';
}

export function getBudgetColor(percentage: number): string {
  if (percentage < 70) return '#10B981'; // green
  if (percentage < 90) return '#F59E0B'; // yellow
  return '#EF4444'; // red
}
