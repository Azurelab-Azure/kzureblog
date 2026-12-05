# T7 Electronics Formula Cheat Sheet

> This is a reference page collecting the most-used electronics formulas for quick review.
> The formulas aren't hard — the hard part is knowing **which condition applies to which formula**.

## 1. Semiconductor basics

| Formula | Meaning | Condition |
| :--- | :--- | :--- |
| `n = p = n_i` | Intrinsic: electrons = holes | `n_i` depends on temperature |
| `n_n ≈ N_D` | N-type majority concentration | Room temperature, full ionization |
| `p_p ≈ N_A` | P-type majority concentration | Room temperature |
| `n·p = n_i²` | Mass-action law | Thermal equilibrium |

## 2. Diodes

| Formula | Meaning | Condition |
| :--- | :--- | :--- |
| `I = I_S(e^(U/U_T) − 1)` | V-I characteristic | `I_S` = reverse saturation current |
| `U_T = kT/q ≈ 26mV` | Thermal voltage | Room temperature 300K |
| `ΔU/ΔT ≈ −2mV/°C` | Temperature effect | Silicon |
| `U_D ≈ 0.7V` | Constant drop (Si) | Forward conduction |
| `U_D ≈ 0.3V` | Constant drop (Ge) | Forward conduction |

## 3. Zener diodes

| Formula | Meaning |
| :--- | :--- |
| `I_R = I_Z + I_L` | Current relation (KCL) |
| `R = (U_I − V_Z)/(I_Z + I_L)` | Series resistor design |
| `r_Z = ΔU_Z/ΔI_Z` | Dynamic resistance |

> Keep `I_Zmin < I_Z < I_Zmax`.

## 4. Rectifiers

| Formula | Meaning |
| :--- | :--- |
| `U_O(AV) = 0.45U₂` | Half-wave average |
| `U_O(AV) = 0.9U₂` | Bridge average |
| `V_RM = √2 U₂` | Peak reverse voltage |
| `I_D = ½ I_O(AV)` | Bridge diode average current |
| `U_O ≈ √2 U₂` | Capacitor filter, no load |
| `U_O ≈ 1.2U₂` | Capacitor filter, loaded |

> Memory tip: half-wave × **0.45**, bridge × **0.9**, filtered × **1.2**.

## 5. Transistors

| Formula | Meaning |
| :--- | :--- |
| `I_E = I_B + I_C` | Current relation (KCL) |
| `β = I_C/I_B` | Common-emitter gain |
| `α = I_C/I_E` | Common-base gain |
| `α = β/(β+1)` | Relation between α and β |
| `I_CEO = (β+1)I_CBO` | Leakage current relation |
| `U_CE(sat) ≈ 0.3V` | Saturation drop (Si) |
| `U_BE ≈ 0.7V` | E-B forward drop (Si) |

## 6. Common-emitter DC point

| Formula | Meaning |
| :--- | :--- |
| `I_BQ ≈ V_CC/R_B` | Base quiescent current |
| `I_CQ = β I_BQ` | Collector quiescent current |
| `U_CEQ = V_CC − I_CQ R_C` | C-E quiescent voltage |

## 7. Small-signal model

| Formula | Meaning |
| :--- | :--- |
| `r_be ≈ 300Ω + (1+β)·26mV/I_EQ` | Input resistance estimate |
| `r_be ≈ β·26mV/I_CQ` | Simplified estimate |

> `I_EQ` must be in **mA** — using amperes gives a result 1000× wrong.

## 8. Common-emitter AC parameters

| Formula | Meaning |
| :--- | :--- |
| `R_i ≈ R_B ∥ r_be` | Input resistance |
| `R_o ≈ R_C` | Output resistance |
| `A_uo = −β·R_C/r_be` | No-load voltage gain |
| `A_u = −β·(R_C ∥ R_L)/r_be` | Loaded voltage gain (most used) |
| `A_i = A_u·R_i/R_L` | Current gain |
| `A_u(dB) = 20lg abs(A_u)` | Gain in decibels |

> The **minus sign means 180° phase inversion** — a hallmark of common-emitter amplifiers.

## 9. Other configurations

| Config | Voltage gain | Input R | Output R | Phase |
| :--- | :--- | :--- | :--- | :--- |
| Common-emitter | Large | Medium | Medium | Inverted |
| Common-collector | ≈1 | High | Low | Same |
| Common-base | Large | Low | High | Same |

> Common-collector = impedance transformer; common-base = good high-frequency response.

## 10. Quick lookup by scenario

| Scenario | Core formula |
| :--- | :--- |
| Diode conduction | `U_D > 0.7V` (Si) |
| Zener design | `R = (U_I−V_Z)/(I_Z+I_L)` |
| Rectifier output | Half 0.45U₂, bridge 0.9U₂ |
| Quiescent point | `I_BQ≈V_CC/R_B`, `I_CQ=βI_BQ`, `U_CEQ=V_CC−I_CQ R_C` |
| r_be | `300 + (1+β)·26/I_EQ` (mA) |
| Voltage gain | `A_u = −β·(R_C∥R_L)/r_be` |
| Working region | Active: `U_BE≈0.7V`, `U_CE>0.7V`; saturation: `U_CE<0.3V`; cutoff: `U_BE<0.5V` |

## 11. Self-test

1. Filtered rectifier with load — output ≈ how many times U₂?

<details>
<summary>Answer</summary>
1. ≈ 1.2× (U_O ≈ 1.2U₂); no-load ≈ √2 U₂.
</details>

2. What unit should I_EQ use in the r_be formula?

<details>
<summary>Answer</summary>
2. mA. The formula uses 26mV/mA to get Ω.
</details>

3. What does the minus sign in A_u mean?

<details>
<summary>Answer</summary>
3. Output and input are 180° out of phase in a common-emitter amplifier.
</details>

4. Maximum power transfer condition?

<details>
<summary>Answer</summary>
4. Load resistance equals output resistance: `R_L = R_o` (impedance matching).
</details>

---

That's all for this issue. Bookmark this sheet for exam review. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
