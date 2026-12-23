# gssk-library

Cited, tested building blocks for [GSSK Studio](https://github.com/sholtomaud/gssk-studio) models,
as designed in its
[ADR 0017](https://github.com/sholtomaud/gssk-studio/blob/main/docs/adr/0017-a-library-of-building-blocks.md).
A block is a packed group saved to a `.gssk-block.json` file. You place it in a model with
**Block** in the studio's palette, and it arrives as a packed group whose ports you can wire to.

## Layout

One folder per block, named by its id:

```
physio/exercise/w-prime-balance/
├── w-prime-balance.gssk-block.json   the block: symbols, flows, ports, sources, tests
├── README.md                         written from the block by tools/readme.ts
└── data/                             CSV extracts, each with a <name>.licence (when it has data)
```

| Block                                                                     | Trust  |
| ------------------------------------------------------------------------- | ------ |
| [W′ balance](physio/exercise/w-prime-balance/)                            | fitted |
| [Heart-rate kinetics](physio/exercise/heart-rate-kinetics/)               | fitted |
| [Glucose–insulin minimal model](physio/metabolism/glucose-minimal-model/) | fitted |
| [Core and shell heat balance](physio/thermal/two-compartment/)            | fitted |

## Trust levels

1. **structural**: the studio's model checks find no error;
2. **runs**: it runs to the end, twice, to the same numbers;
3. **fitted**: every test reproduces its observations within its stated fitness;
4. **reviewed**: a person signed it off in a merged review, on top of fitted.

## Checking

```bash
sh tools/setup.sh   # GSSK Studio at STUDIO_PIN into .studio/, with its pinned kernel
sh tools/check.sh   # layout, READMEs, and every block on the kernel, as CI does
```

CI fails a block that has an input with no source, a test that misses its fitness, or a declared
trust level it does not reach. To move to a newer studio or kernel, change `STUDIO_PIN` in its
own pull request.

## Adding a block

See [AGENTS.md](AGENTS.md). In short: structure is code, numbers come from data or calibration
(an assumption says so), and a person reviews and merges.
