# Casa en arriendo en Chada

Página estática en HTML, CSS y JavaScript, sin instalación ni dependencias.

## Archivos

- `index.html`: contenido
- `css/estilos.css`: diseño; colores, letras y espacios están al inicio como variables
- `js/config.js`: **contacto y mensaje de WhatsApp (lo único que normalmente editarás)**
- `js/sitio.js`: menú, animaciones y visor de fotos
- `img/`: cada foto en tres tamaños (`-480`, `-900` y completa), ícono y `compartir.jpg`

## Verla en tu computador

Abre `index.html` con doble clic. La tipografía Fraunces se carga desde Google Fonts, así que necesita Internet; sin conexión se usa Georgia.

## Publicación

Está en https://matedous.github.io/casa-arriendo-chada/ con GitHub Pages. Cada cambio que subas a la rama `main` se publica solo en unos minutos.

Si la mueves a otro dominio, cambia esa dirección en `index.html` (`canonical`, `og:url` y `og:image`).
Para revisar o refrescar la vista previa de Facebook: https://developers.facebook.com/tools/debug/

## Cambiar el contacto

Edita `js/config.js`. Si dejas vacíos WhatsApp, teléfono y correo, la página muestra un aviso en vez de botones.
Si cambias el número, cámbialo también en `index.html` (busca `56992275778`): ahí está el respaldo para navegadores sin JavaScript.

## Cambiar el precio

Busca `430.000` en `index.html`; aparece en el título, las descripciones, el inicio, la sección de precio y el pie.

## De dónde viene cada foto

Los originales se llaman `WhatsApp Image 2026-12-26 at 14.41.` más lo indicado:

| Foto del sitio | Original | Ajuste |
|---|---|---|
| fachada | 19 (1) | Encuadre |
| casa-terreno | 18 (2) | Ninguno |
| estacionamiento | 19 (2) | Encuadre |
| ambiente-ventanal | 21 | Ninguno |
| ambiente-lavaplatos | 21 (2) | Llave difuminada |
| habitacion-esquina | 20 | Patente difuminada |
| habitacion-ventana | 20 (2) | Ninguno |
| bano-lavamanos | 20 (4) | Ninguno |
| bano-tina | 21 (3) | Ninguno |
| patio-cerros | 20 (1) | Encuadre |
| porton | 19 | Encuadre |
| bajo-techo | 19 (3) | Ninguno |

No subas los originales de 21 (2) ni 20: muestran una llave y una patente legibles.
