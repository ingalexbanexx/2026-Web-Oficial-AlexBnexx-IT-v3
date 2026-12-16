# Alexbanexx IT · Proyecto final de Desarrollo Web

Portafolio del Ing. Marcelo Alejandro Banega en San Salvador de Jujuy, Argentina. Presenta su trayectoria, servicios de consultoría informática y proyectos de infraestructura y software.

**[Ver sitio en Vercel](https://alexbanexx-it-v3.vercel.app/)** · [Repositorio público](https://github.com/ingalexbanexx/2026-Web-Oficial-AlexBnexx-IT-v3) · [Historial de commits](https://github.com/ingalexbanexx/2026-Web-Oficial-AlexBnexx-IT-v3/commits/main/)

## Ejecución local

1. Instalá Git y Node.js 22 o 24 con npm. Abrí una terminal en la carpeta donde guardarás el proyecto.
2. Cloná e instalá las versiones fijadas en el archivo de bloqueo.

   ```sh
   git clone https://github.com/ingalexbanexx/2026-Web-Oficial-AlexBnexx-IT-v3.git
   cd 2026-Web-Oficial-AlexBnexx-IT-v3
   npm ci
   npm run build
   ```

3. Abrí la carpeta en VS Code. Sobre `index.html`, elegí **Open with Live Server**. También podés abrirlo directamente en el navegador. El CSS compilado ya está incluido.
4. Para editar, ejecutá `npm run watch` y modificá los parciales de `scss/`. Detené el proceso con Ctrl+C. El comando de compilación es `sass --no-source-map scss/main.scss styles/style.css`. Guardá en Git tanto las fuentes como el CSS generado.

## Páginas

| Archivo | Contenido |
| --- | --- |
| [index.html](index.html) | Inicio, video y accesos destacados |
| [pages/sobre-nosotros.html](pages/sobre-nosotros.html) | Sobre mí, formación y experiencia |
| [pages/servicios.html](pages/servicios.html) | Catálogo de servicios |
| [pages/productos.html](pages/productos.html) | Proyectos y casos de trabajo |
| [pages/contacto.html](pages/contacto.html) | Canales de consulta y preparación de correo |

Desde Inicio se usa `assets/` y desde las páginas internas, `../assets/`. El mismo criterio se aplica a `styles/`. Las imágenes de fondo se resuelven desde el CSS compilado. Las rutas antiguas de Proyectos y Sobre mí tienen redirecciones en [vercel.json](vercel.json).

## Evidencias de la rúbrica

| Criterio | Dónde comprobarlo |
| --- | --- |
| 1. HTML semántico | Revisá en cada archivo la jerarquía de header, nav, main, section, article y footer. |
| 2. SEO | Compará title, description y keywords de los cinco head. La prueba exige cinco valores distintos para cada campo. |
| 3. Imágenes | Buscá los atributos alt en cada img. La prueba detecta ausencias y comprueba las rutas locales. |
| 4. Bootstrap | En cada nav, navbar-expand-xl activa el menú colapsable por debajo de 1200 px. [Cabecera](scss/layout/_header.scss) personaliza el botón y [navegación](scss/layout/_nav.scss) anida enlaces y estados. |
| 5. Responsive | Revisá las columnas en [secciones](scss/layout/_section.scss) y [proyectos](scss/layout/_projects.scss). Probá el menú y el ancho con el procedimiento inferior. |
| 6. SCSS avanzado | [Variables](scss/utilities/_variables.scss), [mixins](scss/utilities/_mixins.scss) como flex-layout y respond-up, [placeholders](scss/utilities/_placeholders.scss) y @extend %btn-base en [botones](scss/components/_buttons.scss). |
| 7. Entrada SCSS | [main.scss](scss/main.scss) contiene solo @use. La salida es [style.css](styles/style.css). |
| 8. Animaciones | En Inicio, **Explorar proyectos** usa pulso-acento en [animaciones](scss/components/_animations.scss). En Servicios, las tarjetas del catálogo usan AOS con data-aos="fade-up" al desplazarse. |
| 9. Producción | Usá el enlace de Vercel de la cabecera y recorré el menú. |
| 10. GitHub | Abrí el repositorio en una ventana privada y consultá el historial enlazado arriba. |

## Pruebas reproducibles

Después de compilar, ejecutá desde la raíz del proyecto lo siguiente.

```sh
npx playwright install chromium
npm test
git diff --exit-code -- styles/style.css
```

[La prueba](tests/check.mjs) abre cada página en Chromium a 320, 375, 768, 992, 1024, 1200, 1280 y 1440 px. Compara el ancho del documento con el de la ventana y abre y cierra el menú cuando corresponde. Un cero junto a cada archivo indica que no se acumularon errores. El último comando comprueba que recompilar no cambió el CSS versionado.

La prueba local bloquea las solicitudes externas y usa movimiento reducido. Para completar la revisión visual, abrí el sitio publicado con movimiento habilitado, comprobá ambas animaciones y revisá que los textos no se superpongan. En DevTools → Red, recargá cada página y verificá que CSS, imágenes y scripts carguen sin errores. Desplazate hasta el pie para activar la carga diferida.

## Publicación y alcance

El proyecto está vinculado a Vercel. Al actualizar main, revisá el despliegue de producción y confirmá que corresponda al último commit. Vercel copia index.html, pages, styles y assets a dist sin instalar dependencias. Antes de subir cambios SCSS, ejecutá `npm run build` e incluí el CSS actualizado en el commit.

Bootstrap 5.3.3, Bootstrap Icons 1.11.3 y AOS 2.3.1 están en `assets/vendor/` con sus licencias. Google Fonts y el mapa requieren Internet. El formulario prepara un mensaje con mailto y requiere una aplicación de correo configurada. El visitante debe confirmar el envío allí. El sitio estático no almacena consultas.
