import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/utils/qrUtils';
import { getStudentById } from '@/lib/services/studentService';

export async function GET(request, { params }) {
  try {
    const { token } = await params;
    const { valid, studentId } = verifyToken(token);

    if (!valid) {
      return NextResponse.json(
        { success: false, data: null, message: 'Token tidak valid atau telah dimodifikasi.' },
        { status: 400 }
      );
    }

    const { data: student, error } = await getStudentById(studentId);

    if (error || !student) {
      return NextResponse.json(
        { success: false, data: null, message: 'Siswa tidak ditemukan.' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        nama: student.nama,
        nis: student.nis,
        status: student.status,
        kelas: student.kelas?.nama_kelas,
      },
      message: 'Token valid.',
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, data: null, message: 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}
