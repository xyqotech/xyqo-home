import { NextResponse, type NextRequest } from 'next/server';
import { pickLocale } from './lib/i18n';

// Ne traite que « / » : /contract-reader, /api, /_next et les fichiers statiques ne passent jamais ici.
export function middleware(request: NextRequest) {
  const locale = pickLocale(request.headers.get('accept-language'));
  return NextResponse.redirect(new URL(`/${locale}${request.nextUrl.search}`, request.url), 307);
}

export const config = { matcher: ['/'] };
