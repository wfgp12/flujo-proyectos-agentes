# How the interface behaves

`SKILL.md` covers how a screen looks and why. This guide covers how it works in the user's
hands: the UX walkthrough, before approving a mockup, and the interaction rules, while
building and reviewing.

Credits: §2 and §3 adapt Vercel's *Web Interface Guidelines*
(https://github.com/vercel-labs/web-interface-guidelines, MIT license). Where they differ,
this skill wins: for example, it uses sentence case, not Title Case.

## 1. UX walkthrough (before approving the mockup)

Take the main task of each key screen and go through the mockup as the person who has to do
it, with real data, step by step. Changing a mockup costs minutes; changing the code, days.

1. **Entry:** how do they get here, and is it clear what this screen is for without reading
   everything?
2. **Next step:** at each point, is it obvious what to do? Do labels use the user's words and
   say what will happen ("Save expense", not "Continue")?
3. **Effort:** count the steps, fields and decisions. Remove what isn't needed, fill in what
   the app already knows, and leave the rarely used for later or for another screen.
4. **Memory:** are they asked to remember or retype something the app has already shown?
5. **Response:** after each action, do they see what happened and what changed?
6. **Mistakes:** what if they get it wrong, press the wrong thing or change their mind? They
   must be able to undo, go back or correct without losing what they wrote.
7. **First time and hundredth time:** does it work empty, with no explanation, and is it still
   quick with a lot of data?
8. **Real use:** one hand, small screen, in a hurry, bad connection, large text.

Write it in `docs/ui/screens.md`, under each screen: steps to finish the main task, problems
found and what changed. A step that can't be justified is removed. If a doubt can only be
settled by watching people use it, say so: the agent isn't a user and its walkthrough
doesn't replace showing the mockup to one.

## 2. Rules for any platform

**Forms**
- Every field has a visible label; the placeholder is only an example.
- The right keyboard and field type for emails, phones, amounts and codes. Autofill and
  pasting are allowed.
- Label optional or required fields the same way everywhere, as the domain defines them.
- Errors go next to their field and say how to fix it. On submit, focus moves to the first
  one, and what was written is never lost.
- The submit button stays enabled until the request starts; then it shows progress and
  ignores repeated presses.
- Warn before leaving with unsaved changes.

**Actions and feedback**
- Every action gets a visible response. What takes long shows progress and doesn't move the
  rest of the screen.
- Destructive actions ask for confirmation or can be undone. Undo is better when possible.
- A failed request offers a retry and keeps the data.
- Never show internal values (keys, enums, codes) as text.

**Accessibility**
- Icon-only buttons have an accessible name; decorative images and icons are hidden from
  screen readers.
- Headings, buttons, links and fields use the platform's native role.
- Changes the user didn't cause by moving focus (messages, validation, results) are
  announced.
- Color is never the only signal. Text can grow without cutting content.
- When a dialog opens, focus enters it; when it closes, it returns to where it was.

**Touch**
- Every gesture (swipe, drag, long press) has an alternative with a button.
- Content respects the notch and the system bars, and the keyboard doesn't cover the active
  field.

**Content and formats**
- Dates, numbers and currency use the platform's formatter for the user's language and
  region, never handmade formats.
- Long texts wrap or are cut on purpose, with a way to read them whole.
- Long lists load in parts or are virtualized.
- Animations can be interrupted and respect the reduced motion setting.

## 3. Web only

- Navigation uses links with an address, so it can be opened in another tab. A `div` with a
  click handler is neither a link nor a button.
- Filters, tabs, pages and open panels live in the URL: reloading, going back and sharing
  keep them.
- Everything works with the keyboard, in a logical order. Focus is visible with
  `:focus-visible`, is never removed without a replacement and isn't hidden under a sticky
  bar.
- Never disable zoom.
- Images reserve their space; those below the fold load lazily.
- Only `transform` and `opacity` are animated, and never `transition: all`.
- Inner scroll in dialogs and side panels doesn't drag the page behind.
- Dark theme declares `color-scheme`, so native controls and scrollbars match.
- With server rendering, dates and times don't change on load.

## 4. How to apply it

- **In a project:** in step 3C, copy to `docs/ui/interaction.md` only the rules that apply to
  its platform, with a link to this guide's credits, and add the project's own. The agents
  read that file, not this one.
- **Building:** follow it from the first version. Use the component library already chosen
  before writing a control by hand.
- **Reviewing:** report `file:line` and the rule. It is `blocks` if it stops someone from
  finishing the task, loses data or leaves out people who use a keyboard or a screen reader;
  otherwise, `should`.
- What a linter can check (labels, roles, contrast) goes in the CI, not in a manual review.
