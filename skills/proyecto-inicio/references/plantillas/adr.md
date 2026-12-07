# Plantilla de ADR

Archivo: `docs/adr/NNNN-titulo-en-minusculas-con-guiones.md`. La numeración es
secuencial y nunca se reutiliza. Solo existe en Markdown: no se mantiene una copia en
Word.

```markdown
# ADR-NNNN: <Título que dice la decisión, no el tema>

## Estado
Propuesta | Aceptada (fecha) | Rechazada | Pendiente | Pospuesta | Reemplazada por NNNN

## Contexto
<Qué fuerza la decisión. Datos y restricciones concretas, no opiniones.>

## Supuestos
- <Lo que se da por cierto y, si cambia, obliga a revisar la decisión.>

## Alternativas consideradas
| Opción | A favor | En contra |
|---|---|---|

## Decisión
<Lo que se decide, en presente y sin ambigüedad.>

## Consecuencias
- <Lo que gana el proyecto, lo que pierde y lo que ahora es obligatorio.>
- <Documentos, diagramas o CLAUDE.md que hay que actualizar.>
```

## README de la carpeta `docs/adr/`

```markdown
# Decisiones de arquitectura (ADR): <Proyecto>

| ADR | Título | Estado |
|---|---|---|
| [0001](0001-....md) | ... | Aceptada |

## Cómo agregar una ADR
1. Copiar la plantilla y numerar en secuencia.
2. Agregar la fila a la tabla.
3. Una ADR no se edita para cambiar su decisión. Si se revierte, se crea una nueva que la
   reemplaza, y las dos se referencian.
```

## Cuándo escribir un ADR
- Hay al menos dos alternativas razonables y se eligió una.
- Se rechaza algo que alguien podría proponer después, como un patrón o una tecnología.
- Cambia el alcance o una regla de negocio central.
- No hace falta para convenciones menores que ya están en CLAUDE.md.
