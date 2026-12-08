# rethink — the review mode

`/rethink --review [--model <gpt|claude|model name>] [<doc path> | <text>]`.

A model of the other side reviews the target. A fresh agent writes a defense. Each comment and its
defense become one question of a grill round. The user decides each comment on the page.

A review runs only when the user asks for it with `--review`. A grill never runs a review by itself.

## The target

- **A doc path** reviews that file. The grill ends with the chosen changes written into the file
  (*The end*).
- **Text** reviews that text. The grill ends with the changed text in chat.
- **No target** reviews the newest round of the open grill of this session: its page content and
  its request. With no open grill in this session, stop with one line: there is nothing to review.
  A round's page lives only in the session that runs the grill, so a review of a round works only
  there.

## The reviewer

The reviewer is a model of the other side, in its own session.

| host | default reviewer |
|---|---|
| Codex | `claude -p` with its default model |
| any other host | `codex exec` with its default model |

`--model` picks the side:

| `--model` | the side |
|---|---|
| `gpt` | `codex exec`, its default model |
| `claude` | `claude -p`, its default model |
| a name that starts with `gpt`, `codex`, or `o` and a digit | `codex exec -m <name>` |
| a name that starts with `claude`, `opus`, `sonnet` or `haiku` | `claude -p --model <name>` |

Any other name → stop with one line: the name matches no side, pass `gpt`, `claude` or a model name
of one side.

**A missing CLI.** Check the chosen CLI with `command -v codex` or `command -v claude`. When it is
missing, stop with one line: what is missing, and what to do (install it, or pass `--model` for the
other side). Never fall back to the host's own model without the user's word.

**The command.** The reviewer reads and changes no file. It may read the files around the target to
check facts. `<dir>` is the folder of the target. For text or a round, it is the current folder.

```sh
codex exec -s read-only -C <dir> --skip-git-repo-check -o <scratch>/review.md - < <scratch>/prompt.md
claude -p --allowedTools Read,Grep,Glob < <scratch>/prompt.md > <scratch>/review.md
```

Write the prompt to a scratch file, never into the command line. Put the text, or the round's page
content and request, in that file too.

**The prompt.** The reviewer is critical and judges on its own. It never sees the defense or this
session's chat. The prompt says:

- Review the target. Find what is wrong, missing, unclear or needlessly complex. Check each claim
  against the files around it where you can.
- Judge on your own. Do not soften a comment. Do not praise.
- Give at most 10 comments, worst first. A comment with no change to propose is no comment.
- Read and change no file outside your read-only tools.
- For each comment, write exactly these lines:

  ```
  C<n> · <where: a section, a line or a quote>
  Problem: <what is wrong, with the fact that shows it>
  Change: <the exact change you propose>
  Goal: <yes, when the comment goes against a goal of the target, else no>
  ```

A reviewer that fails, times out or returns no comment → stop with one line that says so. Start no
second reviewer.

## The defense

When the review comes back, start one fresh agent (the host's subagent tool, with none of this
session's context) to write the defense. A host with no subagent tool → stop with one line: the
defense needs a fresh agent.

The defense agent gets the target, the review and the target's goals when the target states them.
It may read the files around the target. It changes no file.

**A round that already has answers.** The plan block and the restatement of a round assume every
recommendation (SKILL.md › *The restatement*). An answer that came after the publish can differ
from them, and that is no defect: the next round rewrites them from the answers. Tell the reviewer
and the defense to judge the round as it was published. Give the defense the answers only to say
whether a comment still changes anything.

For each comment the defense writes:

```
C<n> · <confirmed | partly | rebutted>
Why: <the reason, with the fact that shows it>
Fix: <its own change, only for partly>
```

## The round

There is no separate result page. The comments and the defense go into a grill round:

- **An open grill** in this session → its next round, by every rule of SKILL.md. The questions of
  the reviewed round that have no answer yet show again.
- **No open grill** → start a new grill and build round 1. The target is the request. Q1 shows its
  intentions with their goals and non-goals, and the reading restates the target.

**One comment is one question.** Its drawing shows the comment and its defense side by side
(page.md › *A comment question*). It has at most three choices, the recommendation first:

| choice | when it shows |
|---|---|
| `change: as the reviewer says` | always |
| `change: the defense's fix` | only when the defense says `partly` |
| `no change` | always |

The recommendation follows the defense: `confirmed` → the reviewer's change, `partly` → the
defense's fix, `rebutted` → no change. Every question keeps its Other field.

**The zone.** A comment that goes against a goal sits in the direction zone. Check the reviewer's
`Goal:` line against the goals of the Q1 table, and use your check. Every other comment sits in the how zone.
A direction comment whose recommendation leaves a goal is another direction: the round is
contested (SKILL.md › *The direction part*), and the how comments wait for the next round.

`no change` means the comment causes no change at all.

## The end

The pasted answer block is the user's consent. Ask nothing more.

- **A review of a round** changes the questions of the next round, and no file.
- **A review of a document**, when the grill ends: write each chosen change into the file. A comment
  with no answer is left open, and it changes nothing.
- **A review of text**, when the grill ends: give the changed text in chat.

The end record is the brief (SKILL.md › *The end*), with one more section after `Left open`:

```
Review: <the reviewer command and model>
- C<n> <the comment in one line> → <as the reviewer says | the defense's fix | no change | left open>
```

Every comment keeps its line, `no change` included.
