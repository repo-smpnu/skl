import { NextResponse } from 'next/server';
import { getStudentById } from '@/lib/services/studentService';
import { generateSklPdf } from '@/lib/services/pdfService';
import { createServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

async function verifyAdminOrPublic(request, studentId) {
  // Allow public access (student downloads their own SKL via ID)
  // In production, add stricter auth if needed
  return true;
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ success: false, message: 'ID tidak valid.' }, { status: 400 });
    }

    // Get student
    const { data: student, error: studentError } = await getStudentById(id);

    if (studentError || !student) {
      return NextResponse.json(
        { success: false, message: 'Siswa tidak ditemukan.' },
        { status: 404 }
      );
    }

    // Only generate SKL for lulus students
    if (student.status?.toLowerCase() !== 'lulus') {
      return NextResponse.json(
        { success: false, message: 'SKL hanya tersedia untuk siswa yang dinyatakan lulus.' },
        { status: 403 }
      );
    }

    // Generate PDF
    const { pdf, token, nomorSurat, error: pdfError } = await generateSklPdf(student);

    if (pdfError || !pdf) {
      console.error('PDF generation failed:', pdfError);
      return NextResponse.json(
        { success: false, message: `Gagal membuat PDF: ${pdfError || 'Unknown error'}` },
        { status: 500 }
      );
    }

    const fileName = `SKL-${student.nama.replace(/\s+/g, '_')}-${student.nis}.pdf`;

    return new NextResponse(pdf, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileName}"`,
        'Content-Length': pdf.length.toString(),
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    console.error('PDF route error:', err);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada server.' },
      { status: 500 }
    );
  }
}
