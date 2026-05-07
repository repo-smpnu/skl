import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { getAllStudents, updateStudentStatus } from '@/lib/services/studentService';

async function verifyAdmin(request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) return null;

    const token = authHeader.split(' ')[1];
    const supabase = createServerClient();
    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) return null;
    return user;
  } catch {
    return null;
  }
}

export async function GET(request) {
  try {
    const user = await verifyAdmin(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search') || '';

    const { data, count, error } = await getAllStudents({ page, limit, search });

    if (error) {
      return NextResponse.json({ success: false, message: error }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data,
      pagination: { page, limit, total: count, totalPages: Math.ceil(count / limit) },
      message: 'OK',
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Server error.' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const user = await verifyAdmin(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
    }

    const { id, status } = await request.json();
    const validStatuses = ['lulus', 'tidak_lulus', 'aktif'];

    if (!id || !validStatuses.includes(status)) {
      return NextResponse.json({ success: false, message: 'ID atau status tidak valid.' }, { status: 400 });
    }

    const { data, error } = await updateStudentStatus(id, status);

    if (error) {
      return NextResponse.json({ success: false, message: error }, { status: 500 });
    }

    return NextResponse.json({ success: true, data, message: 'Status berhasil diperbarui.' });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Server error.' }, { status: 500 });
  }
}
