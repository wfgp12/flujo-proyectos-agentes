# <Proyecto>: plan del proyecto

Versión: 1.0 · Estado: Borrador

La EDT, su diccionario, el cronograma y el avance viven en
**<`docs/plan/edt.md` | enlace a la base de Notion | enlace al GitHub Project>**, según la
configuración de gestión (ADR-<nnnn>). Este documento no los repite.

## 1. Enfoque y ciclo de vida
<Incremental por módulos; cada módulo cierra con sus pruebas antes del siguiente. Orden de
los módulos y por qué.>

## 2. Interesados
| Interesado | Rol | Interés / expectativa | Influencia | Cómo se le involucra |
|---|---|---|---|---|
| <Promotor/desarrollador> | Dueño del producto | | Alta | Aprueba compuertas |

Interesados potenciales fuera del alcance actual: <...>

## 3. Riesgos
Escala de 1 a 3 para probabilidad e impacto. Nivel = P × I (1–2 bajo, 3–4 medio, 6–9 alto).

| ID | Riesgo | Causa | P | I | Nivel | Respuesta | Disparador |
|---|---|---|---|---|---|---|---|
| R-01 | <Cold start del hosting gratuito> | <...> | 3 | 2 | 6 | Mitigar: <...> | <...> |

## 4. Gestión de la calidad
Estos umbrales se configuran tal cual en el CI. Si se cambian aquí, se cambian allá.

| Métrica | Umbral | Herramienta | Dónde se exige |
|---|---|---|---|
| Pruebas | 100 % en verde | <framework de pruebas> | CI, check obligatorio |
| Cobertura de servicios/lógica | ≥ 80 % | <...> + SonarCloud | Quality gate |
| Mutation score (archivos de lógica cambiados) | ≥ 75 % | <herramienta de mutación del stack> | CI, check obligatorio |
| Complejidad ciclomática por función | ≤ 10 | SonarCloud | Quality gate |
| Duplicación | < 5 % | SonarCloud | Quality gate |
| Carriles (pruebas solo en commits `test:`) | 0 violaciones | Job `pruebas-protegidas` | CI, check obligatorio |
| Vulnerabilidades altas o críticas en dependencias | 0 | <auditor de dependencias del stack> / Dependabot | CI y auditoría final |

Definición de terminado de un paquete: criterios aprobados, pruebas en verde, umbrales
cumplidos, documentación de API completa, PR mezclado en `main` y paquete en Hecho en la EDT.

## 5. Comunicaciones
| Qué | Quién → quién | Canal | Cuándo |
|---|---|---|---|
| Estado de cada repo | Arquitecto → desarrollador | Reporte de 5 líneas al cerrar un paquete | Por paquete |
| Contratos de API | Arquitecto back ↔ front | `coordinacion/contratos/` + mensaje entre sesiones | Antes de implementar |

**Escalamiento:** ningún agente decide un desacuerdo. El arquitecto presenta cada postura
con su recomendación y el desarrollador resuelve.

## 6. Gestión de cambios
Un cambio de alcance se registra en `02-requisitos.md` (control de cambios), en la EDT y, si afecta la arquitectura o una regla central, con un ADR.

## Control de cambios
| Versión | Fecha | Cambio |
|---|---|---|
