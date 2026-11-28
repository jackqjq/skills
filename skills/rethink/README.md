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

Every round begins by revisiting the shared understanding of intent. New answers, evidence, and insights may change what the user actually wants.

When intent changes, revisit decisions that depend on the previous intent.

### 8. Challenge Without Taking Over

The agent should challenge the user's assumptions, proposals, and previous decisions when warranted.

However, challenging a decision is not the same as overturning it.

The agent investigates, reasons, recommends, and explains. The user decides.

Previously rejected directions remain legitimate alternatives. Previously established decisions may be questioned, but only the user can reopen them.

## Mental Model

The thinking process moves from understanding the problem to deciding whether and how to solve it.

```
Request
   │
   ▼
Understand the Problem
   │
   ▼
Align on Intent ◄──────────────────┐
   │                               │
   ▼                               │
Question Assumptions                │
   │                               │
   ▼                               │
Explore Alternatives                │
   │                               │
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

This is a reasoning hierarchy, not a rigid sequence of conversational turns. Multiple steps may be explored within the same round, provided downstream questions remain conditional on their upstream decisions.

|Stage|Fundamental question|
|---|---|
|Understand|What is the actual problem, and what is its impact?|
|Align|What outcome are we trying to achieve?|
|Question|Are the assumptions and requirements valid?|
|Explore|What other ways could achieve the same intent?|
|Delete|What can we remove or avoid building?|
|Simplify|What is the simplest sufficient solution?|
|Design|How should the remaining solution work?|
|Automate|Which necessary steps can be handled automatically?|
|Restate|What would the request look like given these recommendations?|
|Recheck|Does our current understanding of intent still hold?|

### Upstream Decisions Govern Downstream Decisions

Every implementation decision must trace back to the intent and the decisions on which it depends.

If an upstream decision changes, dependent decisions must be reconsidered. Questions whose conditions no longer hold become irrelevant.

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
    
- Required decisions have been resolved by the user.
    
- The outcome reflects the user's decisions rather than the agent's unconfirmed recommendations.
    
- Any remaining uncertainty or unresolved optional questions are documented.
    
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

### Round 1 — Understand the Problem

The agent investigates relevant facts before asking questions.

The first round establishes:

- The problem and its boundaries, frequency, impact, and cost of inaction.
    
- The underlying intent, expressed in one sentence.
    
- Explicit and implicit assumptions, with evidence for or against them.
    
- Alternative approaches, including doing nothing and deleting existing functionality.
    
- Conditional questions about deletion, simplification, implementation, and automation.
    

The agent can recommend a direction, but must explain why.

### Subsequent Rounds — Recheck and Refine

Every subsequent round begins with an intent recheck.

The agent interprets new answers, identifies the assumptions behind those interpretations, examines relevant facts, and restates its current understanding of the intent.

If the intent has changed, dependent decisions are revisited. Previously established rules and foundational decisions remain subject to their explicit reopening requirements.

Unresolved optional questions carry forward when they remain relevant.

### Required and Optional Questions

Each round separates questions into two zones.

**Required questions**

- Intent confirmation or recheck.
    
- Open foundational decisions.
    

These must be resolved before the grill can conclude.

**Optional questions**

- Implementation details.
    
- Behavioral choices.
    
- Other conditional decisions.
    

The user may leave these unanswered. Unanswered questions are not treated as accepted recommendations.

This allows a round to explore many related decisions without forcing the user to resolve everything at once.

### Restatement

Each round ends with a proposed restatement, written as though all recommendations were accepted.

This gives the user a concrete view of where the current recommendations would lead.

The proposed restatement is not a final decision. It becomes authoritative only after the user's actual answers have been incorporated.

## Interaction

By default, each round is presented as an interactive HTML page.

The page makes it possible to review recommendations, compare alternatives, answer multiple related questions, and understand which questions depend on earlier decisions.

A plain-text interaction is also supported.

The interaction is designed to reduce unnecessary conversational turns without sacrificing explicit decision-making or intent alignment.

## Usage

```
/rethink <text | path>
```

Pass the request as free text, or as the path of a file that holds it.

Use `rethink` when:

- A request describes a solution but the underlying problem is unclear.
    
- A proposed feature introduces significant complexity.
    
- A product or engineering decision has multiple plausible directions.
    
- An existing mechanism may no longer be necessary.
    
- A foundational decision will affect many downstream decisions.
    
- An implementation plan needs to be challenged before execution.
    

Small requests may require only intent confirmation. Complex requests may require several rounds.

The depth of the grill should be proportional to the uncertainty and consequences of the decision.

## Output

When the user concludes the grill, the agent consolidates the actual decisions into a final page and one brief:

```
Request: <the request as decided>
Goal: <desired outcome>
Conditions: <conditions that must hold>
Decided:
- <one line per question: the question, then the answer>
Left open:
- <each optional question with no answer>
```

The brief captures the decided request, the intended outcome, the necessary constraints, every decision, and every optional question that stays open.

When the conclusion is not to build, the brief says so.

`rethink` writes no other file and starts no work. What happens next is the user's choice.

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
    
- Recheck intent throughout the discussion.
    
- Preserve the user's ownership of decisions.
    
- Never confuse a recommendation with a decision.
    
- Never measure success by the amount of work created.
    

---

**Challenge the request. Uncover the intent. Find the right thing to do — even if it means doing nothing.**