---
name: rethink
user-invocable: true
description: >-
  Interview the user about a request, problem first, until the user understands it better and the
  intent is shared. Use it on `/rethink`, or when the user asks to grill, pressure-test, vet or
  sanity-check a request, a plan or a proposal. It ends with one brief and starts no work. With
  `--review`, a fresh reviewer reviews a document, a text or the open round, a fresh agent
  defends it, and each comment becomes a question of a grill round.
---

# rethink — grill a request until the problem is clear

`/rethink <text | path>`. The input is the request as free text, or the path of a file that holds
it. Each round goes on a page (*The page*). Plain words such as "just words" give the chat format.

`/rethink --review [--reviewer <cli>[:<model>]] [<doc path> | <text>]` is the review mode. Its
rules are in [`review.md`](review.md). A grill never runs a review by itself. A review runs only when
the user asks for it with `--review`.

The slug of a grill is a short kebab name of the request. For a path, it is the file name without
its extension.

## The interview

**Facts you look up. Decisions you put to the user.**

The first product of a grill is that the user understands the problem better. The brief comes
second. A grill may end in "do not build", or in a different way than the one the user asked for.

**Every decision is the user's.** Each decision comes from the answer block that the user pastes
back, or from what the user says. Never answer for the user. Never judge whether the user is
present: no paste means you wait.

### The direction part

Every round opens with the direction part, with no exception. It challenges the direction before
any how question. The input of round 1 is the request. The input of a later round is the read-back:
each new answer of the last round that left the recommendation, each Other text, and each thing the
user said in chat. Look up the facts first. Useful facts: an open `foundation` decision, recent
churn in the area, a platform convention, a mechanism that already serves the intent.

The direction part is a ladder of questions, in this order:

1. **Q1, the intentions.** The first question of every round. It asks only for the
   direction. It shows one table with one row per intention, and the columns intention, goal and
   non-goal (*The Q1 table*). Each item names its source: said by the user, or inferred by you. A
   small request has one row. Each item shows its change since the last round (*Show the
   change*). The user confirms or
   corrects the whole table with one answer: `A · Yes`, or `B · No` (*The reading*). An item that
   belongs to no intention is mostly a
   condition: it goes to `Conditions:`. Q1 never asks the user to settle a case against an item. A
   case with a looked-up fact is its own challenge question. A case with no fact is not the user's
   work: it goes in the checked fold at the end of the page (page.md).

   From round 2, Q1 is settled when the last round answered every direction question and no Q1
   item is new, changed or deleted. A settled Q1 is not asked again: its Yes is preselected, and it
   starts folded, because it has nothing new to review (page.md › *A settled Q1*, *Collapse*).
2. **The re-asked decided questions.** Only when a rule below asks one again (the re-ask on a
   changed intent, a contrary fact, *A decided rule stays a way*). Each one shows the old answer.
3. **My proposals** (*My proposals*). At most 3 questions.
4. **The challenge questions.** Only when there is material (*Challenge first*). A challenge
   question hangs on the item that its case opposes: an intention, an assumption, a goal or a
   non-goal. At most one challenge question per item. A question on an intention comes first. Each
   other challenge question of the same row carries a condition on it. The body shows the fact and
   the weak point. The options are the other direction and each completion or improvement of the
   item.

   A challenge that the user answered is decided. It is not asked again in a later round. It comes
   back only by the re-ask on a changed intent, or when a new looked-up fact goes against the
   answer.

A small input may need only Q1.

The direction part also keeps these rules:
- **A prerequisite comes first.** A question whose answer changes the recommendation of another
  question sits before that question, whatever the ladder says (*A prerequisite question*).
- **The re-ask on a changed intent.** Ask again only a decided question whose parent question or
  whose Q1 item changed, with the old answer shown. Every other decided question stays decided. A
  decided `foundation` is listed only, with its cost. It reopens only on the user's explicit word.
- When a looked-up fact goes against the reason of a decided rule, the direction part lists one
  line: the rule and the fact. The round then gives an option to reopen that rule. With no contrary
  fact, say nothing. A contrary fact against a decided `foundation` is listed the same way, with no
  option.
- **A joined doc.** When the user says yes to a doc that joins the grill, read
  its content and infer the abstract intentions behind it. An intention that matches a Q1 row
  merges into that row with no change mark, so a settled Q1 stays settled and folded. Only a new
  intention adds a Q1 row, marked `new` and `I inferred`. The content of the doc never becomes a
  Q1 item. The yes to the join is a decided answer: Q1 never asks it again.

**Every answer guides the next round.** Before a round looks up facts, writes its questions and
writes its recommendations, read every answer of the user, the early answers too (*Conditions*).
Where a recommendation uses an answer, its reasoning names it, for example "you answered A in R1
Q7 (<its subject>)". An early answer never changes the recommendation of its parent question.

#### The reading

There is no separate "did I read you right" question. Write the full reading in every round, as a
table with one numbered row each:
- In round 1, one row per sentence of the request, as "you said X → I read it as Y". Then one row
  for the problem as you read it (its boundary, how often it bites, what it costs, and what
  happens with no change), and one row for "the proposal": a how that the request names.
- In a later round, one row per answer that left the recommendation, per Other text and per chat
  remark. A plain `yes` gets no row. The assumption that a row brings is checked like every other
  (*Challenge first*).

The reading shows no unsaid assumption and no intent sentence. Q1 holds the intentions. Q1 = A
leaves the reading folded at the end of the page: the user may read it and you may cite it, but
nothing asks the user to confirm each row. Q1 = B opens the reading under Q1 at once, with one
correction field per row. This is the page only: no agent call and no extra round. The corrections
go into the one answer line `1 no: …`, each with its row number. Align on meaning, not on wording.
The row-by-row review is the fallback when the alignment fails. Reduce the confirmations, not the
coverage.

#### My proposals

Each round has a fixed part in the direction zone, after Q1 and the re-asked decided questions. It
holds at most 3 questions that come from you, not from the user's words: what the user did not
think of. Look from three angles:
- **Delete.** What can go, from the request or from what exists today.
- **The expert.** What an expert of the field, or a senior leader, does with the same problem.
- **The failure.** How the plan fails, and what prevents that.

A proposal with no looked-up fact is allowed, and it carries the `guess` mark. Each proposal is a
normal question with options and reasons (*Challenge first*), and the reasons of a `guess` may be
guesses too. A proposal never decides for the user: it is a question, never a change. A round with
no proposal says in the since line (in round 1, the header line) that the three angles gave
nothing.

#### Show the change

From round 2, the direction part shows what changed since the last round. The user must never
read the same content again to find the change. Compare each item and each direction question
with the last round:
- A Q1 item is `new`, `changed`, `deleted` or unchanged. A changed item shows its old words struck
  through before its new words. A deleted item stays struck through for one round, with its reason
  in a few words. An unchanged item has no mark and shows dimmed.
- A direction question is `new`, `changed` or `asked again`. In a changed question, each changed
  drawing panel, option panel or line carries the `changed` mark, and its changed words show as del/ins. A question
  that the last round asked and this round drops is listed in the since line, with its reason.
- The since line, under the header line, counts the changes and names where they are. With no
  change in the direction part, it says so in one line.

Round 1 has no change marks and no since line.

**The how waits only when the direction is contested.** Each option of a challenge question is one
of three kinds: the user's proposal, a completion or improvement that keeps the proposal, or
another direction ("do nothing" and "delete something" included). A round is contested when the
recommendation of one of its challenge questions or proposals is another direction. A recommended completion
or improvement does not make a round contested. A contested round writes no how question, and the
page marks it (page.md). The how of the chosen direction comes in the next round, so a paste of a
contested round never ends the grill, even with every recommendation taken. Only the user's plain
words end it then. When no challenge question or proposal recommends another direction, the how follows in
the same round, in the order question, delete,
simplify, how, automate. Ask as many questions in one round as you can, to save the user a turn.
Every how question carries a condition on the question it rests on. At the top that is the
challenge question of its item, else Q1.

#### The Q1 table

| kind | what it holds | the test |
|---|---|---|
| intention | why the user makes the request: the pain to remove, or the thing to get | ask "why" once more, and the answer is still this line. It names no act on a doc or the grill (add, join, keep, drop, "decide whether X is still needed"): such an act is a decision, and its answer goes to the earlier-decisions fold. It still tells this request from others: another intention would mean other goals ("make the system better" is too high) |
| assumption | what must be true for the goal to serve the intention | when it is false, the goals of this row are wasted |
| goal | an outcome the user can see when the work is done, in one level | a line that names a mechanism, a file or a UI part is a how, not a goal |
| non-goal | an outcome that someone would expect, and that this request leaves out | it leaves out an outcome. A way that was rejected does not go here |

The table on the page has the intention, goal and non-goal columns. An assumption is no column:
it shows as the hang line of its challenge question, or in the checked fold. A cell holds at most 2
items. A narrower outcome is not a Q1 goal: it belongs to the how question that decides it.

The proposal is never a Q1 item. It is recorded in the reading, and the challenge questions and the how
questions ask about it. A rejected way is the answer of a how question: it goes to `Decided:` in the
brief, never to `Non-goals:`. The restatement lines `Goal:` and `Non-goals:` follow the two
definitions above.

#### Challenge first

Look for the case against an item before you look for support. For each intention and each goal,
write one case `Against: <the strongest case against it>`. The Q1 table never shows it:
- An intention: what happens with no change, and whether something that exists already serves it.
- A goal: whether another outcome serves the intention better, and whether the goal can be deleted.

Each assumption and each non-goal carries one looked-up fact, tagged `for`, `against` or `nothing
found`. For an assumption, the fact is for it or against it. For a non-goal, the fact says what is
lost when it is left out.

Each case ends with its result: `→ question`, or `→ no question: <what was looked up>`.
A case gets a challenge question only when a looked-up fact backs it. A proposal may go without
one (*My proposals*). Material is a looked-up fact
against an item (an `against` fact on an assumption or a non-goal is material too), or another way
that serves the intention better.

The tags and the results are research terms. The page shows only this: each item that got no
question gets one line in the checked fold, which says why the item holds. Write it from the
user's side, never as `Against:`. Example: "With no change, each doc like this still needs your
review." A `nothing found` fact says so: "No fact against it was found. Looked at: …". An item whose
case became a question is not in the fold: its question holds it.

The other ways start from the intention, not from the user's proposal. A way may be bigger than the
proposal. "Do nothing" and "delete something" are always checked, each with its cost: the
`Against:` line of an intention carries "do nothing", and the `Against:` line of a goal carries
"delete it". Each way is an answerable option of a challenge question, never only a row of the reading.
An option that drops a Q1 goal names that goal in its name, for example "drop goal 2.1: <words>".

**The recommendation follows the facts.** When a question has more than one option, each option
gets three reasons, all from looked-up facts:
- For. The recommendation shows its reasoning: at most 3 steps, each a looked-up fact or what
  follows from it. The last step says why it beats the next best option. Every other option gets
  the best case for picking it.
- Against. Every option gets the strongest looked-up case against it, the recommendation too, in
  how questions too. An option with no case found says what was looked up and that nothing was
  found.
- Reply to the case against. The best answer to that case: a looked-up fact, or a decided thing
  named by its kind, id and words. When none is found, the page says so and names what was looked
  up. Never invent a reply.

The case against the recommendation has a reply, unless no option's case has one. Then its last
reasoning step says why its case costs the least. An option that is not recommended needs no
special mark: its option panel shows its three lines, and the last step of the reasoning names what it
loses to. When a looked-up fact goes against the proposal, the recommendation is
the other way. The proposal is then a plain option, marked as the user's own words. With no fact
against it, the proposal may be the recommendation. Never oppose without a looked-up fact. One
agent writes the challenge and all the reasons: add no subagent for them.

#### Numbers

- Every table in every question has a first column with the row number, from 1.
- In the Q1 table, each item also has the id `<row>.<n>`: the goals, then the non-goals of the row,
  from 1. The intention is the row itself.
- A table whose rows are the options of the question has no number column. It uses the option
  letters.
- A reference gives the kind, the id and the words of its item: `goal 1.2: <words>`,
  `R1 Q10 (<its subject>)`, `<document> rule 17 (<the rule>)`. Never write a bare number such as
  "rule 7" or "2.2", also not in a title, a hang line, a changes note or the restatement.
- The numbers start again in each round. A reference holds only in the answer of its round.
- When you read the answer back, replace each reference ("Q1 3.3", "Q1 no: row 1") with the words of
  that row or item.

### Two zones

Each round still asks as many questions as it can, but the page splits them into two zones:
- The direction zone, on top, holds the questions the others rest on: Q1, the re-asked decided
  questions, my proposals, the challenge questions and each open `foundation` question, in this
  order. Every direction question starts open, except a settled Q1, which starts folded. The user
  answers them this round.
- The how zone, below it, holds every other how question, with no cap. Its heading says that the
  user may answer them over several rounds, and that an unanswered one stays out of the brief. A
  contested round has no how zone.

**No defaults.** Every how question starts open, with its full reasons. A recommendation is
your advice, never a default: the page never calls it a default, never folds a how question
on load, and has no button that answers several questions at once. A question that the user
did not touch, with no click, has no answer.

A zone name says what the zone does, not whether answering is a duty. Each zone shows how many of
its questions are still open.

When you read the answer block, first work out each condition of the round again. A question whose
condition does not hold is not answerable, and a missing line for it is not a miss. A line for it
is an early answer (*Conditions*). Ask again only a
missing line of an answerable question in the direction zone. A missing line in the how zone is
not a miss: never ask it again in this round. The question stays undecided and shows again in the
next round that is not contested, after the direction part. Never pick a recommendation for the
user, except the preselected Yes of a settled Q1. The grill ends only when every direction
question has one answer, and the user pastes a clean answer block (*Read the paste back*) or says
plainly that the grill is done. In a contested round, only plain words end it. A how question
with no answer at the end is not decided.

The Copy button of the page answers every click: "copied" when the clipboard took the text, else
"selected, press ⌘C" (`grill.js` does this).

### More than one pick

Each question may take more than one pick, because the user may doubt between ways. A question
needs one pick. More than one pick is not an answer yet. It says that the user wants the picked ways
compared:
- The next round puts that question at the top of the direction zone, as a comparison. It shows the
  "After" drawings of the picked ways side by side, and a tradeoff table: cost, risk, whether it is
  reversible, and what it blocks. Each cell holds one looked-up fact.
- The comparison gives a recommendation. Its options are the picked ways, plus a combined way when
  the facts allow one. The user picks one.
- Each question that rests on a multi-picked question stays pending until the comparison is
  decided.

### Conditions

A question that rests on another answer carries a condition (page.md). The condition has one of
three states:
- **met**: the parent has one pick that the condition names. The question is answerable.
- **pending**: the parent has no answer yet, an Other text, more than one pick, or a pending
  condition itself. The question stays usable. Its answer holds once the parent's answer meets the
  condition.
- **unmet**: the parent's pick misses the condition, or the parent's own condition is not met. Its
  options are dimmed, but the user can click them. Its label reads `counts only if Q<n> = <X>`.

An answer to an unmet question is an early answer. It needs no toggle, and the answer line has no
extra mark, because the read-back works out each condition again. An early answer is not a vote
for its condition. It carries over: a later round does not ask the question again. The answer sits
in the earlier-decisions fold with its condition, and it applies when the condition is met. When
the condition is still not met at the end, it stays as one `if` line in the brief: "if Q<x> becomes
<p>, Q<y> = <q>".

### A prerequisite question

A condition says whether a question counts. A prerequisite says what the recommendation of a
question is. When the answer to question X changes the recommendation of question Y, X is a
prerequisite of Y:
- **X comes before Y**, with the lower number. This rule wins over the ladder order and the zone
  order. Only Q1 stays first. A prerequisite of a direction question sits in the direction zone.
- **X names Y.** The line of X says that its answer changes the recommendation of Y. Each option
  of X that changes it carries `data-turn` (page.md).
- **Y names X.** The recommendation of Y holds for the recommended answer of X. The first step of
  its reasoning says so: "with Q<x> = <p> (<its subject>)". The option of Y that another answer
  of X makes the recommendation says so in its reason for.
- **The read-back.** When the answer to X is its recommendation, the answer of Y holds. Else work
  out the recommendation of Y again from the answer to X. A pick of Y that is the new
  recommendation holds. Every other answer of Y is not decided: the next round asks Y again, with
  the new recommendation and the old answer shown. The grill does not end before that.

Before each publish, read each question for an answer that changes the recommendation of another
question. Move it before that question.

### A decided rule stays a way

Never drop a way because a decided rule, or a direction the user rejected in an earlier round,
blocks it. Such a way is an option like every other way:
- It carries one changes note. The note names the document, its rule number and the rule in a few
  words, or the round, its question and its subject. It also names each question that is asked
  again (*The page*). The note states a consequence. It never argues.
- Changing a decided rule is never a case against the way. Its `Against` line may cite the rule
  only with a looked-up fact that shows the rule's own reason still holds today. Else it uses
  another case, or the "no case found" form.
- To recommend a way with a changes note, its reasoning holds one looked-up fact against the
  rule's reason. With no such fact, the way is never the recommendation.
- When the user picks it, the next round asks the rule again in the direction part, with each
  question that rests on it and the old answer shown. Each earlier decision that the change voids
  is asked again in that round, with "drop it" as the recommendation.
- A way that conflicts with a decided `foundation` is listed with its cost and its changes note, and
  the sentence "write `reopen the foundation` in Other". It has no option panel.
- Only the user's answer reopens a decided rule. You never reopen one.

### The tags

A question may carry one of two tags.

**`foundation`** marks a data model, navigation model, design unit or primary-action
choice that other choices build on. While an area has an open `foundation` question, ask no
question about its look. A decided `foundation` is listed with its cost, and it reopens only when
the user writes "reopen the foundation".

**`try first`** marks a hands-on choice: clicks, keys, motion, timing, or density on real data. A
picture cannot decide it. It keeps at most 2 candidates. By default the brief lists it under
`Left open`, with its candidates, as a choice to try in a trial build. Another skill may send it elsewhere.

### The restatement

Each round ends with the restatement, written as if the user takes every recommendation. In this
order, after the request text:

```
Goal: <the outcome the user wants>
Non-goals: <what the user does not want, each with its source>
Conditions: <each condition that must hold>
```

On the page, each value that comes from an unanswered question carries the mark "(recommended,
open)" (page.md). Another skill may add more lines after these (*What another skill may set*). A trial build's decided changes go in
the restatement, one line each, and each dropped change is named as dropped.

### Never

Beside the rules above (a how question always carries its condition, every round opens with the
direction part, a way is never removed for being decided):
- Never ask a how question before the direction part, or in a contested round.
- Never oppose a proposal without a looked-up fact, except in my proposals with the `guess` mark.
  Never recommend "as written" without a
  looked-up reason.
- Never write "no cost" or "nothing to delete" without a looked-up fact.
- Never take a recommendation for the user's answer, except the preselected Yes of a settled Q1.
  Never guess a grill to its end.
- Never add scope. Another way is a question, not a change.
- Never start the work. A grill ends with the brief (*The end*). The one exception: a review of a
  document ends with the changes the user chose written into the file (review.md › *The end*).
- Never run a review unless the user asks for it with `--review`.

## The page — the default medium

The page spec is [`page.md`](page.md). The behaviour is [`grill.js`](grill.js), which each page
inlines.

- **The title** starts with `R<n> ·`, `Final ·` or `Stopped ·`.
- **The answer block** is a header, then one line per answered question:

  ```
  rethink <slug> round <n>
  1 yes
  2 c
  3 no: <Other text>
  4 a,c
  ```

  `yes` takes the recommendation. A letter takes another choice. Letters with commas are more than
  one pick (*More than one pick*), with no `yes` even when the recommendation is one of them.
  `no: <text>` is the user's Other text, and it wins over a pick. An unanswered question with an
  empty Other gets no line. Q1 = B with corrections of the reading writes one line
  `1 no: <Other text> · row <n>: <correction> · row <m>: <correction>`. With no correction and no
  Other text, it writes `1 b`.
- **Read the paste back.** First work out each condition of the round from the paste, the way
  `grill.js` does (*Conditions*): a question whose condition does not hold (its parent's pick
  misses it, or its parent does not hold) is not answerable, and it is not open. A line for it is a
  early answer. A line of a pending question holds once its parent's answer meets the condition.
  Then:
  - A line with more than one pick is not decided. The next round compares the picks
    (*More than one pick*), and the grill does not end.
  - A missing line of an answerable question in the direction zone is an open question: ask it
    again.
  - A missing line in the how zone is not a miss: never ask it again in this round. It stays
    open for the next round that is not contested.
  - A contested round has no how zone. Its paste decides the direction, and the next round asks
    the how of the chosen direction. A bare `yes` or a `yes` for every question does not end it.
    Only plain words that the grill is done end it. The brief then says under `Left open` that
    the how of the chosen direction was not asked.
  - The grill ends (the all-rec round) when no answerable direction question is open, no question
    has more than one pick, and the user ends it. In a round that is not contested, a clean paste
    ends it. In any round, plain words that the grill is done end it. Each how question with no
    line is then not decided, and the brief names it under `Left open`.
  - A clean paste has only `yes` lines and plain letter lines: no `no:` text, no chat remark with
    it, and no picked option that is another direction or that changes the recommendation of a
    later question (`data-turn`, page.md). A letter that is not
    the recommendation needs no read-back round, because a letter cannot be misread. Look up the
    facts once more. A new fact against a pick makes it a challenge question of a next round.
    Else the final page lists each such pick (page.md).
  - A paste that is not clean goes on. A `no:` text or a chat remark gets a next round, and the reading of that round has a row for
    it.
    A picked other direction gets the next round with its how. A picked option that changes the
    recommendation of a later question gets the next round with that question asked again
    (*A prerequisite question*).
  - A wrong slug or round in the header → ask for a fresh copy. `stop`, or plain words to stop →
    the user stepped away. No paste → wait.
- **The medium**, in this order:
  1. An Artifact page, when the host has an Artifact tool. Each round republishes the same URL.
  2. With no Artifact tool, a local `.html` file. Overwrite the same file each round, and open it
     in the browser (`open <path>` on macOS, `xdg-open <path>` on Linux).
  3. With neither, write the round as Markdown in chat: the since line, the same questions, the
     restatement, and the answer block as a fenced template. No visuals. A change mark is a tag
     such as `[new]`. Old words are `~~struck~~`.
- **Language.** The page uses the language that the user writes in this session. Another skill may fix
  it. Option values and the answer block stay English, because they are read back.
- **The final page.** When the grill ends, republish the same page with the `Final ·` or
  `Stopped ·` title: the outcome and the brief, no questions (page.md). Another skill may add the
  next-step block (page.md).

## The end

The grill ends with two things: the final page and one brief. The brief goes in chat, unless
another skill sets another place. It has these lines:

```
Request: <the request as decided, in one or two sentences>
Goal: <the outcome the user wants>
Non-goals: <what the user does not want>
Conditions: <each condition that must hold>
Decided:
- <one line per question: the question, then the answer>
- <one line per early answer whose condition is not met: if Q<x> becomes <p>, Q<y> = <q>>
Left open:
- <each how question with no answer>
```

`Left open` says `none` when every question has an answer. A grill that ends in "do not build" says
so in `Request`. A review adds its `Review:` section (review.md › *The end*). The skill writes no
other file and starts no work, except the changes of a document review.

## What another skill may set

Another skill can load this skill and set these four parameters. Each one has a default.

1. **The header word** of the answer block. The default is `rethink`.
2. **The page language.** The default is the language that the user writes in this session.
3. **Extra restatement lines**, after `Conditions:`, each with its format. The default is none.
4. **Where the result goes.** The default is the final page and the brief in chat.
