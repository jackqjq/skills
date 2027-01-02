# rethink

**Think better about what to do, before thinking about how to do it.**

`rethink` is a structured thinking and decision-making skill that helps users better understand their problems, challenge assumptions, clarify intent, explore alternatives, and decide what is worth doing.

Rather than taking a request as an instruction to execute, it treats the request as a hypothesis to investigate.

The first product of a grill is a better understanding of the problem. The brief comes second.

A successful grill may result in a refined request, a simpler solution, a fundamentally different direction, or a decision to build nothing at all.

## Philosophy

### 1. Problem First

Understand the problem before designing the solution.

Establish its boundaries, how often it occurs, what it costs, and what happens if nothing changes. A proposed solution does not necessarily imply that a meaningful problem exists.

### 2. Intent over Request

What the user asks for is not necessarily what the user wants to achieve.

Start from the underlying intent rather than the proposed implementation. Make that intent explicit, and allow the user to confirm or correct it.

### 3. Question Assumptions

Every request contains assumptions, including ones the user has not articulated.

Identify those assumptions and investigate the evidence for or against them. Do not treat an assumption as a fact simply because it sounds reasonable or has been accepted before.

### 4. Facts Before Opinions

**Facts you look up. Decisions you put to the user.**

The agent is responsible for investigating available evidence, existing implementations, established decisions, technical constraints, and relevant conventions.

The user's attention should be spent on meaningful decisions, not questions the agent can answer independently.

Recommendations must be supported by facts and explain their trade-offs.

### 5. Explore Alternatives from Intent

Do not restrict the solution space to variations of the original proposal.

Start from the intent and explore fundamentally different ways to achieve it. Doing nothing and deleting something are always legitimate alternatives, each with its own cost.

An alternative may be smaller or larger than the original proposal, but it remains a question until the user approves it.

### 6. Less Before More

Before adding something, ask whether something can be removed.

Before improving a mechanism, ask whether the mechanism needs to exist.

Before automating a process, ask whether the process is necessary.

Complexity must justify its existence.

### 7. Continuous Intent Alignment

Intent is not something to establish once and assume forever.

Every round begins with the direction part: the agent reads the request or the new answers back, aligns on each intention with its assumptions, goals and non-goals, and challenges the direction before it asks any how question. New answers, evidence, and insights may change what the user actually wants.

When intent changes, revisit decisions that depend on the previous intent.

### 8. Challenge Without Taking Over

The agent should challenge the user's assumptions, proposals, and previous decisions when warranted.

A challenge needs material: a looked-up fact against an intention, an assumption, a goal or a non-goal, or another way that serves the intention better. The recommendation follows the facts. When a fact goes against the user's proposal, the agent recommends the alternative. Without such a fact, the agent does not oppose.

However, challenging a decision is not the same as overturning it.

The agent investigates, reasons, recommends, and explains. The user decides.

Previously rejected directions remain legitimate alternatives. Previously established decisions may be questioned, but only the user can reopen them.

## Mental Model

The thinking process moves from understanding the problem to deciding whether and how to solve it.

```
Request
   │
   ▼
Read the Request Back ◄────────────┐
   │                               │
   ▼                               │
Align on Goals and Non-goals       │
   │                               │
   ▼                               │
Challenge the Direction            │
   │                               │
   ├── contested ── Restate ───────┤
   ▼                               │
Delete                             │
   │                               │
   ▼                               │
Simplify                           │
   │                               │
   ▼                               │
Design                             │
   │                               │
   ▼                               │
Automate                           │
   │                               │
   ▼                               │
Restate & Review ── Next Round ────┘
   │
   │ User concludes the grill
   ▼
Decision
   ├── Refine the request
   ├── Adopt a different approach
   └── Do not build
```

This is a reasoning hierarchy, not a rigid sequence of conversational turns. Multiple steps may be explored within the same round, provided downstream questions remain conditional on their upstream decisions. The one exception: when a challenge recommends leaving the user's proposal, the direction is contested, and the round asks no how question. The how of the chosen direction comes in the next round.

|Stage|Fundamental question|
|---|---|
|Read back|Did the agent restate the request and the problem right?|
|Align|Which intentions are we after, and which assumptions, goals and non-goals sit behind each one?|
|Challenge|Which looked-up fact goes against an intention, an assumption, a goal or a non-goal, and which other way serves the intention better?|
|Delete|What can we remove or avoid building?|
|Simplify|What is the simplest sufficient solution?|
|Design|How should the remaining solution work?|
|Automate|Which necessary steps can be handled automatically?|
|Restate|What would the request look like given these recommendations?|

### Upstream Decisions Govern Downstream Decisions

Every implementation decision must trace back to the intent and the decisions on which it depends.

If an upstream decision changes, dependent decisions must be reconsidered. Questions whose conditions no longer hold become irrelevant.

A question whose answer changes the recommendation of another question is asked before that question.

Foundational decisions, such as data models, navigation models, design units, and primary actions, deserve special attention because of their downstream consequences.

Do not polish details while the foundation remains unresolved.

## Purpose

The purpose of `rethink` is to improve the quality of human judgment before committing resources to execution.

It produces four outcomes, in order of importance.

|Outcome|Description|
|---|---|
|**Understanding**|The user gains a deeper understanding of their own problem.|
|**Alignment**|The user and agent develop a shared understanding of the underlying intent.|
|**Judgment**|The user makes an informed decision about what is worth doing, what is unnecessary, and what trade-offs are acceptable.|
|**Specification**|The resulting decision is translated into a clear, actionable, and verifiable request, when work is warranted.|

The specification is a byproduct of better thinking, not the primary objective.

### Success Criteria

A grill is successful when:

- The underlying problem and intent are understood.
    
- Important assumptions have been identified and examined.
    
- Meaningful alternatives have been considered.
    
- Unnecessary scope and complexity have been challenged.
    
- Trade-offs are explicit.
    
- Direction decisions have been resolved by the user.
    
- The outcome reflects the user's decisions rather than the agent's unconfirmed recommendations.
    
- Any remaining uncertainty or unresolved how questions are documented.
    
- If work is needed, the resulting request is actionable and verifiable.
    

A decision not to build can be as valuable as a well-defined implementation plan.

## What It Is Not

|It is not|How rethink differs|
|---|---|
|**Requirement Clarification**|It does not merely clarify an existing request. It questions whether the request is the right one in the first place.|
|**Brainstorming**|It explores possibilities but also challenges, eliminates, and converges. More ideas are not necessarily better.|
|**Devil's Advocate**|It does not challenge ideas for the sake of opposition. Challenges must serve the intent and be grounded in evidence.|
|**Design Review**|It begins before design, examining whether the problem and proposed solution justify designing anything at all.|
|**Specification Generator**|Producing a detailed specification is secondary to improving understanding and judgment.|
|**Feature Planning**|It does not assume that the outcome must be a new feature or additional work.|
|**Approval Process**|It does not seek confirmation for a predetermined solution. The direction itself remains open to reconsideration.|
|**Autonomous Decision-Making**|It does not silently make decisions on the user's behalf or treat recommendations as accepted answers.|
|**Implementation Agent**|It determines and refines what should be done. It does not schedule or execute the work.|
|**HTML Form Generator**|Interactive pages are a medium for reasoning and answering questions, not the purpose of the skill.|

## How It Works

### The Direction Part — Every Round

The agent investigates relevant facts before asking questions. Then every round climbs the same ladder:

1. **The intentions.** One table with one row per intention. Its columns are the intention, its goals and its non-goals, and each item is marked as said by the user or inferred by the agent. A goal is an outcome the user can see, never a how. Every row and every item has a number, so the user can point at it. The table holds only the direction: the user answers Yes or No, and never has to settle a case against an item here. The one exception is a review comment on an item: the table then shows it below, with both sides, and says how to take the reviewer's side (*Review Mode*).

    The agent still writes its full reading in every round: one row per sentence of the request in round 1, and one row per new answer later, "you said X → I read it as Y". With Yes, the reading stays folded at the end of the page. With No, it opens under the intentions at once, with one correction field per row. No extra round is needed.
    
2. **The re-asked decisions.** A decided question comes back only when its parent question or its intention changed, with the old answer shown.
    
3. **My proposals.** At most three questions that come from the agent, not from the user's words: what to delete, what an expert of the field would do, and how the plan fails. A proposal with no looked-up fact carries a `guess` mark.
    
4. **The challenges.** The agent looks for the strongest case against each intention and each goal before it looks for support. Each assumption and each non-goal carries one looked-up fact. A case becomes a challenge only with material: a looked-up fact, or another way that serves the intention better. The challenge is its own question, and it names the item it opposes, at most one per item. Each case that fails, and each assumption with no question, goes in a folded summary at the end of the page, written as why the item holds. The other ways, doing nothing and deleting something included, are answers the user can pick, each with its own strongest case against it.
    

The recommendation follows the facts. When a fact goes against the user's proposal, the agent recommends the alternative, and the proposal stays as a choice in the user's own words.

From the second round, the direction part shows what changed since the last round. A line under the header counts the new, changed and deleted items and says where they are. Each changed item and question carries a mark, a changed text shows its old words struck through, and unchanged items are dimmed. The user never rereads the same content to find the change.

If the intent has changed, dependent decisions are revisited. Previously established rules and foundational decisions remain subject to their explicit reopening requirements.

### The How — Only Once the Direction Holds

When no challenge recommends leaving the user's proposal, the same round goes on to conditional questions about deletion, simplification, implementation, and automation.

When a challenge does recommend leaving it, the direction is contested. That round asks no how question. The how of the chosen direction comes in the next round.

Unresolved how questions carry forward when they remain relevant.

### Direction and How Questions

Each round separates questions into two zones. A zone name says what the zone does, not whether answering is a duty.

**Direction questions**

- The intentions, with their assumptions, goals and non-goals.
    
- The reading of the request or the new answers.
    
- Challenges of the direction.
    
- Open foundational decisions.
    

The other questions rest on these. They must be resolved before the grill can conclude.

**How questions**

- Implementation details.
    
- Behavioral choices.
    
- Other conditional decisions.
    

These shape the brief. The user may answer them over several rounds. Unanswered questions are not treated as accepted recommendations, and each zone shows how many are still open.

This allows a round to explore many related decisions without forcing the user to resolve everything at once.

### Restatement

Each round ends with a proposed restatement, written as though all recommendations were accepted.

This gives the user a concrete view of where the current recommendations would lead. Each value from an unanswered question is marked "(recommended, open)".

The proposed restatement is not a final decision. It becomes authoritative only after the user's actual answers have been incorporated.

## Interaction

By default, each round is presented as an interactive HTML page.

The page makes it possible to review recommendations, compare alternatives, answer multiple related questions, and understand which questions depend on earlier decisions.

The interaction is designed to reduce unnecessary conversational turns without sacrificing explicit decision-making or intent alignment.

### More Than One Pick

Each question needs one answer, but the user may pick more than one way when in doubt. The page then shows a red warning under the question, for example "Picked 2, this question needs 1. The next round compares A, C." The answer line holds the letters only, such as `3 a,c`.

A multi-pick is not a decision. The next round puts that question at the top as a comparison: the picked ways drawn side by side, and a tradeoff table of cost, risk, reversibility, and what each way blocks, with a looked-up fact in each cell. The agent recommends one way, sometimes a combined way, and the user picks one. Questions that rest on a multi-picked question stay pending until then.

### The Plan Block

The page opens with the plan block (after a review, the review summary comes above it). It is one sentence that holds the core idea and the outcome, and one drawing of the whole proposal: a wireframe, a flow or a timeline. Each part of the drawing links to the question that decides it, and shows whether it is decided or open.

### No Defaults

Every how question starts open, with its full reasons. A recommendation is advice, not a default. The page never folds a how question on load, and no button answers several questions at once. A question nobody answered stays unanswered.

### Early Answers

A question that rests on another answer shows its condition. While the parent is unanswered, the condition is pending, and the question stays usable. When the parent's answer rules the question out, its choices are dimmed, but the user can still click them. The Other field always stays usable.

Such an answer is an early answer. It is not a vote for its condition. It carries over: a later round does not ask the question again, and the answer applies once the condition is met. If the condition is still not met at the end, the brief records it as "if Q<x> becomes <p>, Q<y> = <q>".

### Review Mode

```
/rethink --review [--reviewer <cli>[:<model>]] [<doc path> | <text>]
```

A second opinion from a fresh reviewer: an agent CLI that runs in its own session, with no chat context and read-only tools, and judges on its own. By default it is the same vendor as the host: `claude -p` in Claude Code, `codex exec` in Codex. `--reviewer <cli>[:<model>]` picks another CLI or model, for example `--reviewer codex` for a reviewer of another vendor. `--model` is an alias. The skill detects the installed CLIs from a small table, so a new CLI needs one new row. A same-vendor reviewer shares more of the host's bias. A reviewer of another vendor shares less. When the chosen CLI is missing, the skill stops and lists the CLIs it found.

A fresh agent then writes a defense: for each comment, and for each pick that is not the recommendation, it confirms it, partly confirms it with its own fix, or rebuts it with reasons.

The reviewer judges the large things first: each intention and goal, then the recommendation of each question, then the other options. For a round, it also says which option it would pick for each question.

There is no separate result page and no separate review section. The discussion sits in the question that it touches: what the reviewer recommends (one line when the page recommends the same, else with what the defense thinks or what changed the recommendation), then each comment with its defense and a conclusion. The conclusion is settled, middle way, or "not settled, you decide". The agent applies the change that follows the defense, and the user decides with the normal answer to the question. A comment becomes its own question only when it opens a choice that no question holds. A small fact or wording fix gets one line in the details of its question. With an open grill, the discussion goes into its next round. With none, a new grill starts.

A review summary sits at the top of the page: one sentence with the result, then at most four changes, old words to new words, each with a link to its question.

With no target, the mode reviews the newest round of the open grill. A review of a document ends with the chosen changes written into the file. A review of text ends with the changed text. When the reviewer has no comment on a document or a text, the review ends with one line in chat, and nothing changes. A grill never runs a review by itself.

### Plain Text

A plain-text interaction is also supported.

## Usage

```
/rethink <text | path>
/rethink --review [--reviewer <cli>[:<model>]] [<doc path> | <text>]
```

Pass the request as free text, or as the path of a file that holds it. Add `--review` for a cross-model review (*Review Mode*).

Use `rethink` when:

- A request describes a solution but the underlying problem is unclear.
    
- A proposed feature introduces significant complexity.
    
- A product or engineering decision has multiple plausible directions.
    
- An existing mechanism may no longer be necessary.
    
- A foundational decision will affect many downstream decisions.
    
- An implementation plan needs to be challenged before execution.
    

Small requests may require only the goals and the reading. Complex requests may require several rounds.

The depth of the grill should be proportional to the uncertainty and consequences of the decision.

## Output

When the user concludes the grill, the agent consolidates the actual decisions into a final page and one brief:

```
Request: <the request as decided>
Goal: <desired outcome>
Non-goals: <what the user does not want>
Conditions: <conditions that must hold>
Decided:
- <one line per question: the question, then the answer>
- <one line per early answer whose condition is not met: if Q<x> becomes <p>, Q<y> = <q>>
Left open:
- <each how question with no answer>
```

The brief captures the decided request, the intended outcome, what is explicitly out, the necessary constraints, every decision, and every how question that stays open.

When the conclusion is not to build, the brief says so.

A paste with only plain picks ends the grill, even when a pick is not the recommendation. A letter cannot be misread, so a read-back round would only repeat it. The final page lists each pick that left the recommendation, with the case against it that the user already saw. Only an Other text, a chat remark or a pick of another direction makes another round.

`rethink` writes no other file and starts no work. What happens next is the user's choice. The one exception is a review of a document: it ends with the changes the user chose written into the file.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills):

```
npx skills@latest add jackqjq/skills -g -s rethink
```

As a Claude Code plugin:

```
claude plugin marketplace add jackqjq/skills
claude plugin install rethink@jackqjq-skills
```

In a Claude Code session (2.1.275 or later), one step does both:

```
/plugin install rethink --marketplace jackqjq/skills
```

The plugin runs the skill as `/rethink:rethink`. The skills CLI installs it as `/rethink`.

## Core Principles

- Investigate facts independently.
    
- Make intent explicit.
    
- Challenge the request, not the person.
    
- Treat assumptions as hypotheses.
    
- Consider inaction alongside action.
    
- Delete before adding.
    
- Simplify before optimizing.
    
- Design before automating.
    
- Challenge the direction before asking how.
    
- Oppose only with a looked-up fact.
    
- Read the intent back in every round.
    
- Preserve the user's ownership of decisions.
    
- Never confuse a recommendation with a decision.
    
- Never measure success by the amount of work created.
    

---

**Challenge the request. Uncover the intent. Find the right thing to do — even if it means doing nothing.**