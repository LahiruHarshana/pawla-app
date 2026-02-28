import { NextResponse } from 'next/server';

// GET /api/budgets - List budgets
export async function GET() {
    return NextResponse.json({ message: 'Configure Supabase credentials to enable API' }, { status: 200 });
}

// POST /api/budgets - Create or update budget
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { category_id, amount, month, year } = body;

        if (!category_id || !amount || !month || !year) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        return NextResponse.json({
            message: 'Budget saved (demo mode)',
            data: { category_id, amount, month, year },
        });
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
}
