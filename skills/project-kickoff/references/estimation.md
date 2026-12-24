# Estimating time, cost and price

Read it in phase 6, or earlier if a client asks for a figure. How much applies depends on who
the project is for, decided in phase 0:

| Project | What to do |
|---|---|
| Personal or academic | §1 and §4: hours per package and checking them against reality |
| Commercial, own product | §1 to §4. What to charge its users is a separate question, outside this skill |
| For a client | Everything, including the quote (§5) |

**The agent calculates; the developer sets the inputs.** Rate, markup, reserve and prices of
services are never invented: ask for them or look them up, with their source and date. What
is missing is marked `> Pending decision:`. State the currency in every figure.

## 1. Hours per package
Estimate the developer's own hours, not the agents' running time. Include talking to the
client, approving criteria and tests, reviewing, testing by hand, deploying and fixing.

For each package, three values: optimistic (O), likely (L) and pessimistic (P).
`Hours = (O + 4 × L + P) / 6`. For example, 4, 6 and 14 give 7 h.

- Use real hours from similar packages if there are any; say so when it is only a guess.
- If P is more than three times L, the package isn't understood yet: split it or resolve the
  doubt first.
- Hours aren't days. The end date comes from the hours, the hours a week the developer can
  give, the dependencies and the waits (CI, client answers, app store reviews).

The hours live with the WBS, in `Est. h`. There is no separate spreadsheet.

## 2. Cost
`Cost = hours × rate + direct costs`

- **Rate:** the developer's. If they don't have one, help them work it out:
  `(monthly income they want + fixed monthly costs + taxes and contributions) / billable
  hours a month`. Billable hours are fewer than hours worked: finding clients, admin and
  days off aren't billed.
- **Direct costs** during the project: AI plans, services, licenses, domains, store fees.
- **Running costs** after delivery (hosting, database, renewals) go apart, per month, with
  who pays them.

## 3. Reserve
Add it for the risks in `05-plan.md` §3, not as a round number for safety. More when the
domain, the stack or the client are new; less when similar work has been done. Show it on
its own line in the internal estimate, so nobody takes it for free time.

## 4. Check against reality
When a package closes, the developer's real hours go in `Real h`. When a module closes,
compare both, adjust what is left by the same proportion if the gap repeats, and tell the
developer the new end date and cost. A gap over 20 % is worth an entry in the lessons log.

## 5. Quote for a client
**When to give a figure**
- Before the requirements are approved: no figure, or a paid discovery phase.
- After phase 2: a range, marked as not binding.
- After phase 6: a firm quote.

**Price** = (cost + reserve) × (1 + markup), before taxes. With example figures:

| Item | Calculation | USD |
|---|---|---|
| Hours | 100 h × 30 | 3,000 |
| Direct costs | | 200 |
| Reserve | 15 % of 3,200 | 480 |
| Markup | 20 % of 3,680 | 736 |
| **Price before taxes** | | **4,416** |

Compare it with what the result is worth to the client and what similar work costs in their
market. If the price doesn't fit their budget, cut scope, not hours. Taxes, invoicing and
contract terms depend on the country: point them out and leave them to an accountant or a
lawyer.

**Type of agreement**
- **Fixed price:** only with requirements and exclusions approved.
- **By hours**, with a cap if the client asks for one: when the scope is still open.
- **By module:** a middle ground that suits this flow, since each module closes with its
  tests.

**What the client receives:** scope and exclusions, deliverables, dates and what they depend
on from the client, price and payment milestones, how changes are quoted, warranty period,
running costs, who owns the code and accounts, and how long the quote is valid. Write it in
the client's language.

The reserve, the markup and how the price was built are internal; so are the rate and the
hours, unless the agreement is by hours. Keep them out of the quote and of any repo or board
the client can see, including `Est. h` and `Real h`; ask the developer where to store them.
