---
name: rethink
user-invocable: true
description: >-
  Interview the user about a request, problem first, until the user understands it better and the
  intent is shared. Use it on `/rethink`, or when the user asks to grill, pressure-test, vet or
  sanity-check a request, a plan or a proposal. It ends with one brief and starts no work.
---

# rethink — grill a request until the problem is clear

`/rethink <text | path>`. The input is the request as free text, or the path of a file that holds
it. Each round goes on a page (*The page*). Plain words such as "just words" give the chat format.

The slug of a grill is a short kebab name of the request. For a path, it is the file name without
its extension.

## The interview

**Facts you look up. Decisions you put to the user.**

The first product of a grill is that the user understands the problem better. The brief comes
second. A grill may end in "do not build", or in a different way than the one the user asked for.

**Every decision is the user's.** Each decision comes from the answer block that the user pastes
back, or from what the user says. Never answer for the user. Never judge whether the user is
present: no paste means you wait.

**Round 1 opens with the problem part.** Look up the facts first. Then put these to the user:
- The problem: its boundary, how often it bites, what it costs, and what happens with no change.
- The intent: say in one sentence what you think the user wants and where the request comes from.
  The user confirms or corrects it.
- The assumptions: name the ones the user did not say. Give each a fact for or against it.
- The other ways: start from the intent, not from the user's proposal. A way may be bigger than the
  proposal. "Do nothing" and "delete something" are always among them, each with its cost.

The intent question is the least. A small input may need no more. Useful facts: an open
`foundation` decision, recent churn in the area, a platform convention, a mechanism that already
serves the intent.

The problem part opens round 1 of every grill, with no exception.

**The how follows in the same round**, in the order question, delete, simplify, how, automate. Ask
as many questions in one round as you can, to save the user a turn. Every how question carries a
condition on the question it rests on, and at the top that is the intent question.

### Two zones

Each round still asks as many questions as it can, but the page splits them into two zones:
- The required zone, on top, holds the questions the user must answer this round: the intent
  question (or the intent recheck) and each open `foundation` question.
- The optional zone, below it, holds every other how question, with no cap. Its heading says that
  the user may leave them unanswered this round.

When you read the answer block, first work out each condition of the round again. A question whose
condition does not hold is not answerable, and a missing line for it is not a miss. Ask again only a
missing line of an answerable question in the required zone. A missing line in the optional zone is
not a miss: never ask it again in this round. The question stays undecided and shows again in the
next round, after the intent recheck. Never pick a recommendation for the user. The grill ends only
when every required question has an answer, and the user pastes a bare `yes`, pastes `yes` for
every answerable question, or says plainly that the grill is done. An optional question with no
answer at the end is not decided.

### The intent recheck

Every round after round 1 opens with the intent recheck. It is one question, the first of the
round:
- It reads back each new answer of the last round that left the recommendation, each Other text,
  and each thing the user said in chat. Each gets one line: "you said X → I read it as Y →
  assumption Z (a looked-up fact for or against)".
- It then states the intent now in one sentence. The user confirms or corrects it.
- Every how question of the round carries a condition that leads back to this question. They stay
  in the same round, with no extra turn.
- When the intent changed, the round asks again each decided question that rests on the old
  intent, with the old answer shown. A decided `foundation` is listed only, with its cost. It
  reopens only on the user's explicit word.
- When a looked-up fact goes against the reason of a decided rule, the recheck lists one line: the
  rule and the fact. The round then gives an option to reopen that rule. With no contrary fact, say
  nothing. A contrary fact against a decided `foundation` is listed the same way, with no option.
- The Copy button of the page answers every click: "copied" when the clipboard took the text, else
  "selected, press ⌘C" (`grill.js` does this).

### A decided rule stays a way

Never drop a way because a decided rule, or a direction the user rejected in an earlier round,
blocks it. Such a way is a radio like every other way:
- It carries one flip line. The line names the document and its rule number, or the round and its
  question. It also names each question that must be asked again (*The page*).
- You may recommend against it. The reason is a looked-up fact, never only "it is decided". With no
  fact against the rule, a way with a flip line is never the recommendation.
- When the user picks it, the next round asks the rule again after the intent recheck, with each
  question that rests on it and the old answer shown. Each earlier decision that the change voids
  is asked again in that round, with "drop it" as the recommendation.
- A way that conflicts with a decided `foundation` is listed with its cost and its flip line, and
  the sentence "write `reopen the foundation` in Other". It has no radio.
- Only the user's answer reopens a decided rule. You never reopen one.

### The `foundation` tag

`foundation` is the one tag. It marks a data model, navigation model, design unit or primary-action
choice that other choices build on. While an area has an open `foundation` question, ask no
question about its look. A decided `foundation` is listed with its cost, and it reopens only when
the user writes "reopen the foundation".

### The restatement

Each round ends with the restatement, written as if the user takes every recommendation. In this
order, after the request text:

```
Goal: <the outcome the user wants>
Conditions: <each condition that must hold>
```

A caller may add more lines after these (*A caller may set*). A prototype's decided changes go in
the restatement, one line each, and each dropped change is named as dropped.

### Never

Beside the rules above (a how question always carries its condition, a later round opens with the
intent recheck, a way is never removed for being decided):
- Never recommend "as written" without a looked-up reason.
- Never write "no cost" or "nothing to delete" without a looked-up fact.
- Never take a recommendation for the user's answer. Never guess a grill to its end.
- Never add scope. Another way is a question, not a change.
- Never start the work. A grill ends with the brief (*The end*).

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
  ```

  `yes` takes the recommendation. A letter takes another choice. `no: <text>` is the user's Other
  text, and it wins over a pick. An unanswered or disabled question with an empty Other gets no
  line.
- **Read the paste back.** First work out each condition of the round from the paste, the way
  `grill.js` does: a question whose condition does not hold (its parent's pick misses it, or its
  parent does not hold) is not answerable, has no line, and is not open. Then:
  - A missing line of an answerable question in the required zone is an open question: ask it again.
  - A missing line in the optional zone is not a miss: never ask it again in this round. It stays
    open for the next round.
  - The grill ends (the all-rec round) when no answerable required question is open and the user
    ends it: a bare `yes` (every recommendation, the optional zone included), a `<n> yes` for every
    answerable question, or plain words that the grill is done. Each optional question with no line
    is then not decided, and the brief names it under `Left open`.
  - A wrong slug or round in the header → ask for a fresh copy. `stop`, or plain words to stop →
    the user stepped away. No paste → wait.
- **The medium**, in this order:
  1. An Artifact page, when the host has an Artifact tool. Each round republishes the same URL.
  2. With no Artifact tool, a local `.html` file. Overwrite the same file each round, and open it
     in the browser (`open <path>` on macOS, `xdg-open <path>` on Linux).
  3. With neither, write the round as Markdown in chat: the same questions, the restatement, and
     the answer block as a fenced template. No visuals.
- **Language.** The page uses the language that the user writes in this session. A caller may fix
  it. Radio values and the answer block stay English, because they are read back.
- **The final page.** When the grill ends, republish the same page with the `Final ·` or
  `Stopped ·` title: the outcome and the brief, no questions (page.md).

## The end

The grill ends with two things: the final page and one brief. The brief goes in chat, unless a
caller sets another place. It has these lines:

```
Request: <the request as decided, in one or two sentences>
Goal: <the outcome the user wants>
Conditions: <each condition that must hold>
Decided:
- <one line per question: the question, then the answer>
Left open:
- <each optional question with no answer>
```

`Left open` says `none` when every question has an answer. A grill that ends in "do not build" says
so in `Request`. The skill writes no other file and starts no work.

## A caller may set

Another skill can load this skill and set these four parameters. Each one has a default.

1. **The header word** of the answer block. The default is `rethink`.
2. **The page language.** The default is the language that the user writes in this session.
3. **Extra restatement lines**, after `Conditions:`, each with its format. The default is none.
4. **Where the result goes.** The default is the final page and the brief in chat.
