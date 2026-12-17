# Audita en la App Store (preparado, sin publicar)

Esta carpeta deja todo listo para empaquetar Audita como app de iPhone con Capacitor.
No se publicó nada: hace falta una cuenta de Apple Developer (99 USD por año) y Xcode en la Mac.

## Pasos, cuando quieras hacerlo

1. Instalar Xcode desde la Mac App Store y Node.js (nodejs.org).
2. En la Terminal, dentro de esta carpeta:
   - `npm install`
   - `npx cap add ios` (solo la primera vez)
   - `npm run ios` (copia la app, la sincroniza y abre Xcode)
3. En Xcode: elegir tu equipo de Apple Developer, poner el ícono (icons/icon-1024.png) y probar en tu iPhone.
4. Subir desde Xcode (Product → Archive) a App Store Connect, con el nombre "Audita: Music Diary".

## Antes de mandarla a revisión

- Apple rechaza apps que son solo una web metida en una caja (regla 4.2). Para pasar conviene sumar algo nativo:
  avisos push nativos (el plugin ya está en package.json), un widget o compartir a Instagram Stories.
- Spotify: en modo desarrollo solo funciona para 5 personas. Para la tienda la búsqueda sigue con MusicBrainz y Apple.
- En Supabase, Auth → URL Configuration: sumar `capacitor://localhost` y `https://manuninn.github.io` a las URL permitidas.
- Hace falta una política de privacidad pública: ya está en la app en #privacidad, falta un mail de contacto.
