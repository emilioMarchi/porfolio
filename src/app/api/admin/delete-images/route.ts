import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { r2Client } from '@/lib/r2';
import { DeleteObjectsCommand } from '@aws-sdk/client-s3';

// POST /api/admin/delete-images
// Body: { urls: string[] } — URLs públicas de R2 a eliminar.
// Elimina los objetos del bucket y devuelve la cantidad borrada.
export async function POST(request: Request) {
  // 1. Proteger ruta mediante Supabase Auth
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  try {
    const { urls } = await request.json();

    if (!Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json({ error: 'Falta el array de urls' }, { status: 400 });
    }

    const bucketName = process.env.R2_BUCKET_NAME;
    const publicBase = process.env.NEXT_PUBLIC_R2_PUBLIC_URL;
    if (!bucketName || !publicBase) {
      throw new Error('R2_BUCKET_NAME o NEXT_PUBLIC_R2_PUBLIC_URL no están configurados.');
    }

    // Convertir URLs públicas a claves del bucket. Solo se aceptan claves dentro de uploads/
    const keys = urls
      .filter((url): url is string => typeof url === 'string' && url.startsWith(`${publicBase}/`))
      .map((url) => url.slice(publicBase.length + 1).split('?')[0])
      .filter((key) => key.startsWith('uploads/'));

    if (keys.length === 0) {
      return NextResponse.json({ deleted: 0 });
    }

    // DeleteObjects admite hasta 1000 claves por llamada
    await r2Client.send(
      new DeleteObjectsCommand({
        Bucket: bucketName,
        Delete: {
          Objects: keys.map((Key) => ({ Key })),
          Quiet: true,
        },
      })
    );

    return NextResponse.json({ deleted: keys.length });
  } catch (error: any) {
    console.error('Error al eliminar imágenes de R2:', error);
    return NextResponse.json(
      { error: 'Error al eliminar las imágenes', details: error.message },
      { status: 500 }
    );
  }
}
