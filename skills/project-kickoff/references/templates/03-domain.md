# <Project>: domain model

Version: 1.0 · Status: Draft

This document fixes the project's language and the rules that are never broken. The code
uses these names as they are. If the code and this document disagree, one of them is
wrong and gets fixed.

## 1. Glossary

| Term | Definition | Name in code |
|---|---|---|
| <Transaction> | <Money that actually comes in or goes out> | `Transaction` |
| <Own income> | <Income excluding loans and cash advances> | `ownIncome` |

## 2. Entities

```mermaid
erDiagram
    USER ||--o{ TRANSACTION : records
    CATEGORY |o--o{ TRANSACTION : classifies
```

| Entity | Key attributes | Relationships | Notes |
|---|---|---|---|
| <User> | <external id from the identity provider> | <...> | <...> |

## 3. Closed enumerations

| Enumeration | Values | Where it is validated |
|---|---|---|
| <TransactionType> | INCOME, EXPENSE | Schema |

## 4. Invariants (states that can't exist)

Each invariant says where it is guaranteed. Ideally in the structure: the type or the
schema. If that isn't possible, in the service.

| ID | Invariant | Where it is guaranteed |
|---|---|---|
| INV-01 | <A default category is never deleted> | Service + `isDefault` field |
| INV-02 | <Every collection holding user data references the user as `userId`> | Convention + delete-account test |

## 5. Business rules

Each rule has at least one example with concrete values. Those examples become acceptance
criteria.

### R-01 <name>
- **Rule:** <...>
- **Formula:** <if any>
- **Reference example:** <input> → <expected output> (source: <sponsor's spreadsheet, a standard, etc.>)
- **Edge cases:** zero, limits, end of month, time zone, rounding.

## 6. UX decisions that are rules
<Only those that affect behavior: order of steps, confirmations, default values.>

## Change log
| Version | Date | Change |
|---|---|---|
| 1.0 | <date> | Initial version |
