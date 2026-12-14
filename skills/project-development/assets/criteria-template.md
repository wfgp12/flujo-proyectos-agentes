# Acceptance criteria: <module number and name>

Each file in this folder covers one WBS module, for example `05-orders.md`. The tester
agent writes them from the requirements, the domain and the ADRs. They only become tests
once the developer approves them. Tests carry the criterion ID in their name, so you can go
from the requirement to the test and back.

Status: Draft | Approved (date)

## FR-xx: <short description of the requirement>

### AC-FRxx-01: <behavior in a few words>

- **Given** <the initial state: what exists, who owns it, with which values>
- **When** <the action: endpoint, method or interaction, with concrete data>
- **Then** <the observable result: HTTP code, returned values, what is stored or what the user sees>

> Pending decision: <only if the rule isn't defined in requirements, domain or ADRs>

---

## Example

### AC-FR14-01: the coupon is applied before checking free shipping
- **Given** a $200.00 cart, a valid 15 % coupon and free shipping from $150.00
- **When** the user asks for the order total
- **Then** the total is $170.00 and shipping is $0

### AC-FR14-04: another user's order
- **Given** an order that belongs to another user
- **When** the user tries to apply a coupon to it
- **Then** they get a 404 and the order doesn't change
