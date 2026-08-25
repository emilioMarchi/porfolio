import { S3Client } from '@aws-sdk/client-s3';

const r2Endpoint = process.env.R2_ENDPOINT;
const r2AccessKeyId = process.env.R2_ACCESS_KEY_ID;
const r2SecretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

// Validamos solo si no estamos en build estático y se requiere explícitamente el backend
const isConfigured = r2Endpoint && r2AccessKeyId && r2SecretAccessKey;

if (!isConfigured && process.env.NODE_ENV === 'development') {
  console.warn(
    'Faltan variables de entorno de Cloudflare R2. La subida de archivos no funcionará hasta que estén configuradas.'
  );
}

export const r2Client = new S3Client({
  region: 'auto',
  endpoint: r2Endpoint || 'https://placeholder.r2.cloudflarestorage.com',
  credentials: {
    accessKeyId: r2AccessKeyId || 'placeholder-id',
    secretAccessKey: r2SecretAccessKey || 'placeholder-secret',
  },
});
