import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { r2Client } from '@/lib/r2';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export const dynamic = 'force-dynamic';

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

    const bucketName = process.env.R2_BUCKET_NAME;
    if (!bucketName) {
      return NextResponse.json({ error: 'R2_BUCKET_NAME no configurado' }, { status: 500 });
    }

    // La cv_url guardada es una URL pública; extraemos la key del objeto en el bucket
    const key = new URL(data.cv_url).pathname.replace(/^\/+/, '');

    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: key,
      ResponseContentDisposition: 'inline; filename="cv.pdf"',
    });

    // URL firmada válida por 5 minutos
    const signedUrl = await getSignedUrl(r2Client, command, { expiresIn: 300 });

    return NextResponse.redirect(signedUrl, {
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Error al obtener el CV' }, { status: 500 });
  }
}
