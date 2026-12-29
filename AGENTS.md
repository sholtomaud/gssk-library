# AGENTS.md

How people and AI agents add and change blocks here. GSSK Studio's
[ADR 0017](https://github.com/sholtomaud/gssk-studio/blob/main/docs/adr/0017-a-library-of-building-blocks.md)
is the design.

## Rules

1. **Structure is code.** A block is written by a script (such as `physio/build.ts`) that builds
   it with GSSK Studio's types from `.studio/`, so the block can be rebuilt and reviewed as a
   diff. Never hand-edit a block file.
2. **Numbers come from data or calibration, never typed in by an agent.** A cited value is
   `by: "data"` with `dataset`, `table`, `series`, `url` and `licence` (or `cite` for a published
   value), pulled by a deterministic extraction script into the block's `data/` folder. A fitted
   value is `by: "calibration"`. Anything else is an assumption: `by: "user"` or
   `by: "assistant"`, with `why`. Only mark a value as cited after you have checked it against
   the source in the same change.
3. **Every input has a source.** CI fails otherwise.
4. **Tests reproduce something.** Use a figure or table from a source, observed data with its
   licence, or a closed form of the block's own equations. Say which in `source`, and state the
   fitness honestly.
5. **Say what the block is not.** Give `population` for any block that models people, and never
   claim clinical validity. Say where the kernel forces a difference from the source.
6. **No personal data.** Use public, licensed data only, with a `.licence` beside each CSV.
7. **People review and merge.** A merged review is what makes a block `reviewed`. An agent
   never merges its own pull request.

## Workflow for a block

```bash
sh tools/setup.sh
node <area>/build.ts                     # write or rewrite the block files
find . -name '*.gssk-block.json' -not -path './.studio/*' | xargs node .studio/scripts/check-block.ts --stamp
node tools/readme.ts                     # rewrite the READMEs from the blocks
sh tools/check.sh                        # what CI runs
```

`--stamp` writes what the checks found, and on which kernel, into each block's `checked`.
Rebuilding a block clears its stamp, so stamp after building.

## Scheduled agent sessions

Agents propose blocks as pull requests, one block or one bootstrap step per PR, following the
order in ADR 0017. The first steps are the SNA sectors of the Australian economy, then the flows
between them from the ABS national accounts. Each PR states:

- the sources;
- which values are cited, calibrated or assumed;
- what the tests reproduce;
- what is left undone.

Work on a branch, never on `main`. Commits name the agent in a `Co-authored-by:` trailer.
