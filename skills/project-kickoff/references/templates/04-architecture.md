# <Project>: architecture

Version: 1.0 · Status: Draft

## 1. Context (C4 level 1)

Who uses the system and which external systems it talks to.

```mermaid
C4Context
    title <Project> context
    Person(user, "User", "Person who manages <...>")
    System(system, "<Project>", "<what it does in one line>")
    System_Ext(idp, "<Identity provider>", "Verifies identity")
    Rel(user, system, "Uses", "HTTPS")
    Rel(system, idp, "Verifies token", "HTTPS")
```

## 2. Containers (C4 level 2)

```mermaid
C4Container
    title <Project> containers
    Person(user, "User")
    Container(app, "Client app", "<client technology>", "<platforms>")
    Container(api, "API", "<API technology>", "Business rules and calculations")
    ContainerDb(db, "Database", "<database>")
    Rel(user, app, "Uses")
    Rel(app, api, "REST/JSON", "HTTPS + JWT")
    Rel(api, db, "Reads and writes")
```

| Container | Technology | Hosting | Responsibility | Repo |
|---|---|---|---|---|
| App | <...> | <...> | Presentation; doesn't compute business rules | `<project>-frontend` |
| API | <...> | <...> | All logic and calculations | `<project>-backend` |

## 3. Components (C4 level 3, only if needed)
<Only for a container whose internal structure isn't obvious. List the modules and services
and what each one does. Level 4 isn't drawn: the code and Graphify cover it.>

## 4. Data
- Logical model: <collections or tables, fields, indexes, references>. The conceptual
  model is in `03-domain.md`.
- Migration strategy: <...>

## 5. Critical flows (sequence)
Only for flows involving money, security, cascading deletes or several systems.

```mermaid
sequenceDiagram
    participant A as App
    participant API
    participant IdP as Identity provider
    A->>IdP: Sign in
    IdP-->>A: ID token
    A->>API: POST /auth/login (ID token)
    API->>IdP: Verify token
    API-->>A: Own JWT (24 h)
```

## 6. Deployment
| Environment | Where | How it is deployed | Variables / secrets |
|---|---|---|---|
| Production | <...> | <CI on merge to main> | <hosting secret manager, never in the repo> |

## 7. Quality attributes and how the architecture covers them
| NFR | Decision that covers it | ADR |
|---|---|---|

## Change log
| Version | Date | Change |
|---|---|---|
