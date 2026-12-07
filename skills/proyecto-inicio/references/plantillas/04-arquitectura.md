# <Proyecto>: arquitectura

Versión: 1.0 · Estado: Borrador

## 1. Contexto (C4 nivel 1)

Quién usa el sistema y con qué sistemas externos habla.

```mermaid
C4Context
    title Contexto de <Proyecto>
    Person(usuario, "Usuario", "Persona que gestiona <...>")
    System(sistema, "<Proyecto>", "<qué hace en una línea>")
    System_Ext(idp, "<Firebase Auth>", "Verifica identidad")
    Rel(usuario, sistema, "Usa", "HTTPS")
    Rel(sistema, idp, "Verifica token", "HTTPS")
```

## 2. Contenedores (C4 nivel 2)

```mermaid
C4Container
    title Contenedores de <Proyecto>
    Person(usuario, "Usuario")
    Container(app, "App cliente", "<React Native + Expo>", "Web, Android, iOS")
    Container(api, "API", "<NestJS>", "Reglas de negocio y cálculos")
    ContainerDb(db, "Base de datos", "<MongoDB Atlas>")
    Rel(usuario, app, "Usa")
    Rel(app, api, "REST/JSON", "HTTPS + JWT")
    Rel(api, db, "Lee y escribe")
```

| Contenedor | Tecnología | Hosting | Responsabilidad | Repo |
|---|---|---|---|---|
| App | <...> | <...> | Presentación; no calcula reglas de negocio | `<proyecto>-frontend` |
| API | <...> | <...> | Toda la lógica y los cálculos | `<proyecto>-backend` |

## 3. Componentes (C4 nivel 3, solo si hace falta)
<Solo para un contenedor cuya estructura interna no sea obvia. Lista los módulos y
servicios y qué hace cada uno. El nivel 4 no se dibuja: lo cubren el código y Graphify.>

## 4. Datos
- Modelo lógico: <colecciones o tablas, campos, índices, referencias>. El conceptual está
  en `03-dominio.md`.
- Estrategia de migraciones: <...>

## 5. Flujos críticos (secuencia)
Solo para flujos con dinero, seguridad, borrados en cascada o varios sistemas.

```mermaid
sequenceDiagram
    participant A as App
    participant API
    participant IdP as Proveedor de identidad
    A->>IdP: Iniciar sesión
    IdP-->>A: ID token
    A->>API: POST /auth/login (ID token)
    API->>IdP: Verificar token
    API-->>A: JWT propio (24 h)
```

## 6. Despliegue
| Ambiente | Dónde | Cómo se despliega | Variables / secretos |
|---|---|---|---|
| Producción | <...> | <CI al mezclar en main> | <gestor de secretos del hosting, nunca en el repo> |

## 7. Atributos de calidad y cómo los cubre la arquitectura
| RNF | Decisión que lo cubre | ADR |
|---|---|---|

## Control de cambios
| Versión | Fecha | Cambio |
|---|---|---|
