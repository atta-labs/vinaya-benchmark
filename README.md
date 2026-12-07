# vinaya-benchmark

Fixed software problems, each built from scratch by a coding-agent workflow, so that the way the workflow delivers can be measured and compared.

## Why this exists

A workflow such as [Vinaya](https://github.com/atta-labs/vinaya) plans work, writes code, reviews it and decides when it is done. To know whether a change to the workflow made it better, the same job has to be done again and the two runs compared. This repository holds those jobs.

It is used for three things:

- **Vinaya against itself.** Each Vinaya release builds the same problem again. A gain or a loss shows as a number.
- **Vinaya against other workflows.** The same problem, the same agent and the same model, built with another workflow.
- **Proving the measurements.** Every run writes a Log. The numbers Vinaya reports about a run are tested here on real, comparable runs.

## How a run works

1. A workflow is given one problem: its product definition (`SPEC.md`) and its starter code. Nothing else — no task list.
2. The workflow plans the work itself, then builds it, with its own reviews and checks.
3. The run is recorded in the Vinaya Log as it happens.
4. The numbers are read from that Log.

The problem never changes between runs. Only the workflow, its version, the agent or the model does — one of them at a time, so a difference has one cause.

## What is measured

Read from the Log of each run:

- **Time**: from start to finished, and how much of it was agents working, checks running, or waiting.
- **Cost**: tokens used, per run, per task and per role (planner, developer, reviewer).
- **Planning**: how many tasks were planned, and how many were added, split or redone later.
- **Building and review**: rounds needed per task, what the checks and reviewers found, what came back more than once.
- **How it ended**: finished, paused, handed to a person, or stopped.

A number that a run did not record is reported as unknown, never as zero.

## Problems

Each problem is one folder under `problems/` and is its own project, with its own stack and tools.

| Problem | What gets built | Size |
| --- | --- | --- |
| [csvq](problems/csvq) | A command-line tool that runs one query against one CSV file. | Small: about four dependent pieces of work. |

## What a problem contains

```
problems/<name>/
├── SPEC.md      the product definition: what to build, not how to split it
├── README.md    how to install, test and run it
└── …            starter code: the stack pinned, an entry point, a first test
```

A good problem is small enough to run often, cannot be done as one task, and has rules that are easy to get half right.

## Adding a problem

Add a folder under `problems/` with a `SPEC.md` and starter code whose test, typecheck and lint pass, and add a row to the table above. A problem is never edited once runs exist for it; a changed problem is a new problem.

## Status

One problem, starter only. No runs recorded yet.
