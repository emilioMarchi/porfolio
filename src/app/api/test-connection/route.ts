import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { r2Client } from '@/lib/r2';
import { ListBucketsCommand } from '@aws-sdk/client-s3';

export async function GET() {
  const status = {
    supabase: { connected: false, message: '', error: null as any },
    r2: { connected: false, message: '', error: null as any },
  };

  // 1. Probar Supabase (hacer una consulta simple a la tabla de proyectos)
  try {
    const { data, error } = await supabase.from('projects').select('count', { count: 'exact', head: true });
    if (error) throw error;
    status.supabase.connected = true;
    status.supabase.message = 'Conexión a Supabase exitosa.';
  } catch (err: any) {
    status.supabase.connected = false;
    status.supabase.message = 'Error al conectar con Supabase. Verifica tu URL y la clave anon.';
    status.supabase.error = err.message || err;
  }

  // 2. Probar Cloudflare R2 (intentar listar buckets o realizar una llamada mínima)
  try {
    const command = new ListBucketsCommand({});
    await r2Client.send(command);
    status.r2.connected = true;
    status.r2.message = 'Conexión a Cloudflare R2 exitosa (las credenciales de lectura/escritura son correctas).';
  } catch (err: any) {
    status.r2.connected = false;
    status.r2.message = 'Error al conectar con Cloudflare R2. Verifica tus claves de acceso y el endpoint.';
    status.r2.error = err.message || err;
  }

  const overallSuccess = status.supabase.connected && status.r2.connected;

  return NextResponse.json(
    {
      success: overallSuccess,
      status,
      timestamp: new Date().toISOString(),
    },
    { status: overallSuccess ? 200 : 500 }
  );
}
