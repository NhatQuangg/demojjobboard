import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const method = request.method;
  const userAgent = request.headers.get('user-agent') || 'Unknown';
  const ip = getClientIP(request);
  
  // Tạo log message
  const logMessage = `${method} ${pathname}${search} - IP: ${ip} - User-Agent: ${userAgent}`;
  
  // Log ra console (sẽ hiển thị trong terminal server)
  console.log(`[MIDDLEWARE] ${new Date().toISOString()} - ${logMessage}`);
  
  return NextResponse.next();
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  const cfConnectingIP = request.headers.get('cf-connecting-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIP) {
    return realIP;
  }
  
  if (cfConnectingIP) {
    return cfConnectingIP;
  }
  
  return 'Unknown IP';
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};