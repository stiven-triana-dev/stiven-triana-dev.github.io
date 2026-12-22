# Portafolio

Sitio personal, desarrollador backend junior (Java · Spring Boot · PostgreSQL) en San Gil, Colombia.

🌐 **En línea:** https://stiven-triana-dev.github.io

## Qué tiene

- **Portada** con mi logo «ST» animado: las letras se dibujan solas, los anillos giran y el logo se inclina con el mouse. Mis roles se escriben y se borran solos.
- **«Problema → Código»** y las palabras gigantes **Backend · Pruebas · Datos · IA**, que se llenan de color al bajar.
- **Terminal interactiva**: eliges un proyecto (UniGest, VisagShop, VisagStock, VisagCompras, VisagTRM, VisagAssist o VisagQA) y "corre" sus pruebas con los nombres reales de sus archivos y su resultado real.
- **Panel en números**: 1.319 pruebas automatizadas, 6 aplicaciones en línea y 6 errores reales encontrados, con barras por proyecto.
- **Servicios** con íconos y **habilidades** con el logo de cada tecnología.
- **Proyectos** en tarjetas; «Ver más» abre una ventana con el problema, las decisiones que tomé y por qué, y el resultado.
- **Certificaciones** en un apartado propio, con el emisor, los temas, la vigencia y el ID de cada una.
- **Mi método de 5 pasos**, que se recorre con flechas o tocando cada paso, sin frenar a quien solo quiere seguir bajando.
- Modo oscuro por defecto y modo claro opcional.

## Tecnologías y por qué

| Tecnología | Para qué | Por qué |
| --- | --- | --- |
| React + Vite | La página | Componentes reutilizables y una compilación rápida. |
| GSAP + ScrollTrigger | Las animaciones atadas al scroll | Permite animaciones precisas y fluidas; desde 2025 es gratis. |
| Lenis | El desplazamiento suave | Pesa muy poco y se integra con ScrollTrigger. |
| simple-icons | Los logos de las tecnologías | Son SVG livianos y se incluyen solo los que uso. |
| CSS propio | El diseño | Sin librerías de estilos: control total y menos peso. |
| GitHub Pages + GitHub Actions | La publicación | Cada push a `main` se publica solo y gratis. |

## Correr en local

```bash
npm install
npm run dev
```

## Editar contenido

Los textos de proyectos, servicios, habilidades, trayectoria y la terminal están en `src/data.js`. Las animaciones están en `src/movimiento.js` y el logo en `src/Logo.jsx`. La hoja de vida descargable está en `public/`.

## Cómo lo mejoré

La primera versión tenía tarjetas con mucho texto: contaba **qué** hice y una lista de tecnologías. Viendo un video sobre cómo presenta su trabajo un programador senior, lo cambié para que cada proyecto muestre **un problema, las decisiones con su porqué y resultados con cifras reales**. Después tomé como referencia un portafolio muy animado y lo adapté a mi estilo: fondo oscuro con mi azul, el logo «ST» en lugar de una foto y animaciones al bajar, sin copiar sus imágenes ni su contenido.

## Lo que aprendí

1. **Animar solo lo que no cuesta.** Mover y desvanecer (`transform` y `opacity`) es barato; animar tamaños, márgenes o fondos hace que la página se trabe. Por eso las tarjetas y los textos solo se desplazan y aparecen; el relleno de las palabras gigantes es la única excepción, y solo se anima mientras están en pantalla.
2. **Respetar «reducir movimiento».** Hay personas a las que las animaciones las marean. Si el sistema lo pide, la página se muestra completa y quieta: las cifras en su valor final y la terminal terminada.
3. **El orden importa con ScrollTrigger.** La sección que se queda fija agrega espacio a la página; las animaciones que estaban debajo calculaban mal su posición hasta que las ordené (`ScrollTrigger.sort()` y `refresh()`).
4. **Medir antes de decir que va fluido.** Medí los cuadros por segundo mientras se baja y encontré tirones que a simple vista no se notaban.
5. **Accesible aunque esté animado.** Los títulos que se arman palabra por palabra tienen su texto completo para los lectores de pantalla, y la ventana de «Ver más» se cierra con Esc y devuelve el foco al botón.
6. **Esconder la espera en vez de sufrirla.** No puedo evitar que Render duerma las aplicaciones gratuitas, pero sí puedo despertarlas apenas alguien abre el portafolio: cuando pulsa «Probar la demo», ya llevan un rato arrancando.

## Problemas que tuve y cómo los resolví

| Problema | Por qué pasaba | Cómo lo resolví |
| --- | --- | --- |
| El título se veía sin espacios («Backendquese»). | Al partir el título en palabras animadas, el espacio quedaba dentro de cada caja y el navegador lo eliminaba. | Poner el espacio fuera de cada palabra. |
| En la vista previa no se veía ninguna animación. | Mi Windows tiene apagados los efectos de animación y el navegador lo respeta. | No era un error: es la versión quieta. Probé las animaciones en otro navegador con el movimiento activado. |
| El menú no marcaba la sección donde iba. | Las animaciones de abajo se crearon antes que la sección fija y no contaban su espacio. | Ordenarlas y recalcularlas al final. |
| Dentro de «Ver más» no se podía bajar con la rueda. | El desplazamiento suave atrapaba la rueda del mouse en toda la página. | Marcar la ventana con `data-lenis-prevent` para que use el desplazamiento normal. |
| La imagen de «Ver más» no hacía la transición al abrirse. | La imagen nueva no tenía tamaño hasta cargar, así que no había desde dónde animarla. | Darle su ancho y alto desde la tarjeta antes de animarla. |
| La página se trababa un poco al bajar. | Desenfoques (`blur`) y sombras grandes en más de 40 tarjetas se recalculaban en cada cuadro. | Quité el efecto vidrio de las tarjetas y cambié los brillos por degradados que se ven igual y cuestan menos. El logo pausa sus animaciones cuando sale de la pantalla. |
| Las imágenes de VisagShop y VisagAssist pesaban 413 KB y 183 KB. | Eran capturas en PNG. | Pasarlas a WebP: 67 KB y 54 KB. |
| Con las animaciones apagadas, «Así pienso cada proyecto» mostraba el paso 05 encima de los demás y no se podían ver los otros. Con animaciones, la página se quedaba fija hasta pasar los 5 pasos. | Los 5 pasos estaban uno sobre otro y solo la animación al bajar los cambiaba. | Cambiarlo por una tarjeta con flechas: quien quiera ver los pasos los pasa, y quien no, sigue bajando. Funciona igual con o sin animaciones. |
| «PROBLEMA» mostraba líneas raras dentro de las letras. | El contorno de texto (`text-stroke`) dibuja las uniones internas de la fuente. | Usar el texto relleno con un color tenue en lugar del contorno. |
| En el iPhone las fotos de los proyectos salían gigantes y la página se corría hacia un lado; en Chrome del computador se veía bien. | Safari dejaba crecer la caja de la foto (con `aspect-ratio`) hasta el tamaño real de la imagen. | Poner la foto con `position: absolute` dentro de la caja, para que la caja no dependa del tamaño de la imagen. |
| En pantallas de menos de 322 px (relojes y celulares muy pequeños) toda la página se descuadraba. | Las tarjetas de certificaciones no podían encogerse por los nombres y códigos largos, y obligaban a toda la página a medir 322 px. | Dejar que el texto se parta (`minmax(0, 1fr)` y `overflow-wrap`), poner el ícono arriba en pantallas pequeñas y ajustar letras y márgenes por debajo de 360 px. Probé de 200 a 1920 px sin que nada se salga. |
| En el iPhone, al tocar un proyecto la foto se quedaba agrandada. | Safari trata el toque como si el mouse siguiera encima (`:hover`). | Hacer ese efecto solo en equipos con mouse. |
| La página se publicaba con Node 22, que deja de tener soporte en abril de 2027. | La versión estaba fija en `deploy.yml` desde que creé el portafolio. | Publicar con Node 24 (soporte hasta abril de 2028). Las dependencias ya estaban fijas en `package-lock.json` y se instalan con `npm ci`. |
| Las demos tardaban hasta un minuto en abrir (UniGest, 67 segundos). | Render apaga las aplicaciones gratuitas tras 15 minutos sin visitas, y despertarlas toma tiempo. | Al cargar el portafolio, `src/despertar.js` hace una petición liviana a la dirección de estado de cada aplicación, una sola vez por visita. Mientras se lee la página, las aplicaciones ya van despertando. |
| La captura del bot VisagTRM era vertical y la tarjeta la habría recortado a la barra del celular. | Las tarjetas muestran la imagen en 16:10, recortada desde la esquina de arriba a la izquierda. | Armé una imagen 16:10 con la captura del chat a la izquierda y el nombre del bot a la derecha, y la guardé en JPEG (134 KB en vez de 600 KB en PNG). |
