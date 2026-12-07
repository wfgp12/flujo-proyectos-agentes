# <Proyecto>: especificación de requisitos

Versión: 1.0 · Estado: Borrador · Fecha: <AAAA-MM-DD>

## 1. Requisitos funcionales

Formato obligatorio: «El sistema debe permitir al usuario [acción]».
Prioridad MoSCoW: M (debe), S (debería), C (podría), W (no en esta versión).

| ID | Requisito | Prioridad | Módulo EDT | Notas / reglas |
|---|---|---|---|---|
| RF-01 | El sistema debe permitir al usuario iniciar sesión con <proveedor>. | M | 1 | |
| RF-02 | El sistema debe permitir al usuario <acción>. | M | 2 | Ver regla R-03 en `03-dominio.md` |

Reglas de redacción:
- Un comportamiento por RF. Si lleva «y», probablemente son dos.
- Las reglas de cálculo no van aquí. Se enlazan a `03-dominio.md`.
- Un RF que alguien quiere agregar y figura en «Exclusiones» del acta se detiene y se
  consulta.

## 2. Requisitos no funcionales

Cada RNF tiene una medida y una forma de verificarlo.

| ID | Categoría | Requisito | Medida | Cómo se verifica |
|---|---|---|---|---|
| RNF-01 | Seguridad | La sesión expira | 24 h | Prueba de integración del guard |
| RNF-02 | Rendimiento | Respuesta de la API | p95 < 800 ms con 50 usuarios | k6 en la auditoría |
| RNF-03 | Mantenibilidad | Cobertura de servicios | ≥ 80 % | CI |
| RNF-04 | Mantenibilidad | Mutation score de la lógica | ≥ 75 % | Stryker en el CI |
| RNF-05 | Mantenibilidad | Complejidad ciclomática por función | ≤ 10 | SonarCloud |
| RNF-06 | Accesibilidad | Pantallas principales | Lighthouse a11y ≥ 90 | Auditoría |
| RNF-07 | Privacidad | Eliminar la cuenta borra todos los datos del usuario | 0 documentos restantes | Prueba e2e |

## 3. Trazabilidad

La matriz RF → criterio → prueba se arma sola durante el desarrollo, porque cada prueba
lleva el ID `CA-RFxx-nn`. Aquí solo se registra el módulo responsable de cada RF (tabla 1).
La auditoría verifica que todo RF tenga al menos un criterio y una prueba.

## 4. Exclusiones confirmadas
<Copia o enlace a la sección del acta, con cualquier exclusión nueva acordada aquí.>

## Control de cambios
| Versión | Fecha | Cambio | ADR |
|---|---|---|---|
| 1.0 | <fecha> | Versión inicial | |
