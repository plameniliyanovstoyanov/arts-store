import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.redirect('/favicon.svg', 308);
}
