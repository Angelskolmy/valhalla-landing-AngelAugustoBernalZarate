# Vortiq Systems — Landing page

Landing page de una sola página para presentar servicios de auditoría de software, preguntas frecuentes y suscripción al boletín.

## Datos de entrega

- **Nombre completo:** [Angel Augusto Bernal Zarate]
- **Clan:** [Ubuntu]
- **Cohorte:** [8]
- **Repositorio:** [ASSETS\img]
- **Sitio publicado:** [Agregar URL de GitHub Pages]

## Vista previa y validación

El entregable solicita estas tres evidencias. Guárdalas en `docs/screenshots/` y actualiza los enlaces cuando estén disponibles:

| Evidencia | Qué debe mostrar | Archivo sugerido | Estado |
|---|---|---|---|
| Vista móvil | La página a 375 px de ancho | `ASSETS\img\Screenshot From 2026-12-09 10-03-41.png` | Pendiente |
| Vista de escritorio | La página a 1440 px de ancho | `ASSETS\img\image.png` | Pendiente |
| Validador W3C | El resultado de validar el HTML | `ASSETS\img\Captura de pantalla 2026-12-10 073735.png` | Pendiente |

## Secciones

- Navegación y presentación principal.
- Sección “Nosotros” con imagen.
- Servicios presentados en una lista.
- Preguntas frecuentes en un acordeón y formulario de boletín.
- Testimonios y pie de página.

## Tecnologías

- HTML5 y CSS3.
- Bootstrap para la grilla responsiva y el acordeón.
- Bootstrap Bundle para los componentes interactivos de navegación y acordeón.
- Google Fonts: Inter.

No se requiere npm para abrir el proyecto. Se puede servir `index.html` con una extensión de servidor local, por ejemplo Live Server.

## Decisiones técnicas

1. **HTML semántico:** se usan elementos como `header`, `nav`, `main`, `section` y `footer` para identificar las áreas de la página. Los grupos de servicios y enlaces se expresan como listas.
2. **Grilla y Flexbox:** la grilla de Bootstrap organiza las columnas en pantallas grandes y las apila en pantallas pequeñas. Flexbox se usa para alinear elementos relacionados, como los iconos y su texto.
3. **Acordeón accesible:** las preguntas frecuentes usan los atributos `data-bs-toggle`, `data-bs-target` y `aria-controls` de Bootstrap. El comportamiento interactivo depende del Bootstrap Bundle incluido en la página.

## Diseño adaptable

La página combina la grilla responsiva de Bootstrap con reglas propias en `CSS/styles.css`. Las columnas se apilan en pantallas pequeñas y se distribuyen en dos columnas en pantallas grandes. Las capturas de 375 px y 1440 px quedan pendientes de agregar.

## Plus y uso de IA

- **Plus A — sección de precios:** no implementada actualmente.
- **Uso de IA:** sí. Se utilizó como apoyo puntual para consultas sobre CSS, Bootstrap, diseño responsivo y depuración de la interfaz; la implementación y sus decisiones deben ser revisadas y comprendidas por quien presenta el proyecto. La recopilación de prompts está en [`PROMPTS.md`](./PROMPTS.md); el análisis ampliado solicitado para el Plus B queda pendiente.

## Retos encontrados

- Ajustar rutas de imágenes relativas a la ubicación de la hoja de estilos.
- Evitar que márgenes personalizados desborden las columnas de Bootstrap.
- Mantener legibles y alineados los componentes en tamaños de pantalla distintos.
- Personalizar el acordeón de Bootstrap para que coincida con la paleta del sitio.

## Cumplimiento ISO-7Q

La conformidad con ISO-7Q queda pendiente de verificación: el material de la prueba no proporciona criterios verificables ni evidencia de una auditoría independiente que permita confirmar ese cumplimiento.
