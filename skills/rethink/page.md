# rethink — the page

What a grill page must show and what it must never do. The behaviour is code: inline `grill.js`
(next to this file) verbatim in a `<script>` at the end of the page. Its header comment is the
contract of the behaviour. Add no other behaviour: fix `grill.js` instead.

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
picks or of ticked items, `{q}` is a list of question numbers, and `{i}` is the place of a question in Focus Mode.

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
  "fixRow": "Correct row {n}",
  "noPick": "no answer yet",
  "answered": "✓ answered",
  "focusOn": "Focus Mode",
  "focusOff": "Show all questions",
  "back": "← Back",
  "next": "Next →",
  "position": "Question {i} of {n}",
  "focusDone": "All answered ✓ Copy the answer block below.",
  "done": "{k} / {n} done"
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
| the Q1 line, when the Q1 block has a row | `This asks only whether the table says the direction you want. The review comments on it are above. Every other case against an item is its own question below. The how comes in the How zone.` |
| the Q1 options | `A · Yes — the table says the direction I want`, `B · No — show me your reading row by row` |
| the reading columns | `#`, `You said`, `I read it as` |
| my proposals heading and line | `My proposals`, `What you may not have thought of: what to delete, what an expert does, how the plan fails.` |
| the guess mark | `guess` |
| no proposal (since line or header line) | `My proposals: the three angles gave nothing.` |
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
| the option panel lines | `Recommended because`, `Why pick it`, `Against`, `Reply to the case against` |
| the reply line when none was found | `Nothing found. Looked up: <what>.` |
| the panel titles | `Now`, `After · <letter>` |
| the question fold | `Details` |
| the fold summaries | `Checked and agreed (<n>)`, `Restatement: <what it assumes>`, `Decided in round <n> (<k> questions)`, `What I read from you (<n> rows)` |
| the checked fold columns | `#`, `Item`, `Why it holds` |
| the picked list heading | `Your picks` |
| the not-recommended heading (final page) | `You picked these over the recommendation` |
| the copy buttons | `Copy` |
| the next-step heading (final page) | `Next steps`, for one item `Next step` |
| the step heading | `Step <n>` |
| the parallel label | `can run in parallel` |
| the wait line | `waits for <what>` |
| the comparison table columns | `Cost`, `Risk`, `Reversible`, `What it blocks` |
| the review summary heading | `Review summary` |
| the discussion block heading | `Review discussion` |
| the pick, as the short line | `The reviewer picks <X> too` |
| the pick, as two sides | `Reviewer recommends`, then `Defense's view` or `What changed it` |
| the no-comment line of Q1 | `The reviewer has nothing against the intentions and the goals` |
| the pointer line of Q1 | `The review of <kind> <id> is in Q<n>` |
| the discussion row labels | `Review`, `Defense`, `Conclusion` |
| the conclusion marks | `settled`, `middle way`, `not settled, you decide` |
| the decide line, when the mark is `not settled, you decide` | `To take the reviewer's side, pick <X>`, or `To take the reviewer's side, write it in Other` |

## It must show

### One home for each thing

State each thing once, in its one home. Never repeat a fact in two homes.

| the thing | its one home |
|---|---|
| the whole proposal at a glance | the plan block: one sentence and one drawing |
| what the review changed in the whole round | the review summary |
| what the round asks | the header line: the count of direction and how questions |
| what changed since the last round | the since line (counts and where), and the change mark on each item, question, drawing panel and option panel |
| the question | the ask line of its question |
| the state today | the one "Now" drawing of its question |
| what a way is (its result) | its panel in the what row |
| why to pick a way or not (for, against, the reply to the case against) | its option panel |
| what the reviewer and the defense said, and the conclusion | the discussion block of its question, or its `Details` fold for a small comment |
| a decided rule that the way changes | the changes note, last on its option panel |
| the recommendation and its reasoning | the first option panel: the pill and the `Recommended because` steps |
| other evidence (fact tables, long diagrams, counts) | the `Details` fold of its question |
| assumptions, and each case that gives no question | the checked fold at the end of the page |
| the restatement, the decisions of earlier rounds, the reading | the folds after the checked fold |
| the user's picks | the picked list above the answer block |

### The parts

- **One page per grill.** Each round republishes the same page. The open round is on top. Below it
  comes one `<div class="tail">` with the checked fold, the restatement fold, the earlier-decisions
  fold, the reading fold, the picked list and the answer block, in this order.
- **The title.** `R<n> · <slug> <short name>`, `Final · …` or `Stopped · …`. Only the prefix
  changes between rounds. The header under it has the review summary of a reviewed round, the plan
  block, the header line, and from round 2 the since line. It has no other prose.
- **The review summary** (review.md) is right under the title, above the plan block, in
  `<div class="review-sum">`. A round with no review has none. Under its heading, one sentence gives
  the result: does the recommendation stand? It names each subject that is not settled, with a link to
  its question. Then come at most 4 rows, a recommendation that the review changed first, then the
  largest changes. Each row has the subject, the old words in `<del>` → the new words in `<ins>`, and
  a link `<a href="#q<n>">`. With no change, there is no row. It gives no count of comments. When the
  review ran on a draft that the user never saw, the old words are those of the draft. On the final
  page, it covers every review of the grill: the new words are what the user decided, and it has no
  links, because that page has no questions.
- **The plan block** comes first, or right after the review summary, in `<div class="plan">`. One
  sentence holds the core idea and the outcome, as if the user takes every recommendation. Wrap each
  value in it that comes from a question in `<span class="val" data-from="<n>">` with a `.mark` child,
  as in the restatement, so `grill.js` marks each open value. Then one drawing shows the whole
  proposal. Its form follows the content: a UI wireframe, a flow or a timeline (*The lead drawing*).
  Each part of the drawing carries the question that decides it and its state, `decided` or `open`, as
  a link `<a href="#q<n>">`. The restatement stays in its fold.
- **The change marks** (SKILL.md › *Show the change*). From round 2, the user sees the change at a
  glance, before any reading. A `new` or `changed` mark is a pill in the accent colour, and its
  item, question, drawing panel or option panel gets a left bar in the same colour. A changed text shows the old
  words in `<del>` before the new words in `<ins>`. A `deleted` Q1 item stays one round, struck
  through, with its reason. An unchanged Q1 item has no mark and is dimmed, but stays readable. An
  `asked again` question is never dimmed, because it still needs an answer. The marks compare with the
  last round that the user saw. A change that a review made in a draft before that gets no mark. Each
  since-line entry links to its question: give each `section.q` an `id="q<n>"`.
- **The direction part first** (SKILL.md › *The direction part*). Q1 is the intention table, the
  direction the user wants. Then come the re-asked decided questions, my proposals and the
  challenge questions.
- **The Q1 table.** Q1 shows in every round, with the Q1 line. Its drawing is one table with one
  row per intention and the three Q1 table columns, after the number column. A cell holds at most 2
  items. Each item shows its kind and id, its words, its source mark and, from round 2, its change
  mark. A
  challenged item also shows a pointer pill to its question, for example `→ Q3`. Nothing else: no
  against line and no fact. At phone width each row stacks into one block, and the table never
  scrolls sideways.
- **Q1 has two options**, with the Q1 options: `A` (the recommendation, `data-rec="A"`) and `B`.
- **The reading** (SKILL.md › *The reading*) is one `<details class="fold" id="reading">`, closed,
  in the tail. It holds one table with the reading columns, and each row of it is a
  `<tr data-row="<n>">`. With Q1 = B, `grill.js` moves the fold under the option panels of Q1, opens
  it, and adds one `input.fix` per row, with the `fixRow` string as its placeholder. With Q1 not B,
  the fold goes back to the tail and the fields hide. Their text stays, and it counts only while
  Q1 = B. The answer line of Q1 then holds each correction with its row number (SKILL.md › *The
  page*).
- **A settled Q1** (SKILL.md › *The direction part*) carries `data-settled` on its
  `section.q`. `grill.js` picks its recommendation on load, unless the user already left an answer
  for it. It starts folded (*Collapse*) and keeps its table. A Q1 that is not settled has no
  `data-settled`.
- **My proposals** (SKILL.md › *My proposals*) sit under the my proposals heading and line. Each one
  is a `section.q`. The guess mark is a pill after the title. With no proposal, the part is absent.
- **A re-asked decided question** has the hang line `Re-ask <what>: <words>`.
- **A question**, visible part, from top to bottom:
  1. The head: `<div class="qh">` as the first child of the `section.q`, with `Q<n>`, a title in
     plain words about the subject, the tag pill and the condition label. A title never starts
     with a reference number.
  2. The hang line, when the question hangs on something, in the hang line format. Example:
     `Challenge goal 1.2: <words>`, or `Challenge assumption (intention 2): <words>`.
  3. One "Now" drawing: the state today, copied from the source, with at most one caption line.
     Q1 leads with its table.
  4. The what row, under the label `What each option is`, when the question has more than one
     option. It replaces the lone "Now" drawing.
  5. The discussion block, in a reviewed round. In Q1, it sits under the table, above the Q1 line.
  6. At most one situation line, then the ask line.
  7. The why list, under the label `Why`: the option panels, in one vertical list.
  8. The Other field.
  9. One `<details class="more">` fold, label `Details`, closed. It holds every evidence table,
     long diagram and extra fact. No fold when there is nothing to put in it.
- **The what row.** One "Now" panel, then one `<div class="panel" data-pick="<letter>">` per
  option, titled `After · <letter>`. Each panel is a drawing with at most one caption line. An
  option that changes nothing gets a panel too: the Now drawing, marked unchanged. A click on a
  panel picks its option. The recommended panel has a dotted border that is not blue. The pick
  (`.picked`) has a solid blue border. The "Now" panel takes the full width of the what row, as
  its own first line. The option panels share the lines below it, side by side. The page CSS does
  this with one rule for the panel that has no `data-pick`, for example
  `.what > .panel:not([data-pick]) { grid-column: 1 / -1 }`. A "Now" drawing is often a table, and
  a table beside the option panels is too narrow to read. At phone width the panels stack, "Now"
  on top.
- **The option panel** holds the reasons for and against one option, never what it is:

  ```html
  <div class="opt rec" data-pick="A">
    <label><input type="checkbox" value="A"><span class="name">A · Yes — <the way></span></label>
    <div class="why"><b>Recommended because</b><ol>    (first option panel only)
      <li>…a looked-up fact…</li><li>…what follows…</li><li>…why it beats B…</li></ol></div>
    <div class="ln for"><b>Why pick it</b> …</div>          (every other option panel)
    <div class="ln ag"><b>Against</b> …the strongest looked-up case…</div>
    <div class="ln re"><b>Reply to the case against</b> …the best answer, with its fact…</div>
      or, when no reply was found:
    <div class="ln re"><b>Reply to the case against</b> Nothing found. Looked up: <what>.</div>
    <p class="changes">Changes a decided rule: …. Re-asked next round: …</p>
  </div>
  ```

  The `.name` is the way in one sentence. It must read alone, because the picked list shows only
  it. The order on an option panel is the name, the reasons for, Against, the reply to it and the changes note. Each
  `.ln` line is one `<div>` line, never a `<p>`: the parser closes a `<p>` at a `<details>` start tag. More goes to the `Details` fold. The recommendation comes first, with its
  pill, never preselected. When the recommendation leaves the proposal, the option panel of the proposal is marked
  as the user's own words. A `details.term` goes in a `.ln` line, never inside the `<label>`.
- **The reasons** (SKILL.md › *Challenge first*) go in the lines of the markup above: `.why` on the
  first option panel, `.ln for` on every other one, then `.ln ag` and `.ln re` on each. Each
  reasoning step is one visible line. A case against where nothing was found has no reply line. Q1,
  and a question with one option, has no what row and no reasons on its option panels. Q1 has no
  `Details` fold, with one exception: what a review puts there (review.md › *The round*).
- **A challenge question** hangs on its Q1 item by the hang line. It shows the fact and the weak
  point, and has the other ways as option panels. It has no opening case-against line. A challenge question
  on an item that is not the intention carries `data-if` on the question of its row's intention,
  when that question exists.
- **Every table has a number column** first, header `#`, from 1 in each question (SKILL.md ›
  *Numbers*). A table whose rows are the options of the question uses the option letters instead.
- **Two zones** (SKILL.md › *Two zones*). The open round puts its questions in two zones, in this
  order. `<div class="zone" data-zone="direction">` holds Q1, the re-asked decided questions, my
  proposals, the challenge questions and each open `foundation` question, in this order, under the
  direction zone heading and line. `<div class="zone" data-zone="how">` holds every other question,
  with no cap, under the how zone heading and line. Every how question starts open, and none
  shows a default answer. A contested round (SKILL.md › *The direction part*) has no how zone, and its
  direction zone carries `data-contested`. `grill.js` reads it: the status line then never says
  `ends`. Give each
  zone one `<span class="left">` after its heading: `grill.js` writes in it how many of its
  answerable questions are still open. Style the two zones so they differ at a glance. By default
  the direction zone has the solid frame and is the main body.
- **The style swap.** When the direction zone holds only Q1, with no re-asked decided question, no
  proposal, no challenge question and no open `foundation` question, give it `data-compact`. The page CSS then shows its questions
  compact, and gives the how zone the solid frame as the main body
  (`.zone[data-compact] ~ .zone[data-zone="how"]`).
- **Collapse.** Every question starts open, except one that carries `data-settled`: the page answers
  it for the user, and it has nothing new to review. Today that is a settled Q1. `grill.js` adds
  `.qcaret`, `.qbar` and `.qpick`, and the page CSS styles them. The caret has a hover and a focus
  state. The head has no hover state.
- **The answered mark.** `grill.js` ends the head of each answered question with `.qdone`. The page
  CSS styles it as a small green pill, set apart from the title. Write no such mark in the HTML.
- **Focus Mode** shows one question at a time. An option panel that needs words in the Other field
  carries `data-text`. `grill.js` adds `.focusbar` (`button.focus-toggle`) and `.focusnav`
  (`button.back`, `.pos`, `button.next`), and the page CSS styles them. `.focusbar` may be `sticky`
  or `fixed`.
- **The choices are checkboxes.** Each choice has a `<label>` with an
  `<input type="checkbox" value="<letter>">`, so the user may pick more than one way. A question
  needs one pick. A second pick makes `grill.js` show the `multi` line under the question, and the
  page CSS shows `.multi` in red. The answer line then holds the letters only, for example `3 a,c`.
- **A comparison** (SKILL.md › *More than one pick*) sits at the top of the direction zone. It shows
  one "After" panel per picked way, side by side, and a table of the picked ways with the
  comparison table columns. Each cell holds one looked-up fact. Its options are the picked ways, plus
  a combined way when the facts allow one.
- **The discussion block** (review.md › *The round*) shows the review in the question that it touches:

  ```html
  <div class="talk">
    <div class="tt">Review discussion</div>
    <div class="same">The reviewer picks A too</div>
      or the two sides (review.md › *The pick*):
    <div class="sides">
      <div><b>Reviewer recommends</b> B · <the way>. <its reason></div>
      <div><b>Defense's view</b> A · <the way>. <its reason></div>
    </div>
    <div class="end"><b>Conclusion</b> … <span class="verdict" data-verdict="middle">middle way</span></div>
    <div class="talkrow">                                       (at most 3)
      <div class="where">Goal 1.1</div>
      <div class="sides">
        <div><b>Review</b> …the problem. …the change that the reviewer wants…</div>
        <div><b>Defense</b> …</div>
      </div>
      <div class="end"><b>Conclusion</b> … <span class="verdict" data-verdict="settled">settled</span></div>
    </div>
  </div>
  ```

  - The pick comes first. review.md › *The pick* says when it is the short line, and what the two sides
    and the conclusion hold. Q1, and a question of a document or text review, has no pick.
  - In Q1, each comment on an intention or a goal that another question holds is one
    `<div class="to">` line with the pointer text and a link to that question. The no-comment line shows
    only when the Q1 block has no row and no pointer.
  - Each row names what it touches: the recommendation, `option B`, or an item with its kind and id. A
    row that is not settled comes first. More than 3 rows → join the rows that touch the same thing,
    and the joined row takes its least settled mark. The rows that are still left over go in the
    `Details` fold, with both sides and the conclusion.
  - A conclusion that is not settled ends with the decide line. It names the option that holds the
    reviewer's side, else the Other field. In Q1 it is always the Other field.
  - `data-verdict` is `settled`, `middle` or `open`, and the page CSS gives each one its own colour. At
    phone width the two sides stack, the reviewer on top.
  - The block carries no `data-pick`: a click in it picks nothing.
- **The changes note** (SKILL.md › *A decided rule stays a way*) is one `<p class="changes">`, last
  on the option panel, in the changes note format. It sits apart from the reasons (a top rule or a
  gap), in the amber notice colour, not the warn colour. With nothing to re-ask, drop the second
  sentence.
- **A tag** (`foundation` or `try first`) sits after the title as a pill, by the *Terms* rule.
  `foundation` is amber. `try first` has a second colour that is not blue.
- **A condition** is markup, not prose. A question that rests on another answer carries
  `data-if="Q<n>=<letters>"` or `data-if="Q<n>!=<letters>"` and one `.cond` label with the
  condition label text, for example `counts only if Q3 = A`. Point it at the nearest parent only. The parent carries the rest of the chain.
  Before each publish, read each body for a reference to another question. Give each one its
  `data-if`.
- **A prerequisite question** (SKILL.md › *A prerequisite question*) carries no `data-if`.
- **A dimmed block.** `grill.js` sets `data-off` on a block while its condition is unmet. Its
  options stay clickable: a pick there is an early answer (SKILL.md › *Conditions*), with no
  toggle. A pending block is not dimmed. The label reads the `pending`, `met` or `unmet` string.
  Style the three `data-state` values. The page CSS dims only the option panels and the drawing panels of a block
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
  `#copy` button, then one empty `<p id="answer-status">`. They are the last things on the page, never
  `sticky` or `fixed`. The header word is `rethink`, unless another skill sets another. The session
  id is `<slug>-<YYYYMMDDHHMMSS>`, made once in round 1 of a grill session. Every later round of that
  session copies it unchanged. A new session on the same request makes a new one. Give `data-turn` to
  each option panel of another direction (SKILL.md › *The direction part*), and to each option of a
  prerequisite question that changes the recommendation of a later question. The page CSS styles
  `button#copy[data-state]` (`copied` or `selected`).
- **Language.** The page text uses the page language (SKILL.md › *The page*). Option values and the
  answer block stay English, because they are read back.
- **The final page** shows the outcome and the brief (SKILL.md › *The end*). It has no questions,
  no answer block and no list of review comments. After a review, it keeps the review summary. When
  the last paste picked a way that is not the recommendation, the page lists each such pick above the
  brief, under the not-recommended heading: the question, the pick and its `Against` line from that
  round. This list replaces a read-back round. Put the brief in a read-only `<pre id="brief">`, with a
  `<button data-copy="brief">` beside it. `grill.js` copies the text and sets the button's
  `data-state` like `#copy`. The page CSS styles `button[data-copy][data-state]`. A skill that
  sends the result elsewhere may drop the brief block.
- **The next-step block**, an option for another skill. Such a skill may put on the final page what
  the user does next, in the element with the id `next`. An item is one command, or one act of the
  user in plain words. A command sits alone in a `<code>`, with its own `<button data-copy>`
  beside it: the empty `data-copy` copies that `<code>`. An act has no button. No button copies the
  whole list.
  - **Two or more items** → a checklist of numbered steps:

    ```html
    <div id="next" data-session="<session id>">
      <h2>Next steps <span class="count"></span></h2>
      <div class="step">
        <h3>Step 1 <span class="par">can run in parallel</span></h3>
        <ul>
          <li><label><input type="checkbox"> <code><command></code></label>
            <button data-copy>Copy</button> <span class="note"><a short note></span></li>
          <li><label><input type="checkbox"> <an act of the user></label>
            <span class="note"><a short note></span></li>
        </ul>
      </div>
      <div class="step">
        <h3>Step 2</h3>
        <p class="wait">waits for the design picked in step 1</p>
        <ul>…</ul>
      </div>
    </div>
    ```

    The order of the step boxes is the sequence. The items in one box can be done in parallel. Only
    a box with two or more items has the parallel label. A box that waits names what it waits for in
    its wait line. The session id is the one of the answer blocks of this grill. A republished final
    page copies it unchanged, because the ticks are saved under it.
  - `grill.js` fills `.count`, keeps the ticks, and sets `data-done` on the `li` of a ticked item.
    The page CSS dims its label and its note, and strikes them through. It never dims the copy
    button. The words of a label are the key of its tick, so put a detail that may change in the note.
  - **One item** → one line, with no checkbox, no step box and no parallel label:
    `<p id="next"><b>Next step</b> <code><command></code> <button data-copy>Copy</button></p>`.
  - **No item** → no next-step block.
  - **In Markdown**, each step is a heading with its parallel label and its wait line, and each item
    is a `- [ ]` line with its note. One item is one plain line.

## It must never

- Never show a decorative visual. A picture that removes no text is decorative.
- Never write answers into the published HTML. The user pastes the block into chat.
- Never put a label in a generated image. Captions go in the HTML.
- Never use a paid image API. No image tool, or a failed image → draw a diagram, and say so in chat.
