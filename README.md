# Nova Bread

## Ejecutar localmente

```powershell
npm.cmd install
npm.cmd run dev
```

## Despliegue en Netlify

Conecta el repositorio de GitHub con Netlify. La configuración de `netlify.toml`
instala las dependencias desde `pnpm-lock.yaml`, ejecuta `pnpm run build` y
publica el directorio `dist/`. No es necesario subir los archivos compilados a
GitHub.

## Chat web y contacto por WhatsApp

El asistente de la página es un chatbot sencillo basado en opciones y palabras
clave. Responde sobre diagnóstico, elaboración de manuales, acompañamiento y
medios de pago directamente en el navegador; no necesita servidor ni envía los
mensajes a un servicio externo.

El número público del negocio ya está configurado. Si necesitas cambiarlo:

1. Copia `.env.example` a `.env`.
2. Define `VITE_WHATSAPP_NUMBER` con el número público del negocio, con código
   de país y solo dígitos (sin `+`, espacios ni guiones).
3. Vuelve a generar y desplegar el sitio con `npm.cmd run build`.

En Netlify también puedes definir `VITE_WHATSAPP_NUMBER` como variable de entorno
del sitio antes de desplegar; si no la defines, se usa el número configurado en
la aplicación.

El botón de traspaso abre WhatsApp con el último mensaje del visitante
prellenado. No se envía la conversación automáticamente: el visitante decide
enviar el mensaje y continúa la atención una persona desde WhatsApp.
