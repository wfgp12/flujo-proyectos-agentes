# <Proyecto>: modelo del dominio

Versión: 1.0 · Estado: Borrador

Este documento fija el lenguaje del proyecto y las reglas que nunca se rompen. El código
usa estos nombres tal cual. Si el código y este documento discrepan, uno de los dos está
mal y se corrige.

## 1. Glosario

| Término | Definición | Nombre en código |
|---|---|---|
| <Transacción> | <Movimiento de dinero que entra o sale de verdad> | `Transaccion` |
| <Ingreso propio> | <Ingreso que excluye préstamos y avances> | `ingresoPropio` |

## 2. Entidades

```mermaid
erDiagram
    USUARIO ||--o{ TRANSACCION : registra
    CATEGORIA |o--o{ TRANSACCION : clasifica
```

| Entidad | Atributos clave | Relaciones | Notas |
|---|---|---|---|
| <Usuario> | <id externo del proveedor de identidad> | <...> | <...> |

## 3. Enumeraciones cerradas

| Enumeración | Valores | Dónde se valida |
|---|---|---|
| <TipoTransaccion> | INGRESO, EGRESO | Esquema |

## 4. Invariantes (estados que no pueden existir)

Cada invariante dice dónde se garantiza. Lo ideal es la estructura: el tipo o el esquema.
Si no se puede, va en el servicio.

| ID | Invariante | Dónde se garantiza |
|---|---|---|
| INV-01 | <Una categoría predeterminada nunca se elimina> | Servicio + campo `esPredeterminada` |
| INV-02 | <Toda colección con datos de un usuario lo referencia con `usuarioId`> | Convención + prueba de eliminar cuenta |

## 5. Reglas de negocio

Cada regla lleva al menos un ejemplo con valores concretos. Esos ejemplos se vuelven
criterios de aceptación.

### R-01 <nombre>
- **Regla:** <...>
- **Fórmula:** <si aplica>
- **Ejemplo de referencia:** <entrada> → <salida esperada> (fuente: <hoja del promotor, norma, etc.>)
- **Casos borde:** cero, límites, fin de mes, zona horaria, redondeo.

## 6. Decisiones de UX que son reglas
<Solo las que afectan comportamiento: orden de pasos, confirmaciones, valores por defecto.>

## Control de cambios
| Versión | Fecha | Cambio |
|---|---|---|
| 1.0 | <fecha> | Versión inicial |
