import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { r2Client } from '@/lib/r2';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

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
    const { filename, contentType } = await request.json();

    if (!filename || !contentType) {
      return NextResponse.json({ error: 'Faltan filename o contentType' }, { status: 400 });
    }

    const bucketName = process.env.R2_BUCKET_NAME;
    if (!bucketName) {
      throw new Error('R2_BUCKET_NAME no está configurado en las variables de entorno.');
    }

    // Nombre único del archivo para evitar colisiones
    const uniqueKey = `uploads/${Date.now()}-${filename}`;

    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: uniqueKey,
      ContentType: contentType,
    });

    // Generar URL firmada válida por 3600 segundos (1 hora)
    const signedUrl = await getSignedUrl(r2Client, command, { expiresIn: 3600 });
    
    // URL pública para acceder al archivo una vez subido
    const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}/${uniqueKey}`;

    return NextResponse.json({
      uploadUrl: signedUrl,
      publicUrl,
      key: uniqueKey,
    });
  } catch (error: any) {
    console.error('Error al generar la presigned URL de R2:', error);
    return NextResponse.json(
      { error: 'Error al generar la URL de subida', details: error.message },
      { status: 500 }
    );
  }
}
