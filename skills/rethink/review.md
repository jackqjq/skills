# rethink — the review mode

`/rethink --review [--reviewer <cli>[:<model>]] [<doc path> | <text>]`.

A fresh reviewer reviews the target. A fresh agent writes a defense. Each comment and its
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

**The detection.** Run `command -v <cli>` for each row. A CLI that is on the PATH is available.

- A name that matches no row and has no `<cli>:` part → stop with one line. Say that the name
  matches no known CLI. List the available CLIs.
- The chosen CLI is missing → stop with one line. Say what is missing. List the available CLIs, and
  say that `--reviewer <cli>` picks one of them.
- No CLI is available → stop with one line. Say that no known reviewer is installed.

Never use the host's own model as the reviewer without the user's word.

**The command.** Write the prompt to a scratch file, never into the command line. Put the text, or
the round's page content and request, in that file too.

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
