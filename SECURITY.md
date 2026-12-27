# Seguridad de GustavoCode

## Alcance actual

Este repositorio es público y contiene únicamente la web estática y demostraciones ficticias. No contiene el backend privado ni conexión a la base de datos real. La seguridad de PHP, MySQL y el panel de hosting no está verificada; ningún despliegue de estos archivos puede garantizarla.

## Controles implementados en la web pública

- CSP aplicada desde HTML: permite los recursos locales necesarios; restringe scripts y CSS inline, conexiones de red desde JavaScript, iframes, objetos, base y envíos nativos de formularios.
- Integridad (SRI SHA-384) para los JS y CSS servidos por el sitio. Si se edita un archivo, actualizar su hash en los HTML correspondientes; evitar minificación automática que cambie los bytes.
- Política de referencia no-referrer; enlaces externos de nueva pestaña sin acceso a window.opener.
- Formularios con método POST como precaución y CSP form-action none: sin JavaScript no envían sus valores. Contacto y presupuesto abren WhatsApp solo por acción del visitante.
- Validación de campos y valores permitidos; construcción de texto mediante textContent y URL con encodeURIComponent.
- CRM público en memoria volátil con datos ficticios. Elimina solo la clave de sesión de la antigua demo. No almacena ni consulta datos del área privada.
- Exclusiones adicionales de credenciales, datos, copias y módulos privados en Git. .gitignore no protege archivos ya subidos; nunca publicar secretos en el repositorio.

## Publicación y servidor (Hostinger)

1. Antes de editar el servidor, generar y descargar copias de archivos y MySQL en un almacenamiento privado; comprobar restauración.
2. Activar HTTPS y comprobar redirección HTTP a HTTPS. Verificar 2FA en Hostinger y GitHub, contraseñas únicas y accesos SFTP/SSH seguros; mantener PHP soportado y dependencias actualizadas.
3. No reemplazar .htaccess ni robots.txt de producción. Revisar reglas actuales y compatibilidad real de Apache/LiteSpeed. El archivo `security/hostinger-public-headers.txt` es una PROPUESTA para combinar manualmente, no un archivo para publicar.
4. Si el proveedor admite la propuesta, aplicar solo tras hacer copia de .htaccess, probar cada URL pública y verificar encabezados HTTP, WhatsApp, las demos, el logo 3D y el área privada. Ante error 500 o pérdida de funcionalidad, restaurar la copia. No imponer CSP global a la aplicación PHP sin auditarla.
5. Evitar listados de directorio y acceso a archivos secretos y copias; sacar credenciales, configuraciones, logs y backups fuera de public_html. No guardar un dump en una carpeta web. Comprobar la configuración antes de habilitar HSTS (sin incluir subdominios o preload sin revisión). Revisar si el plan dispone de WAF y protección antiabuso.
6. No subir este documento ni la carpeta security/ al directorio público. Los artefactos de despliegue deben incluir solo una lista explícita de archivos públicos.

## Pendiente: auditoría de la aplicación privada (no incluida)

Revisar el código de las rutas de acceso, sesiones, consultas, gestión de clientes y mutaciones. Para ello se necesitan archivos PHP de la aplicación sin credenciales, tokens, contraseñas, hashes reales, exportaciones de base de datos ni datos personales. No pedir ni cargar esos secretos por chat o GitHub.

- Autenticación: password_hash/password_verify con algoritmo moderno preferiblemente Argon2id si disponible y parámetros adecuados; nunca texto plano, MD5 ni SHA simple. MFA para administración, protección contra intentos repetidos y mensajes de error genéricos.
- Sesiones: cookies Secure, HttpOnly, SameSite apropiado, regeneración del identificador después de autenticarse, expiración e invalidación al cerrar sesión.
- Autorización: comprobar usuario y rol para cada ruta y operación en el servidor, incluso solicitudes directas; no confiar en ocultar botones.
- SQL: PDO con consultas parametrizadas para todos los valores no confiables, listas permitidas para identificadores dinámicos; usuario MySQL propio de mínimo privilegio y acceso de red restringido.
- CSRF y XSS: tokens CSRF en cambios de estado, validación de servidor, escape contextual de salida y CSP propia del panel, sin confiar en validación únicamente del navegador.
- Ficheros y errores: restricciones de subida (si existe), límites de tipo/tamaño, no ejecución de archivos subidos, logs y secretos fuera de web root, errores genéricos a visitantes; permisos mínimos, nunca 777.
- Operaciones: backups privados, restauración comprobada, alertas y registro de eventos sin contraseñas, tokens ni datos innecesarios. Rotar cualquier secreto si hubo exposición; revocar sesiones comprometidas.

## Referencias

- https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
