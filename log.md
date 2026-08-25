# Configuración CORS para Cloudflare R2

Para solucionar el error de CORS al subir archivos directamente a R2 desde el frontend, configura la siguiente política CORS en la configuración de tu Bucket dentro del panel de Cloudflare R2 (Pestaña "Settings" -> "CORS Policy"):

```json
[
  {
    "AllowedOrigins": [
      "http://localhost:3000",
      "http://127.0.0.1:3000"
    ],
    "AllowedMethods": ["PUT", "GET", "HEAD", "OPTIONS"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": [],
    "MaxAgeSeconds": 3000
  }
]
```

## Pasos para aplicar:
1. Inicia sesión en Cloudflare.
2. Ve a **R2** -> Selecciona tu Bucket.
3. Haz clic en **Settings** (Configuración).
4. Busca **CORS Policy** y haz clic en **Add CORS Policy** (o **Edit CORS Policy**).
5. Pega el bloque JSON de arriba y presiona **Save** (Guardar).