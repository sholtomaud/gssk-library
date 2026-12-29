<!-- Written by tools/readme.ts from w-prime-balance.gssk-block.json: edit the block, then run it. -->

# W′ balance

`physio/exercise/w-prime-balance` · version 0.1.0 · fitted

W′ (the work capacity above critical power) drawn down above critical power and recovered below it, after Skiba’s W′ balance in its differential form. Model time is seconds; power in watts, W′ in joules. For a handgrip critical-force test, read force for power and impulse for work.

## Who its sources studied

Healthy, recreationally active or trained adults in laboratory cycling tests; not patients, children or older adults. Not a clinical model.

## References

- Skiba PF, Chidnok W, Vanhatalo A, Jones AM (2012). Modeling the expenditure and reconstitution of work capacity above critical power. Med Sci Sports Exerc 44(8):1526–1532.
- Skiba PF, Fulford J, Clarke DC, Vanhatalo A, Jones AM (2015). Intramuscular determinants of the ability to recover work capacity above critical power. Eur J Appl Physiol 115(4):703–713.
- Monod H, Scherrer J (1965). The work capacity of a synergic muscular group. Ergonomics 8(3):329–338.

## Ports

| Symbol | Direction | Carrier |
| --- | --- | --- |
| Power | out | — |
| W′ expended | both | — |

## Measures that can calibrate it

| Column | Observes or drives | Unit |
| --- | --- | --- |
| `power_W` | Power (or force for a handgrip test) | W |
| `w_prime_expended_J` | W′ expended | J |

## Parameters

10 inputs with a source: 0 cited, 0 calibrated, 10 assumed. Each assumption says why in the block file.

## Tests

- **skiba-closed-form**: Above CP, then recovery below it. Closed form of the model: W′exp = (P − CP)·t above CP, then W′exp(60)·e^(−(CP − P)(t − 60)/W′0) below it (Skiba et al. 2015). Passes at rmse ≤ 30.
