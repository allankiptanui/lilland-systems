import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// Refreshes the Supabase session and gates /demos and /admin behind login.
// Admin ROLE is enforced separately in app/admin/layout.tsx and the admin API.
export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)!,
    {
      cookies: {
        getAll() { return request.cookies.getAll(); },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          Object.entries(headers ?? {}).forEach(([k, v]) => response.headers.set(k, v));
        }
      }
    }
  );

  const { data } = await supabase.auth.getClaims();
  const authed = !!data?.claims;
  const path = request.nextUrl.pathname;

  if (!authed && (path.startsWith('/demos') || path.startsWith('/admin'))) {
    const url = request.nextUrl.clone();
    url.pathname = path.startsWith('/admin') ? '/login' : '/signup';
    url.search = '';
    url.searchParams.set('next', path);
    return NextResponse.redirect(url);
  }
  if (authed && (path === '/login' || path === '/signup')) {
    const url = request.nextUrl.clone();
    url.pathname = '/portfolio';
    url.search = '';
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = { matcher: ['/demos/:path*', '/admin/:path*', '/login', '/signup'] };
