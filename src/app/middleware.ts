import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const authToken = request.cookies.get('auth-storage')?.value

  const { pathname } = request.nextUrl

  const protectedPages = ['/todos']
  const authPages = ['/login', '/register']

  if (!authToken && protectedPages.includes(pathname)) {
    return NextResponse.redirect(new URL('/login', request.url))
  }


  if (authToken && authPages.includes(pathname)) {
    return NextResponse.redirect(new URL('/todos', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [

    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}