# T6 Semiconductors and Diodes

> From this issue we enter electronics. We've treated components as resistors; now meet semiconductors.
> The core of a diode is one sentence: **one-way conduction**. Master that and zeners and rectifiers follow.

## 1. Semiconductor basics

### Intrinsic semiconductor

Pure silicon or germanium has covalent bonds. Heat frees some electrons, leaving **holes**. Electrons and holes appear in pairs.

### Doped semiconductor

| Type | Dopant | Majority carrier | Minority carrier |
| :--- | :--- | :--- | :--- |
| **N-type** | Pentavalent (P, As) | Free electrons | Holes |
| **P-type** | Trivalent (B, Ga) | Holes | Free electrons |

> N = Negative (electrons); P = Positive (holes).

## 2. Diodes

A diode is one **PN junction**: P side = **anode (A)**, N side = **cathode (K)**.

| Bias | Connection | Resistance | Current |
| :--- | :--- | :--- | :--- |
| Forward | P to +, N to − | Low | Large (mA) |
| Reverse | P to −, N to + | High | Tiny (μA) |
| Breakdown | Reverse voltage > V_BR | Drops sharply | Surges |

> Forward conducts, reverse blocks — like a one-way valve.

### Models

- Ideal model: forward drop = 0V
- **Constant-drop model: silicon ≈ 0.7V, germanium ≈ 0.3V** (most used in exams)
- Piecewise model: straight line with on-resistance

Temperature: `I_S` doubles roughly every 10°C; forward drop decreases about −2mV/°C.

### Parameters

`I_F` (max rectified current), `V_R` (max reverse voltage), `I_R` (reverse leakage), `f_M` (max frequency).

## 3. Zener diodes

A zener works in the **reverse breakdown region**. Once reverse voltage reaches `V_Z`, voltage stays nearly constant over a wide current range.

Conditions: reverse breakdown with `I_Zmin < I_Z < I_Zmax`.

A **current-limiting resistor** is mandatory: `R = (U_I − V_Z) / (I_Z + I_L)`.

> A zener must NOT be used in forward conduction (only 0.7V), and never connected directly across a supply.

## 4. Rectifier circuits

### Half-wave

One diode in series with the load. Average output `U_O(AV) = 0.45 U₂`. Peak reverse voltage `V_RM = √2 U₂`.

### Bridge full-wave

Four diodes in a bridge. Both halves conduct; output direction is constant. `U_O(AV) = 0.9 U₂`, ripple frequency `2f`, `I_D = ½ I_O(AV)`.

| Type | Average voltage | Ripple | Diodes | Use |
| :--- | :--- | :--- | :--- | :--- |
| Half-wave | `0.45U₂` | `f` | 1 | Low-current |
| **Bridge** | `0.9U₂` | `2f` | 4 | Most common |
| Full-wave (center tap) | `0.9U₂` | `2f` | 2 | Needs special transformer |

Capacitor filter: no-load `U_O ≈ √2 U₂`; loaded `U_O ≈ 1.2 U₂`.

## 5. Transistors (BJT)

NPN or PNP, with emitter (e), base (b) and collector (c).

Amplification condition: **emitter junction forward-biased, collector junction reverse-biased**.

- `I_E = I_B + I_C`
- `I_C = β I_B`
- `I_C = α I_E` where `α = β/(β+1) ≈ 1`

| State | E-B junction | C-B junction | Feature | Use |
| :--- | :--- | :--- | :--- | :--- |
| Cutoff | Reverse/0 | Reverse | `I_B = 0` | Switch off |
| Active | Forward | Reverse | `I_C = β I_B` | Amplification |
| Saturation | Forward | Forward | `U_CE(sat) ≈ 0.3V` | Switch on |

## 6. Amplifier basics

An amplifier is an **energy converter**: a small input controls a larger output drawn from the DC supply.

Common-emitter circuit rules: emitter junction forward-biased, collector junction reverse-biased, coupling capacitors **block DC and pass AC**, and a proper quiescent point Q keeps operation in the active region.

- DC path: capacitors open; inductors short
- AC path: large capacitors short; DC supply to ground

Quiescent point: `I_BQ ≈ V_CC/R_B`, `I_CQ = β I_BQ`, `U_CEQ = V_CC − I_CQ R_C`.

Distortion: saturation (Q too high, lower half clipped for NPN CE), cutoff (Q too low, upper half clipped).

## 7. Self-test

1. Majority carriers in N-type and P-type?

<details>
<summary>Answer</summary>
1. N-type: free electrons; P-type: holes.
</details>

2. Silicon and germanium forward voltage drops?

<details>
<summary>Answer</summary>
2. Silicon ≈ 0.7V, germanium ≈ 0.3V.
</details>

3. Why must a zener have a series resistor?

<details>
<summary>Answer</summary>
3. To limit current below `I_Zmax`; otherwise the zener overheats and fails.
</details>

4. Bridge output average voltage vs half-wave?

<details>
<summary>Answer</summary>
4. Twice (0.9U₂ vs 0.45U₂) because both half-cycles deliver current to the load.
</details>

5. Necessary condition for transistor amplification?

<details>
<summary>Answer</summary>
5. Emitter junction forward-biased and collector junction reverse-biased — both required.
</details>

---

That's all for this issue. Next: electronics formula cheat sheet. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
