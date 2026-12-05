# rethink — the page

What a grill page must show and what it must never do. The behaviour is code: inline `grill.js`
(next to this file) verbatim in a `<script>` at the end of the page.

## Make the page

- **The medium.** An Artifact page first: a private page that the host's Artifact tool publishes.
  Load the host's page-design guidance first, when it has one. Write the HTML in a scratch folder,
  then publish it. Each round republishes the same URL.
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
  a dotted underline on the `summary`. Style `details.term:not([open])::details-content { display:
  none }` and `details.term[open]::details-content { display: inline }`. An inline box ignores
  `content-visibility: hidden`, so one inline rule shows the meaning while the term is closed. With
  no inline rule, new Chrome breaks the line after the word.

## The strings block

`grill.js` writes 27 interface strings. Put this block in the page, before the `grill.js` script, in
the page language. A missing key falls back to the English default in `grill.js`. `{n}` is a
question number or a count, `{p}` is a picked letter or a list of them, `{k}` is a count of
picks, `{q}` is a list of question numbers, `{i}` is the place of a question in Focus Mode, and
`{a}` is a default answer.

```html
<script type="application/json" id="grill-strings">
{
  "met": "✓ holds",
  "unmet": "✗ does not hold: ",
  "pending": "pending",
  "notApplicable": "Q{n} does not apply",
  "picked": "Q{n} picked {p}",
  "left": "{n} left",
  "howLeft": "{n} still open",
  "allAnswered": "all answered ✓",
  "copied": "Copied ✓",
  "selected": "Selected, press ⌘C",
  "openMark": " (recommended, open)",
  "goesOn": "Paste this: the grill goes on, {n} questions still open",
  "readBack": "Paste this: the grill goes on to read back your answers",
  "howNext": "Paste this: the grill goes on to the how of the direction you chose",
  "ends": "Paste this: the grill ends",
  "multi": "Picked {k}, this question needs 1. The next round compares {p}.",
  "compares": "Paste this: the grill goes on, the next round compares your picks in {q}",
  "byDefault": "default: {a}",
  "accept": "Accept the other defaults ({n})",
  "fixRow": "Correct row {n}",
  "noPick": "no answer yet",
  "focusOn": "Focus Mode",
  "focusOff": "Show all questions",
  "back": "← Back",
  "next": "Next →",
  "position": "Question {i} of {n}",
  "focusDone": "All answered ✓ Copy the answer block below."
}
</script>
```

The page writes the other labels in the page language too. Their English defaults are:

| label | English default |
|---|---|
| the direction zone heading | `Direction` |
| the direction zone line | `Answer these first. The questions below rest on them.` |
| the how zone heading | `How` |
| the how zone line | `These questions shape the brief. You may answer them over several rounds. An unanswered one stays out of the brief.` |
| the changes note, for a rule | `Changes a decided rule: <document> rule <n> (<the rule>). Re-asked next round: <questions>` |
| the changes note, for a rejected direction | `Changes a decided answer: R<n> Q<m> (<its subject>). Re-asked next round: <questions>` |
| the foundation line | `Write reopen the foundation in Other` |
| the header line | `This round asks <d> direction questions and <h> how questions.` |
| the Q1 line | `This asks only whether the table says the direction you want. A case against an item is its own question below. The how comes in the How zone.` |
| the Q1 options | `A · Yes — the table says the direction I want`, `B · No — show me your reading row by row` |
| the reading columns | `#`, `You said`, `I read it as` |
| my proposals heading and line | `My proposals`, `What you may not have thought of: what to delete, what an expert does, how the plan fails.` |
| the guess mark | `guess` |
| no proposal (since line or header line) | `My proposals: the three angles gave nothing.` |
| the default block heading and line | `Defaults (<n> questions)`, `Each one has my default answer. Open the block to read the reasons and change any answer.` |
| the condition label | `counts only if Q<n> = <X>` |
| the number column header | `#` |
| the Q1 table columns | `Intention`, `Goal`, `Non-goal` |
| the item kinds | `intention`, `assumption`, `goal`, `non-goal` |
| the Q1 source marks | `you said`, `I inferred` |
| the change marks | `new`, `changed`, `deleted`, `asked again` |
| the since line | `Since round <n>: <a> new, <c> changed, <d> deleted (<where>). Unchanged items are dimmed.` |
| the since line, with no change | `No change in the direction since round <n>.` |
| the hang lines | `Challenge <kind> <id>: <words>`, `Re-ask <what>: <words>` |
| the user's proposal mark | `(your own words)` |
| the recommendation | `A · Yes — <rec>`, with the pill `recommended` |
| the question part labels | `What each option is`, `Why` |
| the option card lines | `Recommended because`, `Why pick it`, `Against`, `Reply to the case against` |
| the reply line when none was found | `Nothing found. Looked up: <what>.` |
| the panel titles | `Now`, `After · <letter>` |
| the question fold | `Details` |
| the fold summaries | `Checked and agreed (<n>)`, `Restatement: <what it assumes>`, `Decided in round <n> (<k> questions)`, `What I read from you (<n> rows)` |
| the checked fold columns | `#`, `Item`, `Why it holds` |
| the picked list heading | `Your picks` |
| the not-recommended heading (final page) | `You picked these over the recommendation` |
| the copy buttons | `Copy` |
| the comparison table columns | `Cost`, `Risk`, `Reversible`, `What it blocks` |
| the comment question panels | `Review`, `Defense` |
| the defense verdicts | `confirmed`, `partly`, `rebutted` |
| the comment question labels | `Change: as the reviewer says`, `Change: the defense's fix`, `No change` |

## It must show

### One home for each thing

State each thing once, in its one home. Never repeat a fact in two homes.

| the thing | its one home |
|---|---|
| the whole proposal at a glance | the plan block: one sentence and one drawing |
| what the round asks | the header line: the count of direction and how questions |
| what changed since the last round | the since line (counts and where), and the change mark on each item, question, panel and card |
| the question | the ask line of its question |
| the state today | the one "Now" drawing of its question |
| what a way is (its result) | its panel in the what row |
| why to pick a way or not (for, against, the reply to the case against) | its option card |
| a decided rule that the way changes | the changes note, last on its option card |
| the recommendation and its reasoning | the first option card: the pill and the `Recommended because` steps |
| other evidence (fact tables, long diagrams, counts) | the `Details` fold of its question |
| assumptions, and each case that gives no question | the checked fold at the end of the page |
| the restatement, the decisions of earlier rounds, the reading | the folds after the checked fold |
| the user's picks | the picked list above the answer block |

### The parts

- **One page per grill.** Each round republishes the same page. The open round is on top. Below it
  comes one `<div class="tail">` with the checked fold, the restatement fold, the earlier-decisions
  fold, the reading fold, the `#accept` box, the picked list and the answer block, in this order.
- **The title.** `R<n> · <slug> <short name>`, `Final · …` or `Stopped · …`. Only the prefix
  changes between rounds. The header under it has the plan block, the header line, and from round 2
  the since line. It has no other prose.
- **The plan block** comes first, in `<div class="plan">`. One sentence holds the core idea and the
  outcome, as if the user takes every recommendation. Then one drawing shows the whole proposal.
  Its form follows the content: a UI wireframe, a flow or a timeline (*The lead drawing*). Each part
  of the drawing carries the question that decides it and its state, `decided` or `open`, as a link
  `<a href="#q<n>">`. The restatement stays in its fold.
- **The change marks** (SKILL.md › *Show the change*). From round 2, the user sees the change at a
  glance, before any reading. A `new` or `changed` mark is a pill in the accent colour, and its
  item, question, panel or card gets a left bar in the same colour. A changed text shows the old
  words in `<del>` before the new words in `<ins>`. A `deleted` Q1 item stays one round, struck
  through, with its reason. An unchanged Q1 item has no mark and is dimmed, but stays readable. An
  `asked again` question is never dimmed, because it still needs an answer. Each since-line entry
  links to its question: give each `section.q` an `id="q<n>"`.
- **The direction part first** (SKILL.md › *The direction part*). Q1 is the intention table, the
  direction the user wants. Then come the re-asked decided questions, my proposals and the
  challenge questions.
- **The Q1 table.** Q1 shows in every round, with the Q1 line. Its drawing is one table with one
  row per intention and the three Q1 table columns, after the number column. A cell holds at most 2
  items. Each item shows its kind and id, its words, its source mark and, from round 2, its change
  mark. A
  challenged item also shows a pointer pill to its question, for example `→ Q3`. Nothing else: no
  against line and no fact. At phone width each row stacks into one card, and the table never
  scrolls sideways.
- **Q1 has two options**, with the Q1 options: `A` (the recommendation, `data-rec="A"`) and `B`.
- **The reading** (SKILL.md › *The reading*) is one `<details class="fold" id="reading">`, closed,
  in the tail. It holds one table with the reading columns, and each row of it is a
  `<tr data-row="<n>">`. With Q1 = B, `grill.js` moves the fold under the option cards of Q1, opens
  it, and adds one `input.fix` per row, with the `fixRow` string as its placeholder. With Q1 not B,
  the fold goes back to the tail and the fields hide. Their text stays, and it counts only while
  Q1 = B. The answer line of Q1 then holds each correction with its row number (SKILL.md › *The
  page*).
- **A settled Q1** (SKILL.md › *The direction part*) carries `data-settled` on its
  `section.q`. `grill.js` picks its recommendation on load, unless the user already left an answer
  for it. It starts folded (*Collapse*) and keeps its table. A Q1 that is not settled has no
  `data-settled`.
- **My proposals** sit in the direction zone after Q1 and the re-asked decided questions, under the
  my proposals heading and line. Each one is a `section.q` like every other question. A proposal
  with no looked-up fact carries the guess mark as a pill after its title. With no proposal, the
  part is absent, and the since line (in round 1, the header line) says so.
- **A re-asked decided question** sits in the direction zone after Q1 and before my proposals. It
  has the hang line `Re-ask <what>: <words>` and shows the old answer.
- **A question**, visible part, from top to bottom:
  1. The head: `<div class="qh">` as the first child of the `section.q`, with `Q<n>`, a title in
     plain words about the subject, the tag pill and the condition label. A title never starts
     with a reference number. A click on the head folds or unfolds the question. A collapsed
     question shows only its head and the `.qbar` that `grill.js` adds after it.
  2. The hang line, when the question hangs on something, in the hang line format. Example:
     `Challenge goal 1.2: <words>`, or `Challenge assumption (intention 2): <words>`.
  3. One "Now" drawing: the state today, copied from the source, with at most one caption line.
     Q1 leads with its table.
  4. The what row, under the label `What each option is`, when the question has more than one
     option. It replaces the lone "Now" drawing.
  5. At most one situation line, then the ask line.
  6. The why list, under the label `Why`: the option cards, in one vertical list.
  7. The Other field.
  8. One `<details class="more">` fold, label `Details`, closed. It holds every evidence table,
     long diagram and extra fact. No fold when there is nothing to put in it.
- **The what row.** One "Now" panel, then one `<div class="panel" data-pick="<letter>">` per
  option, titled `After · <letter>`. Each panel is a drawing with at most one caption line. An
  option that changes nothing gets a panel too: the Now drawing, marked unchanged. A click on a
  panel picks its option. The recommended panel has a dotted border that is not blue. The pick
  (`.picked`) has a solid blue border. At phone width the panels stack, "Now" on top.
- **The option card** holds the reasons for and against one option, never what it is:

  ```html
  <div class="opt rec" data-pick="A">
    <label><input type="checkbox" value="A"><span class="name">A · Yes — <the way></span></label>
    <div class="why"><b>Recommended because</b><ol>    (first card only)
      <li>…a looked-up fact…</li><li>…what follows…</li><li>…why it beats B…</li></ol></div>
    <div class="ln for"><b>Why pick it</b> …</div>          (every other card)
    <div class="ln ag"><b>Against</b> …the strongest looked-up case…</div>
    <div class="ln re"><b>Reply to the case against</b> …the best answer, with its fact…</div>
      or, when no reply was found:
    <div class="ln re"><b>Reply to the case against</b> Nothing found. Looked up: <what>.</div>
    <p class="changes">Changes a decided rule: …. Re-asked next round: …</p>
  </div>
  ```

  The `.name` is the way in one sentence. It must read alone, because the picked list shows only
  it. The order on a card is the name, the reasons for, Against, the reply to it and the changes note. Each
  `.ln` line is one `<div>` line, never a `<p>`: the parser closes a `<p>` at a `<details>` start tag. More goes to the `Details` fold. The recommendation comes first, with its
  pill, never preselected. When the recommendation leaves the proposal, the proposal card is marked
  as the user's own words. A `details.term` goes in a `.ln` line, never inside the `<label>`.
- **The reasons** (SKILL.md › *Challenge first*):
  - For. The first card has the reasoning `Recommended because`: an ordered list of at most 3
    steps, one line each, visible, the strongest part of the card after its name. Each step is a
    looked-up fact or what follows from it. The last step says why it beats the next best option,
    named by its letter. Every other card has one `Why pick it` line: the best looked-up case for
    it, from the side of someone who would pick it.
  - Against. Every card has one `Against` line: the strongest looked-up case.
  - Reply to the case against. One line right under it, in a plain style: the best answer, with a
    looked-up fact or a decided thing. When no reply was found, the line says so and names what
    was looked up, in a few words.
  - A case against where nothing was found says what was looked up, and has no reply line.
  - Q1, and a question with one option, has no what row and no reasons on its cards.
- **A challenge question** hangs on its Q1 item by the hang line. It shows the fact and the weak
  point, and has the other ways as cards. It has no opening case-against line. A challenge question
  on an item that is not the intention carries `data-if` on the question of its row's intention,
  when that question exists.
- **Every table has a number column** first, header `#`, from 1 in each question (SKILL.md ›
  *Numbers*). A table whose rows are the options of the question uses the option letters instead.
- **Two zones** (SKILL.md › *Two zones*). The open round puts its questions in two zones, in this
  order. `<div class="zone" data-zone="direction">` holds Q1, the re-asked decided questions, my
  proposals, the challenge questions and each open `foundation` question, in this order, under the
  direction zone heading and line. `<div class="zone" data-zone="how">` holds every other question,
  with no cap, under the how zone heading and line: first each how question with a trigger, then
  the default block. A contested round (SKILL.md › *The direction part*) has no how zone, and its
direction zone carries `data-contested`. `grill.js` reads it: the status line then never says
`ends`. Give each
  zone one `<span class="left">` after its heading: `grill.js` writes in it how many of its
  answerable questions are still open. Style the two zones so they differ at a glance. By default
  the direction zone has the solid frame and is the main body.
- **The style swap.** When the direction zone holds only Q1, with no re-asked decided question, no
  proposal, no challenge question and no open `foundation` question, give it `data-compact`. The page CSS then shows its questions
  compact, and gives the how zone the solid frame as the main body
  (`.zone[data-compact] ~ .zone[data-zone="how"]`).
- **Collapse.** The head of each question is the fold control. There is no fold button.
  `grill.js` makes the head clickable (`role="button"`, a tab stop, `aria-expanded`) and puts a
  `span.qcaret` at its start: `▾` open, `▸` collapsed. A click on the head, or Enter or Space,
  folds or unfolds the question. A click on a term or a link in the head does not. Every question
  starts open. Only the user's click folds it: a pick never does, and a load never does. The one
  exception is a question that carries `data-settled`: the page answers it for the user, and it has
  nothing new to review since the last round. Today that is a settled Q1, and the rule holds for
  every question in that state. It starts folded, and shows its head and its picked answer in the
  `.qbar`. The user can open it and change the answer, and a link to it opens it. The fold is
  presentation only: it is not a skip and not an approval. A question
  in the default block has no fold of its own: only the block folds. A
  collapsed question shows its head and a `<div class="qbar">` with a `.qpick` line: its answer as
  in the picked list. `grill.js` adds the display rules of the collapse and a pointer cursor on
  the head. The page CSS styles `.qcaret`, `.qbar` and `.qpick`, and a hover and focus state on
  the head.
- **The default block** (SKILL.md › *Two zones*) is one `<div class="defaults">` at the end of the
  how zone. Its first child is its head, `<div class="dh">`, with the default block heading and
  line. The how questions with no trigger follow it, each a `section.q` as usual. `grill.js` makes
  the head the one switch of the block (`role="button"`, a tab stop, `aria-expanded`, a leading
  `span.qcaret`), adds an `<ol class="dlist">` after it, and starts the block closed
  (`data-closed`). The closed block shows its head and the list: one line per question,
  `Q<n> · <title> — <answer>`, where the answer is the user's pick, else the `byDefault` string with
  the `.name` of the recommendation. Each line links to its question. A click on the head, or Enter
  or Space, opens or closes the whole block. A link to a question in the block opens the block. The
  page CSS styles `.defaults`, `.dh` and `.dlist`.
- **The accept box.** One `<div id="accept">` in the tail, right above the picked list. `grill.js`
  fills it with a `button.accept` (the `accept` string) and a list of each unanswered question of
  the default block whose condition is not unmet, with its default answer. A click picks the
  recommendation of each listed question. With no such question, the box hides. The page CSS
  styles `#accept`.
- **Focus Mode.** `grill.js` adds a `<div class="focusbar">` with a `button.focus-toggle` before the
  first zone. On, it shows one question at a time, with a `.focusnav` at its end: `button.back`,
  the `.pos` line and `button.next`. A pick never moves on, because the user may pick more than
  one option or fix a misclick. The user clicks Next. Next goes to the next question with no
  answer. An option card that needs words in the Other field carries `data-text`: its pick puts
  the cursor in the Other field. Back goes to
  the question before. A question whose condition does not hold is skipped. The questions of the
  default block are steps like every other question. While the user answers, Focus Mode hides the
  tail (the folds, the accept box, the picked list and the answer block). The last step shows the
  tail once: with no question left, `grill.js` sets `data-done` on `<html>`. The heading and the line
  of a zone, and the head and list of the default block, show only on the first question of that
  zone or block. Every answer stays when the user switches between Focus Mode and the standard view.
  The page CSS styles `.focusbar` and `.focusnav`.
- **The choices are checkboxes.** Each choice has a `<label>` with an
  `<input type="checkbox" value="<letter>">`, so the user may pick more than one way. A question
  needs one pick. A second pick makes `grill.js` show the `multi` line under the question, and the
  page CSS shows `.multi` in red. The answer line then holds the letters only, for example `3 a,c`.
- **A comparison** (SKILL.md › *More than one pick*) sits at the top of the direction zone. It shows
  one "After" panel per picked way, side by side, and a table of the picked ways with the
  comparison table columns. Each cell holds one looked-up fact. Its options are the picked ways, plus
  a combined way when the facts allow one.
- **A comment question** (review.md › *The round*) is a `section.q` like every other question. Its
  title is `C<n> · <where>`. Its drawing is two panels side by side: the review comment
  (`Problem`, `Change`) and its defense (the verdict as a pill, `Why`, and `Fix` when it is
  `partly`). Below them, one "After" panel per choice that changes the target
  (`data-pick="<letter>"`), as del/ins of the target's text. `no change` gets no panel. The
  choices are at most three, the recommendation first, with the comment question labels. At phone
  width the two panels stack, the comment on top.
- **The changes note.** A way that conflicts with a decided thing keeps its card. The card ends
  with one `<p class="changes">` in the changes note format, apart from the reasons (a top rule or
  a gap), in the amber notice colour, not the warn colour. Example: `Changes a decided rule:
  pricing-rules rule 3 (one price per plan). Re-asked next round: R2 Q3 (the trial length)`. With
  nothing to re-ask, drop the second sentence. The note states a consequence, never a reason
  against (SKILL.md › *A decided rule stays a way*). The way gets its panel like every other way.
  A way that conflicts with a decided `foundation` shows its cost and its changes note as text,
  with no checkbox, plus the foundation line. Never write a line that drops a way for being
  decided.
- **A tag** (`foundation` or `try first`) sits after the title as a pill, by the *Terms* rule.
  `foundation` is amber. `try first` has a second colour that is not blue.
- **A condition** is markup, not prose. A question that rests on another answer carries
  `data-if="Q<n>=<letters>"` or `data-if="Q<n>!=<letters>"` and one `.cond` label with the
  condition label text, for example `counts only if Q3 = A`. Point it at the nearest parent only. The parent carries the rest of the chain.
  Before each publish, read each body for a reference to another question. Give each one its
  `data-if`.
- **A dimmed block.** `grill.js` sets `data-off` on a block while its condition is unmet. Its
  options stay clickable: a pick there is an early answer (SKILL.md › *Conditions*), with no
  toggle. A pending block is not dimmed. The label reads the `pending`, `met` or `unmet` string.
  Style the three `data-state` values. The page CSS dims only the cards and the panels of a block
  with `data-off` (`[data-off] label`, `[data-off] [data-pick]`), never the whole section. The
  Other field never dims.
- **The lead drawing.** The user must see what a question asks from its "Now" drawing at a glance.
  The text only annotates it. Its form follows the content: a wireframe mock for UI, a timeline for
  timing, boxes and arrows for a flow, a table for states or reasons, del/ins for wording, a diff
  for code. Prose alone is no drawing. A generated image is only for an idea that boxes and arrows
  cannot carry: use an image tool of the host, else a diagram.
- **A UI question draws its wireframe inline** in its panels, in HTML/CSS or SVG. When a mock or a screenshot
  already exists, cite or reuse it instead. A round adds no app run.
- **A raw idea gets a mock too.** An option with no mock and no screenshot yet still gets a high-level
  mock in its panel. The grill draws it itself, in HTML/CSS or SVG, on this page, in this round.
  It needs no other skill or tool, and it never waits for a later round. An
  option that changes behaviour (what a click does) draws a numbered strip of steps: the user's
  action, what the screen shows next, and the end result in each tool the option touches. One
  "After" box per option is too thin for it. The "Now" panel draws the same steps for today. The
  `Details` fold says that the mocks are rough sketches, not final designs.
- **The folds before the answer block.** The checked fold, the restatement, the decisions of
  earlier rounds, then the reading, each in one `<details class="fold">`, closed. The
  earlier-decisions fold also lists each early answer that carries over, with its condition. Each `<summary>` says in one line
  what is inside, by the fold summaries. The checked fold is a summary, not the research log: one
  numbered table with the checked fold columns. Its rows are the items that got no question. Each
  row says in one short line, with the looked-up fact, why the item holds (SKILL.md › *Challenge
  first*). With no such item, it is absent. The restatement is text, with no checkboxes. Wrap each value that comes from
  a question in `<span class="val" data-from="<n>">`, where `<n>` is that question's `data-q`.
  `grill.js` gives the span `data-open` and a `.mark` child with the `openMark` string while the
  question has no line in the answer block, and clears both once it has one. A value with no
  question gets no span.
- **The picked list** sits right above the answer block: a small heading with the picked list
  heading, then an empty `<ul id="picked">`. `grill.js` fills it: one line per answered question,
  `Q<n> · <the .name of the pick>`. The page CSS hides `#picked:empty`.
- **The answer block** is a read-only
  `<pre id="answer" data-header="rethink <slug> round <n>" data-session="<session id>">` with a
  `#copy` button. The header word is `rethink`, unless a caller sets another. The session id is
  `<slug>-<YYYYMMDDHHMMSS>`, made once in round 1 of a grill session. Every later round of that
  session copies it unchanged. A new session on the same request makes a new one. `grill.js`
  saves the answers of the round in `localStorage` under the session id and the header after
  each change, and restores them on load. A refresh or a reopen keeps them, and another session
  or round never sees them. A page with no `data-session` saves nothing. Below it, one
  `<p id="answer-status">`: `grill.js` writes what this paste does, with the `goesOn`, `readBack`,
  `howNext` or `ends` string. An Other text gets `readBack`, also in a contested round, because
  the next round reads it back first. Else, in a contested round, a paste with no open question
  gets `howNext`, never `ends`. A pick of another direction gets `howNext`. A plain letter that
  is not the recommendation still gets `ends` (SKILL.md › *Read the paste back*). Give each option
  card of another direction (SKILL.md › *The direction part*) `data-turn`, so `grill.js` can
  tell. The block and its status line are the last things on the page. `grill.js` gives the
  button a `data-state` of `copied` or `selected` for 1.5 s
  after each click. The page CSS styles `button#copy[data-state]`.
- **Language.** The page text uses the page language (SKILL.md › *The page*). Option values and the
  answer block stay English, because they are read back.
- **The final page** shows the outcome and the brief (SKILL.md › *The end*). It has no questions
  and no answer block. When the last paste picked a way that is not the recommendation, the page
  lists each such pick above the brief, under the not-recommended heading: the question, the pick
  and its `Against` line from that round. This list replaces a read-back round. Put the brief in a read-only `<pre id="brief">`, with a
  `<button data-copy="brief">` beside it. `grill.js` copies the text and sets the button's
  `data-state` like `#copy`. The page CSS styles `button[data-copy][data-state]`. A caller that
  sends the result elsewhere may drop the brief block.
- **The next-step block**, a caller option. A caller may put on the final page the commands that the
  user runs next, in a read-only `<pre id="next">`, one command per line, with a
  `<button data-copy="next">` beside it. `grill.js` copies it like the brief. No command → no
  next-step block.

## It must never

- Never publish a question with no "Now" drawing, or with a drawing of prose alone. Check each
  `section.q` before each publish.
- Never list the options a third time: no option table, and no paragraph that repeats a card.
- Never publish a panel of prose alone.
- Never put an against line or a fact in the Q1 table, and give Q1 no `Details` fold.
- Never publish round 2 or later with no since line, or with a changed item that has no change
  mark.
- Never write a case that failed as `Against:` on the page, or show the research tags and results.
- Never publish an option card without its for, its against, and the reply to the case against,
  except a case against where nothing was found. Never invent a reply.
- Never write a bare reference such as "rule 7" or "2.2" (SKILL.md › *Numbers*).
- Never show a decorative visual. A picture that removes no text is decorative.
- Never preselect an option, or take a recommendation for an answer. The one exception is a
  settled Q1: `data-settled` lets `grill.js` pick its Yes on load and start it folded, and the user
  can open it and change it. The
  user's click on the accept button picks defaults too.
- Never hide a dimmed block, disable its options, or dim or lock its Other field.
- Never fold a question of the default block on its own, or start the block open.
- Never put a question outside the two zones, or a how question in the direction zone.
- Never write a how question in a contested round.
- Never make the answer block `sticky` or `fixed`.
- Never write answers into the published HTML. The user pastes the block into chat.
- Never restyle behaviour in script, or add behaviour outside `grill.js`. Fix `grill.js` instead.
- Never put a label in a generated image. Captions go in the HTML.
- Never use a paid image API. No image tool, or a failed image → draw a diagram, and say so in chat.
