'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Family, FamilyMember } from '@/types';

export function useFamily() {
    const [family, setFamily] = useState<Family | null>(null);
    const [members, setMembers] = useState<FamilyMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchFamily = useCallback(async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/family');
            const data = await res.json();
            if (data.family) {
                setFamily(data.family);
                setMembers(data.members || []);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch family');
        } finally {
            setLoading(false);
        }
    }, []);

    const createFamily = async (name: string) => {
        try {
            const res = await fetch('/api/family', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name }),
            });
            const data = await res.json();
            setFamily(data.data);
            return data.data;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create family');
            throw err;
        }
    };

    useEffect(() => {
        fetchFamily();
    }, [fetchFamily]);

    return { family, members, loading, error, createFamily, refetch: fetchFamily };
}
