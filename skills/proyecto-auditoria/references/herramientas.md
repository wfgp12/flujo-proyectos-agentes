# Herramientas y comandos

Instala o ejecuta con `npx` o Docker fuera del repo. Antes de usar una herramienta,
confirma la sintaxis de su versión con `--help`: las opciones cambian entre versiones.
Guarda cada salida en `docs/auditoria/<fecha>/` y redacta los secretos.

## 1. Inventario
- Lista de endpoints: la especificación OpenAPI generada por el backend (por ejemplo
  `/api/docs-json`). Guárdala como `openapi.json`.
- Pantallas: rutas del frontend (la carpeta `app/` en Expo Router, o el router que se use).
- Dependencias de producción: el listado del gestor de paquetes del stack.
- Variables de entorno esperadas: `.env.example` de cada repo.
- Zonas de riesgo: con Graphify, `graphify_rank_files`; sin Graphify, los servicios con
  lógica de dinero, autenticación y borrados.

## 2. Dependencias
| Herramienta | Comando | Qué da |
|---|---|---|
| Auditor del stack | `npm audit --omit=dev`, `pip-audit`, `govulncheck ./...`, `cargo audit`, `composer audit`, `dotnet list package --vulnerable`, OWASP Dependency-Check | Vulnerabilidades conocidas en dependencias de producción |
| OSV-Scanner | `osv-scanner scan source -r . > osv.txt` | Cruza contra la base OSV, incluido el lockfile |
| Dependabot | Pestaña Security de GitHub | Alertas abiertas |

## 3. Secretos
| Herramienta | Comando |
|---|---|
| Gitleaks (historial completo) | `gitleaks git --redact -v . > gitleaks.txt` (en versiones viejas: `gitleaks detect --redact -v`) |
| Revisión manual | `git ls-files \| grep -iE '\.env$\|credential\|secret\|adminsdk\|\.pem$\|\.p12$\|google-services'` |

Si un secreto aparece en el historial, el hallazgo es crítico y la recomendación es
**rotarlo**. Borrarlo del historial no basta, porque ya pudo copiarse.

## 4. Análisis estático (SAST)
| Herramienta | Comando |
|---|---|
| Semgrep | `semgrep scan --config p/owasp-top-ten --config p/nodejsscan --config p/typescript --json -o semgrep.json` |
| SonarCloud | Hotspots de seguridad y vulnerabilidades del proyecto; todos deben estar revisados |
| ESLint de seguridad (opcional) | `eslint-plugin-security` en una corrida aparte, sin cambiar la configuración del repo |

## 5. Dinámico (solo contra el ambiente de prueba del proyecto, con OK)
| Herramienta | Comando |
|---|---|
| OWASP ZAP, escaneo base | `docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-baseline.py -t <url> -r zap.html` |
| ZAP contra la API | `docker run --rm -t ghcr.io/zaproxy/zaproxy:stable zap-api-scan.py -t <url>/openapi.json -f openapi -r zap-api.html` |
| Cabeceras | `curl -sI <url>` y revisar HSTS, `X-Content-Type-Options`, CSP, `Referrer-Policy` |

## 6. Pruebas, rendimiento y accesibilidad
| Herramienta | Uso |
|---|---|
| Mutación | La herramienta del stack (Stryker, PIT, mutmut, cargo-mutants...), corrida completa y no incremental |
| Playwright | e2e web de los flujos críticos; `@axe-core/playwright` para accesibilidad |
| Lighthouse | `npx lighthouse <url> --output html --output-path lighthouse.html` (rendimiento, accesibilidad, buenas prácticas) |
| k6 | `k6 run carga.js` con los umbrales de los RNF (por ejemplo `http_req_duration: ['p(95)<800']`) |
| Maestro (opcional, móvil) | Flujos e2e en Android o iOS si las apps forman parte de la entrega |
