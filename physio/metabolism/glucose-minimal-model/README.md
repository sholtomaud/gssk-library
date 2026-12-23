<!-- Written by tools/readme.ts from glucose-minimal-model.gssk-block.json: edit the block, then run it. -->

# Glucose–insulin minimal model

`physio/metabolism/glucose-minimal-model` · version 0.1.0 · fitted

Plasma glucose returns to its basal level by its own effectiveness (p1) and by remote insulin action X, which builds up while insulin is above basal. Model time is minutes; glucose in mg/dL, insulin in µU/mL.

## Who its sources studied

Dogs (1979) and healthy adults in intravenous glucose tolerance tests (1981); not people with diabetes on treatment, and not meals or continuous glucose data without recalibration.

## References

- Bergman RN, Ider YZ, Bowden CR, Cobelli C (1979). Quantitative estimation of insulin sensitivity. Am J Physiol 236(6):E667–E677.
- Bergman RN, Phillips LS, Cobelli C (1981). Physiologic evaluation of factors controlling glucose tolerance in man. J Clin Invest 68(6):1456–1467.

## Ports

| Symbol | Direction | Carrier |
| --- | --- | --- |
| Plasma glucose | both | — |
| Plasma insulin | out | — |

## Measures that can calibrate it

| Column | Observes or drives | Unit |
| --- | --- | --- |
| `glucose_mg_dL` | Plasma or interstitial glucose | mg/dL |
| `insulin_uU_mL` | Plasma insulin | u[IU]/mL |

## Parameters

10 inputs with a source: 0 cited, 0 calibrated, 10 assumed. Each assumption says why in the block file.

## Tests

- **basal-insulin**: Glucose falls back with insulin at basal. Closed form of the model with I = Ib: X = 0, G = Gb + (G0 − Gb)·e^(−p1·t). Passes at rmse ≤ 0.01.
- **insulin-action**: Insulin action under a step in insulin. Closed form of the model: X = (p3·ΔI/p2)·(1 − e^(−p2·t)). Passes at rmse ≤ 0.000001.
