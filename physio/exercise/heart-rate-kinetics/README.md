<!-- Written by tools/readme.ts from heart-rate-kinetics.gssk-block.json: edit the block, then run it. -->

# Heart-rate kinetics

`physio/exercise/heart-rate-kinetics` · version 0.1.0 · fitted

Heart rate approaching the steady state for the work rate (resting rate plus a gain times power) with a first-order time constant, on and off. Model time is seconds; heart rate in beats per minute.

## Who its sources studied

Healthy adults in moderate, steady cycling below the lactate threshold; not heavy or severe exercise, where a slow component adds to the response.

## References

- Hickson RC, Bomze HA, Holloszy JO (1978). Faster adjustment of O2 uptake to the energy requirement of exercise in the trained state. J Appl Physiol 44(6):877–881.
- Stirling JR, Zakynthinaki MS, Saltin B (2005). A model of heart rate kinetics in response to exercise. J Nonlinear Math Phys 12(Suppl 2):718–731.

## Ports

| Symbol | Direction | Carrier |
| --- | --- | --- |
| Power | out | — |
| Heart rate | both | — |

## Measures that can calibrate it

| Column | Observes or drives | Unit |
| --- | --- | --- |
| `power_W` | Power | W |
| `heart_rate_bpm` | Heart rate | /min |

## Parameters

7 inputs with a source: 0 cited, 0 calibrated, 7 assumed. Each assumption says why in the block file.

## Tests

- **step-response**: A step in work rate. Closed form of the model: HR = HR0 + g·P·(1 − e^(−(t − t_on)/τ)). Passes at rmse ≤ 0.05.
