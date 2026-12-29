<!-- Written by tools/readme.ts from two-compartment.gssk-block.json: edit the block, then run it. -->

# Core and shell heat balance

`physio/thermal/two-compartment` · version 0.1.0 · fitted

A passive two-compartment heat balance: metabolic heat into the core, conducted to the shell, and lost from the shell to the air. Model time is minutes; heat contents in kJ from 0 °C, so a temperature is a content divided by its heat capacity.

## Who its sources studied

Resting adults in still air, with the active controls (sweating, shivering, blood flow to the skin) left out; not exercise, heat stress or illness.

## References

- Stolwijk JAJ, Hardy JD (1966). Temperature regulation in man: a theoretical study. Pflügers Arch 291(2):129–162.
- Gagge AP, Stolwijk JAJ, Nishi Y (1971). An effective temperature scale based on a simple model of human physiological regulatory response. ASHRAE Trans 77(1):247–262.

## Ports

| Symbol | Direction | Carrier |
| --- | --- | --- |
| Core heat | both | — |
| Shell heat | both | — |

## Measures that can calibrate it

| Column | Observes or drives | Unit |
| --- | --- | --- |
| `core_heat_kJ` | Core temperature × 200 kJ/°C | kJ |
| `shell_heat_kJ` | Skin temperature × 50 kJ/°C | kJ |

## Parameters

9 inputs with a source: 0 cited, 0 calibrated, 9 assumed. Each assumption says why in the block file.

## Tests

- **steady-state**: Settles where heat in equals heat out. Steady state of the model: Ts = Ta + M/h, Tc = Ts + M/K. Passes at rmse ≤ 0.5.
