import { NextResponse } from 'next/server';

// GET /api/transactions - List transactions
export async function GET() {
    // TODO: Replace with Supabase query when credentials are configured
    // const supabase = await createClient();
    // const { data, error } = await supabase
    //   .from('transactions')
    //   .select('*, category:categories(*), member:family_members(*)')
    //   .order('date', { ascending: false });

    return NextResponse.json({ message: 'Configure Supabase credentials to enable API' }, { status: 200 });
}

// POST /api/transactions - Create transaction
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { type, amount, category_id, member_id, date, description, is_recurring, recurring_interval } = body;

        if (!type || !amount || !category_id || !member_id || !date) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // TODO: Replace with Supabase insert when credentials are configured
        // const supabase = await createClient();
        // const { data, error } = await supabase.from('transactions').insert({...}).select().single();

        return NextResponse.json({
            message: 'Transaction created (demo mode)',
            data: { type, amount, category_id, member_id, date, description, is_recurring, recurring_interval },
        });
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
}
