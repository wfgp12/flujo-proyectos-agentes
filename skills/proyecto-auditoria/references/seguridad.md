# Revisión de seguridad

## 1. Dependencias
- Cero vulnerabilidades altas o críticas en dependencias de producción. Si una no tiene
  arreglo, documenta si el código usa la parte vulnerable y qué la mitiga.
- Alertas de Dependabot abiertas: revisa cada una.
- Paquetes abandonados (más de dos años sin publicar) o con muy pocas descargas en
  funciones sensibles, como autenticación, criptografía o subida de archivos.

## 2. Secretos
- Historial completo con Gitleaks. Cualquier hallazgo real es crítico y obliga a rotar.
- `.gitignore` cubre `.env*` (salvo `.env.example`), credenciales de servicios y
  archivos de firma.
- Ningún secreto con prefijo público en el frontend. En Expo, todo lo que empieza con
  `EXPO_PUBLIC_` termina dentro del bundle y lo puede ver cualquiera.
- Credenciales fuera de los repos pero guardadas en carpetas sincronizadas o de
  documentos: recomienda moverlas a un gestor de contraseñas o al gestor de secretos del
  hosting.
- Variables de producción solo en el gestor de secretos del hosting y del CI.

## 3. Configuración
- Producción no expone rutas de desarrollo: sesión de prueba, seeds, Swagger si no debe
  ser público, stack traces en los errores.
- CORS: solo los orígenes propios, sin `*` cuando hay credenciales.
- Cabeceras de seguridad (helmet o equivalente).
- Límite de tamaño del cuerpo de las peticiones y validación estricta: lista blanca de
  campos y rechazo de los que no se esperan.
- Usuario de base de datos con el mínimo permiso y acceso de red restringido.

## 4. Por endpoint: OWASP API Security Top 10 (edición 2023)

Arma una matriz con la especificación OpenAPI: una fila por endpoint, una columna por
riesgo, y marca ✓, ✗ o N/A con la evidencia (prueba existente o petición de
reproducción).

| Riesgo | Qué verificar |
|---|---|
| API1 Autorización a nivel de objeto (BOLA/IDOR) | Con dos usuarios de prueba, A no puede leer, editar ni borrar recursos de B cambiando el id. La respuesta es 404 y no 403, para no confirmar que existe. Debe existir una prueba por recurso. |
| API2 Autenticación rota | Firma y algoritmo del JWT fijos, expiración aplicada (la del RNF), secreto robusto y fuera del repo, token del proveedor verificado en el servidor, cuenta eliminada sin acceso, sin enumeración de usuarios. |
| API3 Autorización a nivel de propiedad | No se puede asignar `usuarioId`, roles ni campos calculados desde el cuerpo (mass assignment). Las respuestas no devuelven campos internos. |
| API4 Consumo de recursos sin límite | Límite de peticiones, paginación con tamaño máximo, límite de rango de fechas en reportes, tiempo máximo en agregaciones. |
| API5 Autorización a nivel de función | Rutas administrativas o de desarrollo inaccesibles para un usuario normal y apagadas en producción. |
| API6 Flujos de negocio sensibles | Doble envío de operaciones de dinero (idempotencia), condiciones de carrera entre dos escrituras, abuso de operaciones masivas. |
| API7 SSRF | Ningún endpoint pide una URL que el servidor luego consulta; si alguno lo hace, hay lista blanca. |
| API8 Mala configuración | Sección 3 de este archivo. |
| API9 Inventario | Todo endpoint expuesto está documentado; no hay versiones viejas vivas; ambientes identificados. |
| API10 Consumo inseguro de APIs | Las respuestas de terceros (proveedor de identidad, pagos) se validan; hay tiempos máximos y manejo de errores. |

Inyección: con bases de documentos, prueba operadores en el cuerpo (por ejemplo
`{"campo": {"$gt": ""}}`). La validación estricta del DTO debe rechazarlos con 400.

## 5. Dinámica (solo contra el ambiente del proyecto, con OK)
- Escaneo base de ZAP sobre la web y escaneo de la API con la especificación OpenAPI.
- Repite a mano los casos API1 y API6 con dos cuentas de prueba.
- Comprueba que un error 500 no filtra detalles internos.

## 6. Frontend y móvil
- Dónde se guarda el token: en web, preferir memoria o cookie `httpOnly` antes que
  `localStorage`; en móvil, `expo-secure-store` y no `AsyncStorage`.
- Cierre de sesión: borra el token y el estado local.
- Deep links y redirecciones: no se abren URLs arbitrarias.
- Reglas del proveedor de identidad: dominios autorizados limitados a los propios.

## 7. Operación
- Despliegue reproducible desde `main` por CI, sin pasos manuales ocultos.
- Variables de producción completas y documentadas en `.env.example` sin valores.
- Respaldos de la base y una restauración probada al menos una vez.
- Registros sin datos personales ni tokens. Alertas mínimas para caídas o errores 5xx.
- Plan de vuelta atrás: cómo volver a la versión anterior y cuánto tarda.
- Privacidad: eliminar la cuenta borra todo (RNF), y hay política de privacidad si se
  publica.
