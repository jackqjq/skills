# rethink — the page

What a grill page must show and what it must never do. The behaviour is code: inline `grill.js`
(next to this file) verbatim in a `<script>` at the end of the page.

## Make the page

- **The medium.** An Artifact page first: a private page that the host's Artifact tool publishes.
  Load the host's page-design guidance first (on Claude Code, the `artifact-design` skill), when it
  has one. Write the HTML in a scratch folder, then publish it. Each round republishes the same URL.
  With no Artifact tool, write the same HTML to a local `.html` file and open it in the browser.
  With neither, use the Markdown format of SKILL.md › *The page*.
- **Fit the HTML to the content.** Use no fixed template and no fixed page kinds.
- **Colours** are tokens on `:root`, with a dark set under `@media (prefers-color-scheme: dark)`.
  The `body` has an explicit background. The page works at phone width, with no horizontal scroll.
- **Terms.** Never add a names or glossary list. Give each id, and each name or word the user may
  not know, a dotted underline at its first mention in each section. A click or tap shows its
  meaning in brackets right after it, in about 15 plain words. A second tap hides it. Hover opens
  nothing. Use this markup, which needs no script:
  `<details class="term"><summary>word</summary>(meaning)</details>`, styled `display: inline` with
  a dotted underline on the `summary`.

## The strings block

`grill.js` writes 9 interface strings. Put this block in the page, before the `grill.js` script, in
the page language. A missing key falls back to the English default in `grill.js`. `{n}` is a
question number or a count, and `{p}` is a picked letter.

```html
<script type="application/json" id="grill-strings">
{
  "met": "✓ holds",
  "unmet": "✗ does not hold: ",
  "pending": "pending",
  "notApplicable": "Q{n} does not apply",
  "picked": "Q{n} picked {p}",
  "left": "{n} left",
  "allAnswered": "all answered ✓",
  "copied": "Copied ✓",
  "selected": "Selected, press ⌘C"
}
</script>
```

The page writes the other labels in the page language too. Their English defaults are:

| label | English default |
|---|---|
| the required zone heading | `Required` |
| the optional zone heading | `Optional: you may leave these unanswered this round. Each one comes back next round.` |
| the flip line, for a rule | `Flip: <document> rule <n> · also re-ask <questions>` |
| the flip line, for a rejected direction | `Flip: R<n> Q<m> · also re-ask <questions>` |
| the foundation line | `Write reopen the foundation in Other` |
| the recommendation radio | `A · Yes — <rec>` |
| the panels | `Now`, `After` |
| the copy buttons | `Copy` |

## It must show

- **One page per grill.** Each round republishes the same page. The open round is on top, the
  decisions so far are below it, and the answer block is last.
- **The title.** `R<n> · <slug> <short name>`, `Final · …` or `Stopped · …`. Only the prefix
  changes between rounds.
- **The problem part first** (SKILL.md › *The interview*). The intent question is Q1. A later
  round's first question is the intent recheck. Its drawing is the read-back table: one row per new
  answer, with "you said", "I read it as" and the assumption with its fact.
- **Two zones** (SKILL.md › *Two zones*). The open round puts its questions in two zones, in this
  order. `<div class="zone" data-zone="required">` holds the intent question (or the intent
  recheck) and each open `foundation` question, under the required zone heading.
  `<div class="zone" data-zone="optional">` holds every other question, with no cap, under the
  optional zone heading. That heading says in words that this round may leave them unanswered.
  Give the required zone one `<span class="left">` after its heading: `grill.js` writes in it how
  many answerable required questions are still open. Style the two zones so they differ at a
  glance.
- **A question** shows its `Q<n>`, its title, its condition label, its drawing, the situation in
  plain words, the question line, then the radios: the recommendation first (the recommendation
  radio label and its one-line why), never preselected, plus an Other field.
- **The flip line.** A way that conflicts with a decided thing keeps its radio. Its label ends with
  one `<span class="flip">` line, below the way's text, in the flip line format. Example:
  `Flip: pricing-rules rule 3 · also re-ask R2 Q3`. The way gets its "After" panel like every other
  way. A way that conflicts with a decided `foundation` shows its cost and its flip line as text,
  with no radio, plus the foundation line. Never write a line that drops a way for being decided.
- **Every question leads with a drawing.** The user must see what a question asks from its drawing
  at a glance. The text only annotates the drawing. What the drawing shows, the text does not
  repeat. There is no word cap. Q1 is a question too. The problem part around it keeps its shape,
  and its table of the ways can be Q1's drawing.
- **A tag** (`foundation`) sits after the title as a pill, by the *Terms* rule. `foundation` is
  amber.
- **A condition** is markup, not prose. A question that rests on another answer carries
  `data-if="Q<n>=<letters>"` or `data-if="Q<n>!=<letters>"` and one `.cond` label with the
  condition text. Point it at the nearest parent only. The parent carries the rest of the chain.
  Before each publish, read each body for a reference to another question. Give each one its
  `data-if`.
- **A disabled block.** `grill.js` disables a block while its condition is pending or not met. The
  page CSS dims it (`[data-off]`), but the block stays visible and its Other field stays usable.
  The label reads the `pending`, `met` or `unmet` string. Style the three `data-state` values.
- **The drawing shows the change.** A "Now" panel, then one "After" panel per choice that changes
  something (`data-pick="<letter>"`). Copy "Now" from the source. "After" holds the exact words or
  drawing the brief will hold. Each panel holds the drawing plus at most one caption line. A panel
  of prose alone is no drawing. The recommendation has a dotted border that is not blue. The pick
  (`.picked`) has a solid blue border. At phone width the panels stack, "Now" on top.
- **The form follows the content.** Every question needs one of these forms: a wireframe mock for
  UI, a timeline for timing, boxes and arrows for a flow, a table for states or reasons, del/ins for
  wording, a diff for code. The problem part keeps its table of the ways and their cost. A dense
  situation may get a diagram. A generated image is only for an idea that boxes and arrows cannot
  carry: use an image tool of the host, else a diagram.
- **A UI question draws its wireframe inline**, in HTML/CSS or SVG. When a mock or a screenshot
  already exists, cite or reuse it instead. A round adds no app run.
- **The restatement** closes each round as text, with no radios.
- **The answer block** is a read-only `<pre id="answer" data-header="rethink <slug> round <n>">`
  with a `#copy` button. The header word is `rethink`, unless a caller sets another. It is the last
  thing on the page. `grill.js` gives the button a `data-state` of `copied` or `selected` for 1.5 s
  after each click. The page CSS styles `button#copy[data-state]`.
- **Language.** The page text uses the page language (SKILL.md › *The page*). Radio values and the
  answer block stay English, because they are read back.
- **The final page** shows the outcome and the brief (SKILL.md › *The end*). It has no questions
  and no answer block. Put the brief in a read-only `<pre id="brief">`, with a
  `<button data-copy="brief">` beside it. `grill.js` copies the text and sets the button's
  `data-state` like `#copy`. The page CSS styles `button[data-copy][data-state]`.

## It must never

- Never publish a question whose panels hold only text. Check each `section.q` before each publish.
- Never show a decorative visual. A picture that removes no text is decorative.
- Never preselect a radio, or take a recommendation for an answer.
- Never hide a disabled block, or lock its Other field.
- Never put a question outside the two zones, or an optional question in the required zone.
- Never make the answer block `sticky` or `fixed`.
- Never store answers in the page. The user pastes the block into chat.
- Never restyle behaviour in script, or add behaviour outside `grill.js`. Fix `grill.js` instead.
- Never put a label in a generated image. Captions go in the HTML.
- Never use a paid image API. No image tool, or a failed image → draw a diagram, and say so in chat.
