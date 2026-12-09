---
name: proyecto-auditoria
description: Audita un proyecto de software antes de su entrega o al cerrar un módulo grande. Revisa vulnerabilidades (dependencias, secretos, OWASP), pruebas e2e, mutación y cobertura, RNF, calidad y operación, y termina con un informe de hallazgos y el cierre del proyecto. Usar en una sesión nueva que no participó del desarrollo.
---

# Auditoría y cierre de un proyecto

Esta skill verifica que lo construido con `proyecto-desarrollo` está listo para
entregarse. La corre una **sesión nueva** que no participó del desarrollo, por la misma
razón por la que existe el revisor: quien construyó algo no es buen juez de lo que se le
pasó.

## Reglas de la auditoría
- **No corrige.** Encuentra, prueba y reporta. Cada hallazgo que haya que arreglar se
  vuelve un paquete `fix/` que sigue el flujo normal: el tester escribe primero la prueba
  que lo reproduce y después el implementador lo arregla.
- **Evidencia o no cuenta.** Cada hallazgo lleva la salida de la herramienta, el archivo y
  la línea o los pasos para reproducirlo. Sin evidencia, se marca «a verificar».
- **Solo lectura sobre el repo.** Los reportes van en `docs/auditoria/<fecha>/`. Las
  herramientas se instalan fuera del repo o con `npx`, sin tocar `package.json`.
- **Sin ataques fuera de lo propio.** Las pruebas dinámicas (ZAP, k6) se corren contra un
  ambiente del proyecto, nunca contra servicios de terceros, y con el OK del desarrollador
  antes de lanzarlas.
- Pregunta al desarrollador por el ambiente a usar (local, preview o producción) y por las
  credenciales de prueba. Nunca pidas ni uses las de producción reales en el chat.

## Fases

| Fase | Qué se revisa | Referencia |
|---|---|---|
| 1. Inventario | Repos, contenedores, endpoints, pantallas, dependencias, secretos esperados, zonas de riesgo | `references/herramientas.md` §1 |
| 2. Seguridad estática | Dependencias, secretos en el historial, SAST, configuración | `references/seguridad.md` §1–3 |
| 3. Seguridad por endpoint | Matriz de autorización y lista OWASP API Top 10 | `references/seguridad.md` §4 |
| 4. Seguridad dinámica y cliente | Escaneo base contra el ambiente de prueba, cabeceras, CORS, límites, almacenamiento del token en web y móvil | `references/seguridad.md` §5–6 |
| 5. Pruebas | Suite completa, mutación completa, cobertura, trazabilidad RF → criterio → prueba, e2e de flujos críticos | `references/pruebas.md` §1–5 |
| 6. RNF y calidad | Rendimiento, accesibilidad, quality gate, complejidad y duplicación | `references/pruebas.md` §6–7 |
| 7. Operación | Despliegue, variables, respaldos, registros, plan de vuelta atrás | `references/seguridad.md` §7 |
| 8. Informe | Hallazgos con severidad y recomendación | `references/informe.md` |
| 9. Cierre | Acta de cierre y lecciones aprendidas | `references/informe.md` §3 |

Haz las fases en orden y reporta al desarrollador al final de cada una, en tres líneas como
máximo: qué se revisó, cuántos hallazgos hubo por severidad y si hay algo que bloquee.

## Orientación con Graphify
Si el conector está disponible, empieza por `graphify_rank_files` y `review_status` para
saber dónde concentrar la revisión manual. Usa `graphify_callers` y `graphify_impact` para
seguir cómo llegan los datos de una petición hasta la base de datos. Aplica la regla de
frescura: si `commitSha` no es el `HEAD` auditado, lee los archivos.

## Registro de lecciones
Si el proyecto llevó `coordinacion/lecciones.md` (o `docs/lecciones.md`) durante el
desarrollo, léelo al empezar: dice dónde le costó al proceso y dónde conviene mirar con
más cuidado. El cierre de la fase 9 parte de ese archivo, no de la memoria.

## Severidad
| Nivel | Criterio | Efecto |
|---|---|---|
| Crítica | Explotable sin autenticación, expone datos de otros usuarios o secretos, o pierde dinero o datos | Bloquea la entrega |
| Alta | Explotable con una cuenta normal, o un RF o RNF obligatorio que no se cumple | Bloquea la entrega |
| Media | Requiere condiciones poco comunes, o degrada calidad o rendimiento | Se planifica antes del siguiente módulo |
| Baja | Endurecimiento o buena práctica | Lista de mejoras |

## Resultado
- `docs/auditoria/<fecha>/informe.md` con la plantilla de `references/informe.md`.
- Las salidas de las herramientas en la misma carpeta, sin secretos: redáctalos.
- Un paquete `fix/` por cada hallazgo crítico o alto, en el módulo de cierre de la EDT,
  donde indique el bloque `gestion` del `CLAUDE.md` (repo, Notion o un issue en GitHub
  Projects).
- Al terminar el proyecto: `docs/06-cierre.md` con el acta de cierre y las lecciones
  aprendidas.
