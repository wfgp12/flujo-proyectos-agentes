---
name: proyecto-inicio
description: Planea un proyecto de software desde cero antes de escribir código. Cubre levantamiento de requisitos, acta, modelado del dominio, arquitectura C4, ADR, plan y EDT (en el repo, Notion o GitHub Projects, a elección), y genera los CLAUDE.md de cada repo. Usar al arrancar un proyecto nuevo o al rehacer su documentación base.
---

# Inicio de un proyecto de software

Esta skill lleva un proyecto desde la idea hasta el momento en que los agentes de
desarrollo pueden empezar a escribir código sin improvisar.

Cuando la planeación termina, el desarrollo sigue con la skill `proyecto-desarrollo` y el
cierre con `proyecto-auditoria`.

## Principios

1. **Documentar para no improvisar, sin escribir de más.** Cada documento responde una
   pregunta que alguien va a hacer durante el desarrollo. Si nadie la va a hacer, el
   documento sobra.
2. **Una sola fuente de verdad por artefacto.** No dupliques nada:
   - Los ADR viven solo como `.md` en `docs/adr/`. No hay un `.docx` de ADR.
   - La EDT, el cronograma y el avance viven en un solo lugar, según la configuración de
     gestión que elija el desarrollador: el repo, Notion, GitHub Projects o ambos
     (`references/gestion.md`). Ningún dato se lleva en dos sitios.
   - La API viva se documenta desde el código (Swagger/OpenAPI), no en un documento.
   - Los diagramas viven como código, en Mermaid o Archify, dentro del repo.
3. **Documentación como código.** Todo va en Markdown dentro de `docs/` del proyecto,
   versionado con git. Un `.docx` o `.pdf` se exporta solo cuando hay que entregarlo, por
   ejemplo a un cliente o a una universidad. La copia exportada nunca se edita a mano.
4. **Fase por fase, con confirmación.** No avances de fase sin el OK explícito del
   desarrollador. Lo que quede sin resolver se marca `> Pendiente de decisión:` y no se
   inventa.
5. **El stack lo decide el desarrollador.** Ningún lenguaje, framework, base de datos ni
   servicio viene impuesto. Se elige después de entender el problema: el agente analiza,
   propone opciones con sus ventajas y desventajas, y el desarrollador decide. La decisión
   queda en un ADR. Los nombres de tecnologías que aparecen en las plantillas son solo
   ejemplos.
6. **Datos reales de referencia.** Cuando hay cálculos, guarda casos con valores
   concretos. Por ejemplo: un pedido de $200.000 con un cupón del 15 % y envío gratis desde
   $150.000 da un total de $170.000. Después esos casos se vuelven criterios y pruebas.

El alineamiento con PMBOK 8 está en `references/pmbok8.md`. Ese archivo explica por qué
cada artefacto existe y qué dominio cubre. Consúltalo si el desarrollador pide
justificación metodológica.

## Estructura que se genera

```
<proyecto>/
├── docs/
│   ├── README.md               índice y estado de cada documento
│   ├── 01-acta.md              problema, justificación, objetivos, alcance, viabilidad
│   ├── 02-requisitos.md        RF, RNF, trazabilidad, control de cambios
│   ├── 03-dominio.md           glosario, entidades, invariantes, reglas con ejemplos
│   ├── 04-arquitectura.md      C4 (contexto, contenedores), datos, secuencias, despliegue
│   ├── 05-plan.md              interesados, riesgos, calidad, comunicaciones, enlace a la EDT
│   ├── plan/edt.md             EDT y cronograma, solo si no se activa Notion ni GitHub Projects
│   ├── adr/                    0001-....md, README.md con la tabla
│   └── diagramas/              fuentes de Archify (.json) y sus exportaciones
├── coordinacion/               solo si hay más de un repo (ver proyecto-desarrollo)
├── <repo-backend>/CLAUDE.md
└── <repo-frontend>/CLAUDE.md
```

Las plantillas de cada archivo están en `references/plantillas/`. Léelas cuando llegues a
la fase que las usa, no todas al principio.

## Fases

| Fase | Foco PMBOK 8 | Salida | Compuerta |
|---|---|---|---|
| 0. Levantamiento | Inicio | Notas de entrevista y problema validado | El desarrollador confirma el problema y los actores |
| 1. Acta | Inicio | `01-acta.md` | Acta aprobada |
| 2. Requisitos | Planificación | `02-requisitos.md` | RF y RNF aprobados, con exclusiones explícitas |
| 3. Dominio | Planificación | `03-dominio.md` | Glosario e invariantes aprobados |
| 4. Arquitectura, stack y ADR | Planificación | `04-arquitectura.md`, `adr/` | El desarrollador elige el stack entre las opciones propuestas; ADR aceptados |
| 5. Diseño de interfaz | Planificación | Flujos y wireframes en Figma | Pantallas clave aprobadas |
| 6. Plan y EDT | Planificación | `05-plan.md`, EDT según la configuración de gestión | EDT y umbrales de calidad aprobados |
| 7. Arranque | Planificación → Ejecución | CLAUDE.md por repo, repos y CI listos | Listo para `proyecto-desarrollo` |

### Fase 0: levantamiento de requisitos

Antes de escribir documentos, entiende el problema. Pregunta en tandas cortas, de una a
cuatro preguntas por vez. Usa AskUserQuestion cuando las respuestas se puedan listar.

- ¿Qué problema existe hoy y quién lo sufre? Identifica el actor principal y los
  secundarios.
- ¿Cómo lo resuelven ahora? Pide el artefacto real: una hoja de cálculo, un cuaderno, una
  app. Es la mejor fuente de reglas y de casos de referencia. Si existe, analízalo y anota
  también sus fallas, porque la app debe evitarlas.
- ¿Qué evidencia hay del problema? Puede ser una experiencia propia, encuestas o datos.
- ¿Qué pasa si no se resuelve? ¿Por qué hacerlo ahora?
- Restricciones: presupuesto, plazo, plataformas, equipo, servicios gratuitos.
- ¿Qué lenguajes, frameworks y servicios conoce o prefiere el equipo? ¿Hay alguno
  obligatorio (por el cliente, la empresa, la universidad) o alguno descartado?
- ¿Qué queda explícitamente fuera?
- Gestión del plan y las tareas: ¿quiere usar Notion para la EDT y el cronograma? ¿Quiere
  usar GitHub Projects para llevar las tareas hasta su PR? Son opcionales e independientes;
  sin ninguno, todo vive en el repo. Sugiere según `references/gestion.md` y deja que
  decida.

Resume lo entendido en un párrafo y pide confirmación antes de la fase 1.

### Fase 1: acta

Usa `references/plantillas/01-acta.md`. La viabilidad técnica, económica y operativa va
dentro del acta. Como documento aparte suele repetir el stack y el roadmap.

### Fase 2: requisitos

Usa `references/plantillas/02-requisitos.md`.

- Cada RF sigue el formato «El sistema debe permitir al usuario [acción]». Lleva un ID
  `RF-nn`, una prioridad MoSCoW y el módulo de la EDT que lo implementa.
- Cada RNF es medible. Por ejemplo: «la sesión dura 24 h», «p95 < 800 ms», «cobertura ≥
  80 %». Un RNF que no se puede verificar se reescribe hasta que se pueda.
- Las exclusiones del alcance se listan aparte. Los agentes las consultan antes de
  implementar algo que no esté en los RF.
- Los cambios de alcance posteriores se registran en «Control de cambios» y, si cambian la
  arquitectura, con un ADR.

### Fase 3: dominio

Usa `references/plantillas/03-dominio.md`. Aquí entra la idea de Uncle Bob de modelar el
dominio para que los estados ilegales no se puedan representar:

- Glosario del lenguaje del dominio. Los nombres del código salen de aquí.
- Entidades, sus atributos y relaciones.
- Invariantes, es decir, lo que nunca puede pasar, y dónde se garantiza cada una: en el
  esquema, en el tipo o en el servicio.
- Reglas de negocio con al menos un ejemplo numérico verificable cada una.
- Enumeraciones cerradas.

### Fase 4: arquitectura, stack y ADR

Usa `references/plantillas/04-arquitectura.md` y `references/plantillas/adr.md`.

**Elección del stack: una decisión compartida.** No asumas tecnologías. Con los requisitos,
el dominio y las restricciones ya claros:

1. Resume los factores que pesan: tipo de cliente (web, móvil, escritorio), forma de los
   datos (relacional o de documentos), carga esperada, presupuesto y hosting, lo que el
   equipo ya sabe, el tiempo disponible y el ecosistema de pruebas (que exista una
   herramienta de mutación y de cobertura para ese lenguaje).
2. Propón dos o tres combinaciones viables por capa (cliente, API, base de datos,
   autenticación, hosting), cada una con sus ventajas, sus desventajas y su costo. Marca
   cuál recomiendas y por qué. Busca en la web el estado actual de cada opción antes de
   proponerla: versiones, capas gratuitas y mantenimiento.
3. El desarrollador elige. Puede tomar una opción tal cual, mezclarlas o traer otra.
4. Registra la decisión en un ADR por capa o en uno de stack, con las alternativas
   descartadas y la razón. Si más adelante el desarrollador cambia de opinión, se escribe un
   ADR nuevo que reemplaza al anterior.

Con el stack decidido:

- C4 nivel 1 (contexto) y nivel 2 (contenedores), en Mermaid dentro del Markdown para que
  GitHub los renderice. El nivel 3 (componentes) se dibuja solo para un contenedor
  complejo. El nivel 4 nunca: el código y Graphify ya lo cubren.
- Modelo de datos y diagramas de secuencia de los flujos críticos, como dinero,
  autenticación o borrados en cascada. No se dibujan secuencias de cada CRUD.
- Para diagramas más visuales o interactivos usa Archify si está instalado (ver «Diagramas»
  abajo).
- Cada decisión con alternativas reales lleva su ADR. Las decisiones rechazadas también:
  valen tanto como las aceptadas.

### Fase 5: diseño de interfaz

Flujos de usuario y wireframes en Figma, con el MCP de Figma si está disponible. Las
decisiones de UX que cambian reglas, como el orden de pasos o qué se confirma, se anotan
en `03-dominio.md` o en el criterio correspondiente, no solo en Figma.

### Fase 6: plan y EDT

Usa `references/plantillas/05-plan.md` y `references/gestion.md`.

- La EDT se crea donde indique la configuración de gestión elegida en la fase 0: en
  `docs/plan/edt.md`, en Notion (`references/notion-edt.md`), como issues en GitHub
  Projects o repartida entre Notion y GitHub. Registra la elección en un ADR corto.
- El paquete de trabajo es la unidad atómica que toma un agente, así que debe poder
  cerrarse en una o dos sesiones.
- El diccionario de la EDT va en el mismo lugar que la EDT (cuerpo de la fila de Notion,
  cuerpo del issue o debajo de la tabla del repo). No hay un `.docx` aparte.
- `05-plan.md` lleva interesados, riesgos, umbrales de calidad y reglas de comunicación.
  Los umbrales de calidad pasan tal cual al CI.

### Fase 7: arranque

1. Crea los repos con `main` como única rama permanente. Cuántos repos (uno, back y front,
   o más) también se decide con el desarrollador según la arquitectura elegida.
2. Si GitHub Projects está activo, crea el Project, sus campos y vistas, y carga los
   issues de la EDT (`references/gestion.md`). Hazlo después de crear los repos, porque
   los issues viven en ellos.
3. Genera el `CLAUDE.md` de cada repo con `references/plantillas/claude-md.md`. Debe
   resumir lo que el agente necesita, incluir el bloque `gestion` y enlazar a `../docs`
   para el detalle. No copies los documentos enteros.
4. Pasa a la skill `proyecto-desarrollo` para configurar agentes, hook, CI y Graphify.

## Diagramas

- **Mermaid** dentro del Markdown es lo predeterminado: C4 (`C4Context`, `C4Container`),
  `erDiagram`, `sequenceDiagram`, `flowchart` y `classDiagram`. Se versiona, se revisa en
  el PR y GitHub lo muestra.
- **Archify** sirve para diagramas de arquitectura, ERD, secuencia, flujo y ciclo de vida
  con mejor acabado visual o generados a partir del código. Si no está instalado, remite al
  desarrollador a sus instrucciones oficiales en https://tt-a1i.github.io/archify/ en vez de
  adivinar un comando. Guarda su fuente en `docs/diagramas/` y enlaza la exportación desde el Markdown. Su
  página no menciona C4, así que el C4 se queda en Mermaid.
- Todo diagrama usa fondo claro, porque los documentos son blancos.

## Reglas para el agente que usa esta skill

- Escribe en español, claro y sin relleno.
- No mezcles artefactos. Requisitos no va en el acta, el plan no va en arquitectura.
- Cada documento termina con «Control de cambios», con versión, fecha y qué cambió.
- Si el desarrollador pide algo que ya está en otro documento, enlázalo; no lo copies.
- Al cerrar cada fase, actualiza `docs/README.md` con el estado (Borrador / Aprobado y la
  fecha).
