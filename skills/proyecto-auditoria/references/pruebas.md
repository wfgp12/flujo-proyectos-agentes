# Revisión de pruebas, RNF y calidad

## 1. Suite completa
- Todas las pruebas en verde en una instalación limpia de dependencias, sin `skip` ni `only`:
  `grep -rnE '\.(skip|only)\(|\bx(it|describe)\(' <carpetas de prueba>`.
- Sin pruebas inestables: corre la suite tres veces y compara.

## 2. Mutación completa
- La herramienta de mutación del stack, sin modo incremental, sobre toda la lógica.
- Score por archivo frente al umbral del plan. Lista los archivos por debajo con sus
  mutantes sobrevivientes agrupados por comportamiento no verificado.
- Los mutantes equivalentes deben estar anotados por el tester; si no lo están, es un
  hallazgo bajo.

## 3. Cobertura
- Cobertura por archivo de lógica frente al umbral. Más importante que el número: ramas
  de error y casos borde sin cubrir en código de dinero, autenticación o borrados.

## 4. Trazabilidad RF → criterio → prueba
Con los IDs `CA-RFxx-nn`:
```bash
grep -rhoE 'RF-[0-9]+' docs/02-requisitos.md | sort -u > rf.txt
grep -rhoE 'CA-RF[0-9]+-[0-9]+' criterios | sed -E 's/CA-(RF[0-9]+)-.*/\1/; s/RF/RF-/' | sort -u > rf_con_criterio.txt
grep -rhoE "CA-RF[0-9]+-[0-9]+" <carpetas de prueba> | sort -u > ca_con_prueba.txt
grep -rhoE 'CA-RF[0-9]+-[0-9]+' criterios | sort -u > ca.txt
comm -23 rf.txt rf_con_criterio.txt   # RF sin criterio
comm -23 ca.txt ca_con_prueba.txt     # criterios sin prueba
```
Los RF de prioridad M sin criterio o sin prueba son hallazgos altos. Los criterios
marcados `> Pendiente de decisión` que sigan abiertos también se reportan.

## 5. Pruebas e2e de flujos críticos
Si el proyecto no tiene e2e, escríbelas en `docs/auditoria/<fecha>/e2e/` como evidencia, no
en el repo, para no saltarse el flujo del tester. Recomienda incorporarlas con un paquete.

Flujos mínimos:
- Primer ingreso y cierre de sesión.
- La operación principal de punta a punta. En una app de finanzas: registrar, editar y
  eliminar un movimiento y ver el efecto en el reporte.
- Cada flujo con dinero calculado, comparando contra los ejemplos de referencia del
  dominio.
- Eliminar la cuenta y comprobar que no queda nada.
- Un usuario intentando ver datos de otro.

## 6. RNF
Recorre la tabla de RNF de `02-requisitos.md`. Cada uno lleva su medida obtenida y su
estado (cumple / no cumple / no verificable). Algunos ejemplos:
- Rendimiento: k6 con los umbrales del RNF. Si el hosting tiene arranque en frío, mídelo
  aparte e informa los dos números.
- Accesibilidad: Lighthouse y axe sobre las pantallas principales; navegación con teclado
  en web.
- Sesión, privacidad y precisión de cálculos: con las pruebas existentes o una
  reproducción.

## 7. Calidad del código
- Quality gate de SonarCloud en verde. Lista la deuda técnica más alta.
- Funciones con complejidad mayor a 10 y bloques duplicados.
- Código muerto: exportaciones sin uso. Graphify (`graphify_callers` vacío) o `ts-prune`
  ayudan a encontrarlo.
- Desvíos de las reglas del dominio en `CLAUDE.md`: revisa los ADR más críticos contra el
  código.
- Documentación de la API completa y en coincidencia con lo implementado.
