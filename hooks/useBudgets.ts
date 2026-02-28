'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Budget } from '@/types';

export function useBudgets() {
    const [budgets, setBudgets] = useState<Budget[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchBudgets = useCallback(async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/budgets');
            const data = await res.json();
            if (data.budgets) {
                setBudgets(data.budgets);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch budgets');
        } finally {
            setLoading(false);
        }
    }, []);

    const saveBudget = async (budget: Partial<Budget>) => {
        try {
            const res = await fetch('/api/budgets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(budget),
            });
            const data = await res.json();

            if (data.data) {
                setBudgets((prev) => {
                    const existing = prev.findIndex(
                        (b) =>
                            b.category_id === data.data.category_id &&
                            b.month === data.data.month &&
                            b.year === data.data.year
                    );
                    if (existing >= 0) {
                        const updated = [...prev];
                        updated[existing] = data.data;
                        return updated;
                    }
                    return [...prev, data.data];
                });
            }

            return data.data;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to save budget');
            throw err;
        }
    };

    useEffect(() => {
        fetchBudgets();
    }, [fetchBudgets]);

    return { budgets, loading, error, saveBudget, refetch: fetchBudgets };
}
