# Informe de auditoría y cierre

## 1. Plantilla del informe (`docs/auditoria/<fecha>/informe.md`)

```markdown
# Auditoría de <Proyecto>: <fecha>

Commit auditado: back `<sha>` · front `<sha>` · Ambiente: <local/preview/producción>
Alcance: <qué se revisó y qué no, y por qué>

## Resumen
| Severidad | Cantidad | Bloquea la entrega |
|---|---|---|
| Crítica | 0 | Sí |
| Alta | 0 | Sí |
| Media | 0 | No |
| Baja | 0 | No |

Veredicto: **Apto / Apto con condiciones / No apto**. <Una o dos frases.>

## Métricas
| Métrica | Umbral | Resultado |
|---|---|---|
| Pruebas | 100 % | |
| Mutación (lógica) | ≥ 75 % | |
| Cobertura (lógica) | ≥ 80 % | |
| RF con criterio y prueba | 100 % de los M | |
| RNF cumplidos | todos | |
| Vulnerabilidades altas o críticas en dependencias | 0 | |
| Secretos en el historial | 0 | |

## Hallazgos
### H-01 <título> · Crítica | Alta | Media | Baja
- **Dónde:** `archivo:línea` o endpoint o pantalla
- **Qué pasa:** <descripción>
- **Evidencia:** <salida de la herramienta o pasos para reproducir; secretos redactados>
- **Impacto:** <qué puede pasar y a quién>
- **Recomendación:** <qué hacer; en un paquete fix/ el tester escribe primero la prueba>
- **Referencia:** <OWASP API1, RNF-02, ADR-0014...>

## Lo que está bien
<Solo lo que reduce el riesgo de forma comprobada, en viñetas cortas. Sin elogios.>

## Anexos
<Lista de archivos de salida de cada herramienta.>
```

## 2. Seguimiento
- Cada hallazgo crítico o alto se registra como paquete `fix/` en la EDT (donde indique el
  bloque `gestion`), en el módulo de cierre, con el ID H-nn. Con GitHub Projects es un
  issue con la etiqueta `auditoria`, y el PR que lo arregla lo cierra.
- Cuando se mezcla el arreglo, se reaudita solo ese punto y se marca resuelto en el informe
  con el enlace al PR.
- La entrega procede cuando no queda ningún crítico ni alto abierto.

## 3. Cierre del proyecto (`docs/06-cierre.md`)

```markdown
# <Proyecto>: acta de cierre

## Resultado frente a los objetivos
| Objetivo específico | Cumplido | Evidencia |
|---|---|---|

## Alcance entregado
- RF entregados: <n>/<total>. Los que no, y por qué (con el ADR o el cambio aprobado).
- Exclusiones que se mantuvieron.

## Calidad final
<Tabla de métricas del último informe de auditoría.>

## Cronograma y esfuerzo
Estimado frente a real, por módulo, con los datos de la EDT (fechas planeadas frente a
fechas de cierre de los paquetes o de los PR).

## Lecciones aprendidas
| Qué pasó | Por qué | Qué hacer distinto la próxima vez |
|---|---|---|

Parte del registro de lecciones llevado durante el desarrollo y agrega las del proceso con
agentes: qué compuerta atrapó más problemas, qué
desacuerdos se repitieron, dónde se perdió tiempo. Propón cambios concretos a las skills
`proyecto-inicio`, `proyecto-desarrollo` o `proyecto-auditoria`.

## Pendientes y mejoras futuras

## Aprobación
Promotor: <nombre> · Fecha: <...>
```

Las lecciones que cambien el proceso se llevan al texto de las skills, para que el
siguiente proyecto ya empiece con ellas.
