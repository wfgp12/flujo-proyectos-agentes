# Graphify por rol

Graphify indexa el repo en un grafo de símbolos, llamadas, dependencias y pruebas. Sirve
para ubicar código y medir impacto sin leer archivos enteros. Funciona solo si el
conector está disponible y el repo está indexado; compruébalo con `list_repositories` o
`setup_status`. Si no lo está, se trabaja con grep y lectura normal.

**Regla de frescura:** cada resultado trae `commitSha`. Si coincide con `git rev-parse
HEAD`, úsalo tal cual. Si no coincide, lee los archivos que cambiaron desde ese commit. El
grafo se construye de lo promovido en `main`, así que no incluye el trabajo en curso de la
rama.

| Necesito | Herramienta |
|---|---|
| Dónde se define X | `graphify_find` |
| Cómo funciona algo o dónde se maneja | `query_graph` |
| Quién llama a X | `graphify_callers` |
| X y sus vecinos | `graphify_node` |
| Qué se rompe si cambio X | `graphify_impact` (con `include_risk=true` ordena por falta de pruebas) |
| Qué pruebas cubren X | `graphify_tests_for` |
| De qué depende un archivo y quién depende de él | `graphify_file_neighbors` |
| Archivos más centrales o riesgosos | `graphify_rank_files` |
| Hallazgos y sugerencias del análisis | `review_status` |
| Notas compartidas del workspace | `recall` (leer), `remember` (guardar, solo si el desarrollador lo pide) |

## Arquitecto
- Antes de asignar un paquete: `graphify_impact` sobre lo que se va a tocar, para decidir
  la profundidad del revisor y avisar al implementador de los vecinos.
- Revisa `review_status` al arrancar y al cerrar un módulo. Los hallazgos reales van a
  `ESTADO-<repo>.md` como pendientes o como paquetes `fix/` con criterios del tester.
  Nunca van directo al implementador.

## Tester
- Usa Graphify solo para conocer lo que ya existe en `main`: patrones de pruebas vecinas
  (`graphify_tests_for`), firmas públicas y contratos. Como el grafo no tiene el código del
  paquete en curso, no rompe su aislamiento.
- No busca en el grafo cómo está implementado lo que va a probar si ese código cambia en
  el paquete. Prueba desde el criterio.

## Implementador
- Antes de escribir: `graphify_find` y `graphify_file_neighbors` para encontrar el módulo
  vecino que sirve de patrón y lo que depende de lo que va a cambiar.
- Antes de entregar: `graphify_impact` sobre lo que tocó, para listar en su reporte lo que
  podría verse afectado.

## Revisor
- Compuerta B: `graphify_impact` con `include_risk=true` sobre los símbolos del diff, y
  `graphify_tests_for` para ver si lo tocado tiene pruebas. Reporta lo que esté impactado y
  sin pruebas.

## Auditoría (skill `proyecto-auditoria`)
- `graphify_rank_files` y `review_status` para orientar dónde mirar primero.
