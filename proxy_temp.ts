import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

export default async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // /admin/super/* — only super_admin_token accepted
  if (path.startsWith('/admin/super') && path !== '/admin/super/login') {
    const token = request.cookies.get('super_admin_token')?.value;
    if (!token || !(await verifyToken(token))) {
      return NextResponse.redirect(new URL('/admin/super/login', request.url));
    }
  }

  // /admin/* (not /admin/super, not /admin/login) — admin_token OR super_admin_token
  if (
    path.startsWith('/admin') &&
    !path.startsWith('/admin/super') &&
    path !== '/admin/login'
  ) {
    const adminToken = request.cookies.get('admin_token')?.value;
    const superToken = request.cookies.get('super_admin_token')?.value;
    const validAdmin = adminToken && (await verifyToken(adminToken));
    const validSuper = superToken && (await verifyToken(superToken));

    if (!validAdmin && !validSuper) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
