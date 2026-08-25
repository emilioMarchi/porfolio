import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export const revalidate = 60;

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('cv_url')
      .not('cv_url', 'is', null)
      .order('updated_at', { ascending: false })
      .limit(1)
      .single();

    if (error || !data?.cv_url) {
      return NextResponse.json({ error: 'CV no disponible' }, { status: 404 });
    }

    return NextResponse.redirect(data.cv_url, {
      headers: {
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Error al obtener el CV' }, { status: 500 });
  }
}
