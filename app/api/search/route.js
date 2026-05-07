import { NextResponse } from 'next/server';
import { searchStudentByNis } from '@/lib/services/studentService';

// Rate limiting simple store (resets on cold start)
const rateLimitStore = new Map();
const RATE_LIMIT = 10; // max requests
const RATE_WINDOW = 60 * 1000; // per 1 minute

function isRateLimited(ip) {
  const now = Date.now();
  const key = ip || 'unknown';
  const entry = rateLimitStore.get(key) || { count: 0, resetAt: now + RATE_WINDOW };

  if (now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_WINDOW });
    return false;
  }

  if (entry.count >= RATE_LIMIT) return true;

  entry.count++;
  rateLimitStore.set(key, entry);
  return false;
}

export async function POST(request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, data: null, message: 'Terlalu banyak permintaan. Coba lagi dalam 1 menit.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { nis } = body;

    if (!nis || typeof nis !== 'string') {
      return NextResponse.json(
        { success: false, data: null, message: 'NIS tidak boleh kosong.' },
        { status: 400 }
      );
    }

    const sanitizedNis = nis.trim().slice(0, 20);

    if (!sanitizedNis) {
      return NextResponse.json(
        { success: false, data: null, message: 'NIS tidak valid.' },
        { status: 400 }
      );
    }

    const { data, error } = await searchStudentByNis(sanitizedNis);

    if (error) {
      console.error('Search error:', error);
      return NextResponse.json(
        { success: false, data: null, message: 'Terjadi kesalahan pada server.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data: data || null, message: data ? 'Siswa ditemukan.' : 'Siswa tidak ditemukan.' });
  } catch (err) {
    console.error('API /search error:', err);
    return NextResponse.json(
      { success: false, data: null, message: 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}
