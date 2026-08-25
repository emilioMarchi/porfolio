import { supabase } from '@/lib/supabase';
import PortfolioSPA from '@/components/PortfolioSPA';

export const revalidate = 60;

export default async function Home() {
  let projects: any[] = [];

  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      projects = data;
    }
  } catch (e) {
    console.error('Error al conectar con la base de datos de proyectos:', e);
  }

  return <PortfolioSPA projects={projects} />;
}
