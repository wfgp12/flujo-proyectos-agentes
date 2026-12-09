# EDT y cronograma en Notion

Aplica cuando `gestion.notion` está activo (ver `gestion.md`). Si GitHub Projects también
está activo, esta base guarda solo los paquetes y sus fechas: el estado se actualiza al
abrir y cerrar cada paquete, y la columna PR se reemplaza por el enlace al issue padre.

La EDT, su diccionario y el cronograma viven en una sola base de datos de Notion,
«<Proyecto>: seguimiento de la EDT». No se mantiene un `.docx` de diccionario ni un
`.xlsx` de cronograma. Si hace falta entregarlos, se exportan desde Notion.

## Esquema de la base

| Propiedad | Tipo | Uso |
|---|---|---|
| Nombre | Título | `1.1.1 Configurar el proveedor de identidad` (código + verbo + objeto) |
| Código | Texto | `1.1.1`, para ordenar y para nombrar ramas |
| Nivel | Selección | Módulo / Subpaquete / Paquete de trabajo |
| Módulo | Selección | `0 Gestión`, `1 Autenticación`, ... |
| Padre | Relación (misma base) | Jerarquía de la EDT |
| Repo | Multiselección | backend / frontend / docs |
| Estado | Estado | Pendiente / En curso / Bloqueado / Hecho |
| Inicio, Fin | Fecha | Cronograma; vista de línea de tiempo |
| Depende de | Relación (misma base) | Precedencias |
| RF | Texto | `RF-12, RF-13` para la trazabilidad |
| Entregable | Texto | Qué existe al terminar |
| Criterio de terminado | Texto | Cómo se sabe que está hecho |
| PR | URL | Lo llena el arquitecto al mezclar |

El cuerpo de cada página del paquete es su entrada del diccionario: descripción, supuestos
y notas.

## Vistas
- **Tablero** por Estado: trabajo diario.
- **Línea de tiempo** por Inicio/Fin: cronograma.
- **Tabla** agrupada por Módulo: la EDT completa.

## Reglas para descomponer
- Módulo 0 es gestión: documentación, entorno, CI, agentes.
- Un paquete de trabajo es lo que toma un agente de una vez: un endpoint o un grupo
  pequeño, una pantalla, una regla. Debe cerrarse en uno o dos ciclos de criterios,
  pruebas e implementación.
- Separa back y front en paquetes distintos cuando el contrato de API los separa.
- Estas reglas aplican igual si la EDT vive en el repo o en GitHub Projects.
- El último módulo es «Despliegue y cierre». Incluye la auditoría (`proyecto-auditoria`) y
  la verificación de RNF.

Con el MCP de Notion: crea la base con `notion-create-database`, carga las filas con
`notion-create-pages` y guarda el enlace en `docs/05-plan.md` y en cada CLAUDE.md.
