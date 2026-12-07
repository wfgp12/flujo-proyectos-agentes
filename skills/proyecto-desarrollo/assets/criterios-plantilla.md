# Criterios de aceptación: <número y nombre del módulo>

Cada archivo de esta carpeta cubre un módulo de la EDT, por ejemplo `05-pedidos.md`. Los
redacta el agente tester a partir de los requisitos, el dominio y los ADR. Solo pasan a
pruebas cuando el desarrollador los aprueba. Las pruebas llevan el ID del criterio en su
nombre, para poder ir del requisito a la prueba y de vuelta.

Estado: Borrador | Aprobado (fecha)

## RF-xx: <descripción corta del requisito>

### CA-RFxx-01: <comportamiento en pocas palabras>

- **Dado** <el estado inicial: qué existe, de quién es, con qué valores>
- **Cuando** <la acción: endpoint, método o interacción, con datos concretos>
- **Entonces** <el resultado observable: código HTTP, valores devueltos, lo que se guarda o lo que ve el usuario>

> Pendiente de decisión: <solo si la regla no está definida en requisitos, dominio ni ADR>

---

## Ejemplo

### CA-RF14-01: el cupón se aplica antes de evaluar el envío gratis
- **Dado** un carrito de $200.000, un cupón vigente del 15 % y envío gratis desde $150.000
- **Cuando** el usuario pide el total del pedido
- **Entonces** el total es $170.000 y el envío es $0

### CA-RF14-04: pedido de otro usuario
- **Dado** un pedido que pertenece a otro usuario
- **Cuando** el usuario intenta aplicarle un cupón
- **Entonces** recibe 404 y el pedido no cambia
