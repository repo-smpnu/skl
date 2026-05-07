import { createServerClient } from '@/lib/supabase/server';

/**
 * Search student by NIS (exact match only - no bulk exposure).
 */
export async function searchStudentByNis(nis) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('siswa')
    .select(`
      id,
      nis,
      nama,
      jenis_kelamin,
      tanggal_lahir,
      status,
      kelas_id,
      kelas:kelas_id (
        id,
        nama_kelas
      )
    `)
    .eq('nis', nis.trim())
    .single();

  if (error) {
    if (error.code === 'PGRST116') return { data: null, error: null }; // no rows
    return { data: null, error: error.message };
  }

  return { data, error: null };
}

/**
 * Get student by ID (used for PDF generation).
 */
export async function getStudentById(id) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('siswa')
    .select(`
      id,
      nis,
      nama,
      jenis_kelamin,
      tanggal_lahir,
      status,
      kelas_id,
      kelas:kelas_id (
        id,
        nama_kelas
      )
    `)
    .eq('id', id)
    .single();

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

/**
 * Get all students (admin only).
 */
export async function getAllStudents({ page = 1, limit = 20, search = '' } = {}) {
  const supabase = createServerClient();
  const offset = (page - 1) * limit;

  let query = supabase
    .from('siswa')
    .select(`
      id, nis, nama, jenis_kelamin, tanggal_lahir, status,
      kelas:kelas_id (id, nama_kelas)
    `, { count: 'exact' })
    .order('nama', { ascending: true })
    .range(offset, offset + limit - 1);

  if (search) {
    query = query.or(`nama.ilike.%${search}%,nis.ilike.%${search}%`);
  }

  const { data, error, count } = await query;

  if (error) return { data: [], count: 0, error: error.message };
  return { data, count, error: null };
}

/**
 * Update student graduation status.
 */
export async function updateStudentStatus(id, status) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('siswa')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

/**
 * Upsert student (for CSV import).
 */
export async function upsertStudents(students) {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('siswa')
    .upsert(students, { onConflict: 'nis' });

  if (error) return { data: null, error: error.message };
  return { data, error: null };
}

/**
 * Get graduation stats summary.
 */
export async function getGraduationStats() {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from('siswa')
    .select('status');

  if (error) return { total: 0, lulus: 0, tidakLulus: 0, error: error.message };

  const total = data.length;
  const lulus = data.filter(s => s.status === 'lulus').length;
  const tidakLulus = data.filter(s => s.status === 'tidak_lulus').length;

  return { total, lulus, tidakLulus, error: null };
}
