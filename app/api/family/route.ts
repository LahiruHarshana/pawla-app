import { NextResponse } from 'next/server';

// GET /api/family - Get family info
export async function GET() {
    return NextResponse.json({ message: 'Configure Supabase credentials to enable API' }, { status: 200 });
}

// POST /api/family - Create family
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name } = body;

        if (!name) {
            return NextResponse.json({ error: 'Family name is required' }, { status: 400 });
        }

        return NextResponse.json({
            message: 'Family created (demo mode)',
            data: { name, invite_code: Math.random().toString(36).substring(2, 10) },
        });
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
}

// PUT /api/family - Update family
export async function PUT(request: Request) {
    try {
        const body = await request.json();
        return NextResponse.json({ message: 'Family updated (demo mode)', data: body });
    } catch {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }
}
