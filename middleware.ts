import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const rol = request.cookies.get('user_role')?.value;
    const token = request.cookies.get('auth_token')?.value;
    const { pathname } = request.nextUrl;

    // Redirigir al login si se intenta entrar a admin sin rol ADMIN o sin token
    if (pathname.startsWith('/admin')) {
        if (!token || rol !== 'ADMIN') {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};