# rethink — the review mode

`/rethink --review [--reviewer <cli>[:<model>]] [<doc path> | <text>]`.

A fresh reviewer reviews the target. A fresh agent writes a defense. Each comment, its defense and
the conclusion go into the question of a grill round that the comment touches. The user decides on
the page.

## The target

- **A doc path** reviews that file. The grill ends with the chosen changes written into the file
  (*The end*).
- **Text** reviews that text. The grill ends with the changed text in chat.
- **No target** reviews the newest round of the open grill of this session: its page content and
  its request. With no open grill in this session, stop with one line: there is nothing to review.
  A round's page lives only in the session that runs the grill, so a review of a round works only
  there.

## The reviewer

The reviewer is a fresh process of an agent CLI. It has none of this session's chat. It reads and
changes no file. It judges on its own.

**Pick the reviewer.** Take the first rule that gives a CLI:

1. `--reviewer <cli>[:<model>]`, for example `--reviewer codex` or `--reviewer claude:opus`.
   `--model <name>` is an alias. A bare name picks the CLI by its prefix (*The known CLIs*).
2. The CLI of the host. Claude Code uses `claude`. Codex uses `codex`.
3. The first CLI that the detection finds (*The detection*). This applies when the host is unknown
   or its own CLI is missing.

The default is the same vendor as the host. To get a reviewer of another vendor, pass `--reviewer`
with that CLI. A reviewer of the same vendor shares more of the host's bias. A fresh session with
no chat context removes only part of it.

**The known CLIs.** One row for each CLI. A new CLI needs one new row.

| cli | read-only command | model flag | model names |
|---|---|---|---|
| `claude` | `claude -p --allowedTools Read,Grep,Glob < <scratch>/prompt.md > <scratch>/review.md` | `--model <name>` | start with `claude`, `opus`, `sonnet` or `haiku` |
| `codex` | `codex exec -s read-only -C <dir> --skip-git-repo-check -o <scratch>/review.md - < <scratch>/prompt.md` | `-m <name>` | start with `gpt`, `codex`, or `o` and a digit |

Put the model flag after the command name. With no model, the CLI uses its own default. The model
name goes to the CLI as given. The skill does not list models. `<dir>` is the folder of the target.
For text or a round, it is the current folder.

**The detection.** Run `command -v <cli>` for each row. A CLI that is on the PATH is available. With
no usable CLI (a name that matches no known CLI, a chosen CLI that is missing, or none installed),
stop with one line: say why, and list the available CLIs. When the list is not empty, say that
`--reviewer <cli>` picks one of them.

Never use the host's own model as the reviewer without the user's word.

**The command.** Write the prompt to a scratch file, never into the command line. Put the text, or
the round's page content and request, in that file too.

**The prompt.** The reviewer is critical and judges on its own. It never sees the defense or this
session's chat. The prompt says:

- Judge the large things first, in this order:
  1. Each intention and each goal: does it hold, and what is the strongest case against it?
  2. The recommendation of each question: do the facts carry it?
  3. The other options: which one is missing, and which one is stated too weak or too strong?

  A document or a text has no questions. Judge its intentions and goals, then what it proposes, then
  the ways that it leaves out.
- Check each claim that these rest on against the files around it where you can. Report a small error of
  fact or wording only when it can change an answer.
- Judge on your own. Do not soften a comment. Do not praise. You may write that an item holds.
- Give at most 10 comments, in the order above, the worst first. A `Holds` line or a `Pick` line is no
  comment.
- Read and change no file outside your read-only tools.
- For each comment, write exactly these lines:

  ```
  C<n> · <where: a section, a line or a quote>
  Problem: <what is wrong, with the fact that shows it>
  Change: <the exact change you propose>
  Goal: <yes, when the comment goes against a goal of the target, else no>
  ```

- For an intention or a goal that holds, you may write one line:
  `Holds: <the item> · <why, in one sentence>`
- For a round, write one line for each question except Q1:
  `Pick Q<n>: <the letter of the option you recommend, or "other: <the way>"> · <why, in one sentence>`
- With no comment at all, write this line too: `No comments · <why, in one sentence>`

**A review with no comment** is a good result, not a failure. A round goes on: its blocks and its
summary say so. A document or a text ends here: start no defense, no grill and no page, and change
nothing. Say in chat, in one line, that the reviewer has no comment, with its reason.

A reviewer that fails, times out or returns none of these lines → stop with one line that says so. For
a round, a missing `Pick` line is no failure: that question shows no pick. Start no second reviewer.

## The defense

When the review comes back, start one fresh agent (the host's subagent tool, with none of this
session's context) to write the defense. A host with no subagent tool → stop with one line: the
defense needs a fresh agent. A round with no comment, where each pick is the recommendation that
the reviewer read, needs no defense.

The defense agent gets the target, the review and the target's goals when the target states them.
It may read the files around the target. It changes no file.

**A round that already has answers.** The plan block and the restatement of a round assume every
recommendation (SKILL.md › *The restatement*). An answer that came after the publish can differ
from them, and that is no defect: the next round rewrites them from the answers. Tell the reviewer
and the defense to judge the round as it was published. Give the defense the answers only to say
whether a comment still changes anything.

For each comment, and for each pick that is not the recommendation that the reviewer read, the defense
writes:

```
<C<n> | Pick Q<n>> · <confirmed | partly | rebutted>
Why: <the reason, with the fact that shows it>
Fix: <its own change, only for partly>
```

## The round

There is no separate result page, and no page has a separate review section. The review goes into a
grill round:

- **An open grill** in this session → its next round, by every rule of SKILL.md. The questions of
  the reviewed round that have no answer yet show again.
- **No open grill** → start a new grill and build round 1. The target is the request. Q1 shows its
  intentions with their goals and non-goals, and the reading restates the target.

**Apply the defense.** You, the main session, change the questions by the defense: `confirmed` → the
reviewer's change, `partly` → the defense's fix, `rebutted` → no change. The same holds for a pick that
the defense wrote on: `confirmed` makes it the recommendation. Then work out the round again: the
recommendations, whether it is contested, the prerequisites and the conditions. The changes are in the
questions only. A file waits for the pasted answer (*The end*).

**The pick.** When the round is ready to publish, compare the way that the reviewer picked with two
recommendations of its question: the old one, which the reviewer read, and the new one, which this page
shows. Compare the ways, not the letters. This is the only rule for the form of the pick:
- **The pick is both** → one short line, with no second side and no conclusion.
- **Else** → two sides and a conclusion. The first side is the pick with its reason. The second side is
  the defense's view of the pick. With no such view, it is what changed the recommendation: the
  defense's answer to a comment, the user's answer to another question, or a new fact.
- The conclusion gives the recommendation of this page. When it changed, it names the old one, the new
  one and the cause. Its mark comes from the defense (*The conclusion*). A change that came from the
  user's answer or from a new fact has no mark.

**The place of a comment.** A comment goes into the question that it touches:
- Comments that say the same thing become one row. One question may hold several comments. A comment
  that touches several questions goes into the first one whose answer it can change.
- A comment on an intention or a goal always shows in the Q1 block. When this round has a challenge
  question of that item, or a new question that the comment opened, that question holds the row and Q1
  holds a pointer to it. Else Q1 holds the row.
- A missing option goes into the question that it belongs to.
- A comment that opens a new choice which no question holds becomes a question of its own. Its title
  names the subject, never `C<n>`. It sits in the direction zone when it goes against a goal: check
  the reviewer's `Goal:` line against the goals of the Q1 table, and use your check. Else it sits in
  the how zone, and in a contested round it waits for the next round. When its recommendation leaves a
  goal, the round is contested (SKILL.md › *The direction part*).
- A comment on a later question than Q1 that has its answer already asks that question again only when
  it could change the answer. The old answer shows. Else it gets only the line of a small comment, in
  the `Details` fold of Q1. A comment on an intention or a goal is never only such a line: it gets its
  row in Q1.
- **A document or a text with no open grill** has no questions yet. Make them from what the user must
  decide, not one per comment. The options of such a question are the change that follows the
  defense (the recommendation), the reviewer's change when it is another one, and no change.

**The conclusion.** You write it, in one sentence, with one mark from the defense:

| defense | mark |
|---|---|
| `confirmed` | settled |
| `partly` | middle way |
| `rebutted` | not settled, you decide |

Both sides stay visible. The reviewer gets no second run and never sees the defense. To take the
reviewer's side, the user picks the option that holds it, or writes it in the Other field (always so in
Q1). The block says which one (page.md › *The discussion block*).

**The discussion block** (page.md › *The discussion block*) shows all this in the question. Each question
that the reviewer picked an option for has the block, also one with no comment. Q1 has it in each
reviewed round. Every other question has it only when a comment touches it.
- The pick comes first, in the form of *The pick*, with the letter that the option has on this page.
- A document or a text has no picks. The row of a comment shows the reviewer's `Change:`, and that is its
  recommendation. The block has rows only.
- A `Holds` line gets no row.
- A Q1 with a comment row in its block is not settled (SKILL.md › *The direction part*): the user has
  something new to read there.

**A small comment** is about a fact or a wording, and it changes no answer. Apply the defense, and ask
no question. It gets one line in the `Details` fold of its question: what it said, and its result. A
rejected one gets its line too. A small comment on text outside every question of the page goes into a
`Details` fold of Q1. A comment that touches an intention, a goal or the recommendation, or that could
make the user pick another option, is never small.

**The review summary** (page.md › *The review summary*) is on top of the page.

## The end

The pasted answer block is the user's consent. Ask nothing more.

- **A review of a round** changes the questions of the next round, and no file.
- **A review of a document**, when the grill ends: for each question whose answer takes a change, write
  that change into the file. This holds for the small changes in the `Details` fold of that question too,
  unless the user rejects one. A question with no answer changes nothing.
- **A review of text**, when the grill ends: give the changed text in chat, by the same rule.

The final page keeps the review summary, with the final result. Neither the final page nor the brief
(SKILL.md › *The end*) lists the comments.
