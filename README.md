# GustavoCode 2.0 — Rediseño V2

GustavoCode 2.0, integrado en la rama principal `main` para su revisión en GitHub Pages.
La versión anterior se conserva en el historial de Git (commit `94a58309bf3315c361512f8141f86a3cdaa9ffa9`). No se ha modificado Hostinger.

## Qué incluye

- `index.html`: portada, vista previa móvil/escritorio interactiva, servicios, catálogo de cuatro demos, configurador de presupuesto, proceso y perfil de Gustavo.
- `demo.html?sector=barberia|estetica|motos|restaurante`: cuatro conceptos ficticios navegables, filtros y simulación de solicitudes.
- `contacto.html`: formulario que prepara un mensaje de WhatsApp, y enlace directo al contacto público original.
- `crm-demo.html`: CRM de prueba, con datos ficticios, alta de oportunidad, cambios de estado, filtros y estadísticas. Los cambios se guardan en la sesión del navegador, no en un servidor. No introducir datos reales.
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
