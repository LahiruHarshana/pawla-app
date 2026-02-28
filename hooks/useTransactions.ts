'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Transaction } from '@/types';

export function useTransactions() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTransactions = useCallback(async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/transactions');
            const data = await res.json();
            if (data.transactions) {
                setTransactions(data.transactions);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch transactions');
        } finally {
            setLoading(false);
        }
    }, []);

    const addTransaction = async (transaction: Partial<Transaction>) => {
        try {
            // Optimistic update
            const optimistic = { ...transaction, id: `temp-${Date.now()}` } as Transaction;
            setTransactions((prev) => [optimistic, ...prev]);

            const res = await fetch('/api/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(transaction),
            });
            const data = await res.json();

            // Replace optimistic with real data
            if (data.data) {
                setTransactions((prev) =>
                    prev.map((tx) => (tx.id === optimistic.id ? data.data : tx))
                );
            }

            return data.data;
        } catch (err) {
            // Rollback
            setTransactions((prev) => prev.filter((tx) => !tx.id.startsWith('temp-')));
            setError(err instanceof Error ? err.message : 'Failed to add transaction');
            throw err;
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    return { transactions, loading, error, addTransaction, refetch: fetchTransactions };
}
