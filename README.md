# GustavoCode 2.0 — Rediseño V2

GustavoCode 2.0, integrado en la rama principal `main` para su revisión en GitHub Pages.
La versión anterior se conserva en el historial de Git (commit `94a58309bf3315c361512f8141f86a3cdaa9ffa9`). No se ha modificado Hostinger.

## Qué incluye

- `index.html`: portada, vista previa móvil/escritorio interactiva, servicios, catálogo de cuatro demos, configurador de presupuesto, proceso y perfil de Gustavo.
- `demo.html?sector=barberia|estetica|motos|restaurante`: cuatro conceptos ficticios navegables, filtros y simulación de solicitudes.
- `contacto.html`: formulario que prepara un mensaje de WhatsApp, y enlace directo al contacto público original.
- `crm-demo.html`: CRM de prueba, con datos ficticios, alta de oportunidad, cambios de estado, filtros y estadísticas. Los cambios viven solo en memoria de la página y se pierden al recargar. No introducir datos reales.
- `site.css`, `site.js`, `demo.css`, `demo.js`, `contacto.js`, `crm.css`, `crm.js`: código sin dependencias externas.
- `assets/sectores.webp`: fotografías ficticias generadas para este proyecto, optimizadas como WebP.

## Probar localmente

Descarga la rama o clona el repositorio y ejecuta:

```bash
git checkout main
python3 -m http.server 8000
```

Abre `http://localhost:8000`. Se puede abrir también directamente `index.html`, aunque
algunas funciones como copiar al portapapeles o guardar temporalmente datos pueden depender del navegador.

## Decisiones y límites

- Los importes son estimaciones propuestas, no una tarifa confirmada; IVA, alcance y costes recurrentes se confirmarán en un presupuesto comercial.
- Las demos no representan negocios ni clientes reales. No realizan reservas ni compras.
- El formulario de contacto deja el envío al usuario en WhatsApp; no transmite datos a un backend propio.
- El CRM es una demostración sin autenticación, sin datos reales y sin acceso a la base de datos existente.
- No hay área de clientes real todavía. No añadir formularios de login simulados que pidan credenciales.
- Las credenciales, configuraciones de servidor y exportaciones privadas deben mantenerse fuera del repositorio público.
- Antes de ponerlo en producción, confirmar textos/precios, revisar condiciones de mantenimiento, privacidad/aviso legal aplicables y comprobar enlaces con la instalación real.

## Siguiente fase

1. Recuperar y hacer copia segura de la aplicación privada existente en Hostinger.
2. Diseñar autenticación y roles administrador/cliente, proteger las sesiones y aplicar controles de acceso.
3. Crear migraciones MySQL para oportunidades, contactos, presupuestos y proyectos. Configuración de secretos fuera de `public_html`.
4. Conectar el frontend a PHP con consultas preparadas, validación de servidor, protección CSRF y pruebas.
5. Revisar la experiencia de clientes y desplegar solo tras aprobación de Gustavo; preservar la web anterior para recuperación.

## Comprobaciones automáticas

```bash
python3 tests/smoke.py
node tests/smoke.cjs
```

Estas pruebas comprueban enlaces, recursos y la lógica de las interacciones con un DOM simulado.
No sustituyen la revisión visual en navegadores de escritorio y móvil antes del despliegue.

## SEO y publicación en gustavocode.es

La versión de GitHub Pages es una vista de revisión. Las URL canónicas, Open Graph, datos estructurados y sitemap apuntan al dominio definitivo `https://gustavocode.es/`, no al sitio de demostración en GitHub. Hasta desplegar las páginas en Hostinger, esos destinos nuevos pueden no existir en el dominio final.

- `diseno-web-empresas.html`: servicio de diseño web, catálogos y tiendas online.
- `crm-para-empresas.html`: servicio de CRM y gestión comercial a medida.
- `sitemap.xml`: cuatro páginas públicas indexables, excluyendo las demos ficticias.
- `robots.txt`: preparar en la raíz del dominio definitivo. Revisar y conservar reglas existentes que sean necesarias; no es un mecanismo para proteger archivos privados. En GitHub Pages de proyecto, este archivo dentro de la subruta no controla el rastreo de todo github.io.
- Las demos y CRM de muestra mantienen `noindex`.

Antes de la publicación definitiva: comprobar que las cuatro URL canónicas devuelven 200, revisar títulos y descripciones, validar los datos estructurados, comparar la política de robots existente y comprobar la versión móvil. Si no se desea que el entorno de revisión se indexe, servirlo con una política de no indexación independiente de producción (no copiar un noindex de preproducción al dominio público).

Después del despliegue: verificar el dominio en Google Search Console, enviar `https://gustavocode.es/sitemap.xml`, inspeccionar las páginas y revisar cobertura, rendimiento y búsquedas reales. El sitemap facilita el descubrimiento; no garantiza indexación ni posición.

## Identidad visual GustavoCode

- `assets/gv-mark.svg`: monograma GV vectorial utilizado en cabecera y pie.
- `assets/gv-favicon.svg` y `assets/gv-favicon.png`: icono para pestañas y compatibilidad.
- `assets/logo-gustavocode.webp`: versión comercial aprobada, también utilizada en los datos estructurados de la organización.
- `assets/logo-gustavo-varelas.webp`: marca personal aprobada, mostrada en Sobre mí.

En «Sobre mí», el símbolo GV se muestra con profundidad y rotación CSS 3D. El nombre permanece fijo y se puede pausar el giro. Con la preferencia de movimiento reducido o sin soporte 3D se muestra el logotipo personal estático.

## Seguridad (v2.3.0)

La web pública no tiene conexión a MySQL, autenticación ni secretos. Todas las páginas incorporan CSP en HTML, política de referer, formularios sin envío nativo, integridad de recursos locales y validación de entradas. El CRM de demostración no conserva registros en el navegador. Consulta `SECURITY.md` y la propuesta separada de cabeceras para Hostinger; no reemplazar su .htaccess ni desplegar el área privada desde este repositorio.
