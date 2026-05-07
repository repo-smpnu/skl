import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { upsertStudents } from '@/lib/services/studentService';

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

export async function POST(request) {
  try {
    const user = await verifyAdmin(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized.' }, { status: 401 });
    }

    const { students } = await request.json();

    if (!Array.isArray(students) || students.length === 0) {
      return NextResponse.json({ success: false, message: 'Data siswa tidak valid.' }, { status: 400 });
    }

    // Validate and sanitize each student
    const sanitized = students
      .filter(s => s.nis && s.nama)
      .map(s => ({
        nis: String(s.nis).trim(),
        nama: String(s.nama).trim(),
        jenis_kelamin: s.jenis_kelamin ? String(s.jenis_kelamin).trim() : null,
        tanggal_lahir: s.tanggal_lahir || null,
        status: s.status || 'aktif',
      }));

    if (sanitized.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Tidak ada data valid. Pastikan kolom nis dan nama terisi.' },
        { status: 400 }
      );
    }

    const { error } = await upsertStudents(sanitized);

    if (error) {
      return NextResponse.json({ success: false, message: error }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data: { imported: sanitized.length },
      message: `${sanitized.length} data siswa berhasil diimpor.`,
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Server error.' }, { status: 500 });
  }
}
