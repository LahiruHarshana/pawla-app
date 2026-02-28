import { type NextRequest, NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
    // Skip auth check if Supabase is not configured
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl || supabaseUrl === 'your_supabase_url_here') {
        return NextResponse.next();
    }

    // Use Supabase middleware when credentials are configured
    const { updateSession } = await import('@/lib/supabase/middleware');
    return await updateSession(request);
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
