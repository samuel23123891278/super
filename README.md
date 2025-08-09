
# Comparador - GitHub Pages package

Esta carpeta contiene los archivos listos para subir a un repositorio de GitHub y publicar con **GitHub Pages**.

## Archivos incluidos
- `index.html` : tu HTML (modificado para compatibilidad con WebView y mobile).
- `manifest.json` : PWA manifest (para TWA / instalación).
- `service-worker.js` : SW básico (network-first) para obtener datos actualizados pero permitir fallback.
- `README.md` : este archivo.

## Pasos para publicar en GitHub Pages
1. Crea un repositorio nuevo en GitHub (público o privado).
2. Sube el contenido de esta carpeta (`index.html`, `manifest.json`, `service-worker.js`) a la rama `main`.
   - Puedes arrastrar y soltar los archivos en la interfaz web de GitHub o usar git:
     ```bash
     git init
     git add .
     git commit -m "Initial commit - comparador"
     git branch -M main
     git remote add origin https://github.com/tuUsuario/tuRepo.git
     git push -u origin main
     ```
3. En la página del repositorio en GitHub -> Settings -> Pages:
   - En *Source* selecciona `main` branch y la carpeta `/ (root)` y guarda.
   - Tras unos segundos tendrás disponible la URL: `https://tuUsuario.github.io/tuRepo/`
4. Abre esa URL en el navegador y comprueba que la app carga correctamente y los botones funcionan.

## Usar Website2APK
- En Website2APK, en lugar de apuntar a Google Sites, usa la URL de GitHub Pages `https://tuUsuario.github.io/tuRepo/`.
- Asegúrate de habilitar las opciones:
  - **Enable JavaScript**
  - **Allow file access**
  - **Enable hardware acceleration** (opcional)
  - Si Website2APK pide permisos, marca **CAMERA** y **RECORD_AUDIO** si usas esas funciones.
- Si Website2APK ofrece opción "bundle local files", no es necesario si tu GitHub Pages sirve los archivos; pero empaquetar localmente evita depender de internet.

## Nota sobre siempre-online y actualizaciones
- Este paquete usa una estrategia *network-first* en el service worker: intentará siempre traer la versión más reciente desde la red (útil para precios actualizados).
- Si quieres que la app muestre siempre la última versión sin cache agresiva, puedes borrar o ajustar la lógica del service worker.

## Publicar en Play Store (opcional)
- Para Play Store te recomiendo usar **TWA (Trusted Web Activity)** para envolver tu GitHub Pages y cumplir con políticas de Play.
- También tendrás que crear una **privacy policy** si la app usa cámara/micrófono o recoge datos del usuario.
- Si quieres, puedo preparar el proyecto TWA listo para compilar.

---
Si quieres que incluya iconos (192x192 y 512x512) dímelo y los genero.
