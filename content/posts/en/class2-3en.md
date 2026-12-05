# T7 Transistor Conduction and Cutoff

> In the last issue we learned about diodes, which use one PN junction for one-way conduction. A transistor has two PN junctions and a third terminal — giving it an extra "control" dimension.
> A transistor can amplify signals or work as an electronic switch. This issue focuses on switching: **conduction** and **cutoff**. Master these two states and amplifier circuits will come easily.

## 1. The Three Terminals

A transistor is formally called a **Bipolar Junction Transistor (BJT)**. It has three terminals:

| Terminal | Symbol | Role | Feature |
| :--- | :--- | :--- | :--- |
| Emitter | e | Emits charge carriers | Highest doping |
| Base | b | Controls carriers | Very thin, lightly doped |
| Collector | c | Collects carriers | Largest area |

Two types: **NPN** and **PNP**.

- **NPN**: P region in the middle (base), N regions on both sides
- **PNP**: N region in the middle, P regions on both sides

> Memory tip: the arrow points from base to emitter for NPN (outward), and from emitter to base for PNP (inward). The arrow always points toward the N region.

## 2. Biasing the Two Junctions

A transistor contains two PN junctions:

- **Emitter junction**: between base b and emitter e
- **Collector junction**: between base b and collector c

| Bias combination | Emitter | Collector | State |
| :--- | :--- | :--- | :--- |
| Forward + Reverse | Forward | Reverse | Active (amplification) |
| Forward + Forward | Forward | Forward | Saturation (conduction) |
| Reverse + Reverse | Reverse | Reverse | Cutoff |

> Key rule: **A forward-biased emitter junction "opens the door"; a reverse-biased collector junction makes it "amplify"; both forward means saturated conduction.**

## 3. Cutoff (Switch OFF)

### Conditions

Cutoff occurs when:

- The emitter junction is **reverse biased** or has **zero bias** (no base drive)
- Base current `I_B = 0`

For NPN: `U_BE < 0.5V` (about 0.7V needed for reliable conduction).

### Characteristics

| Item | Behavior |
| :--- | :--- |
| Base current | `I_B ≈ 0` |
| Collector current | `I_C ≈ 0` (only tiny leakage `I_CEO`) |
| c-e voltage | `U_CE ≈ V_CC` (near supply voltage) |
| Equivalent | c-e acts as an **open switch** |

> Memory tip: cutoff is a **closed door** — almost no current flows between collector and emitter, and the supply voltage drops across c-e.

For PNP, cutoff is `U_BE > -0.5V`; just reverse all polarities.

## 4. Conduction (Switch ON)

### Conditions

For reliable conduction (saturation):

1. **Emitter junction forward biased**: for NPN, base about 0.7V above emitter
2. **Sufficient base current**: `I_B ≥ I_C(sat) / β`

where `I_C(sat) ≈ (V_CC − U_CE(sat)) / R_C`.

### Conduction Characteristics

| Item | Behavior |
| :--- | :--- |
| Base current | `I_B > 0` (sufficient drive) |
| Collector current | `I_C ≈ I_C(sat)` (maximum, no longer linear with `I_B`) |
| c-e voltage | `U_CE(sat) ≈ 0.3V` (near short circuit) |
| Equivalent | c-e acts as a **closed switch** |

> Memory tip: saturation is a **wide-open door** — small voltage drop (about 0.3V for silicon), current set by the external resistor, no longer controlled by base current.

### Saturation vs Active

| State | Emitter | Collector | `I_C` vs `I_B` | `U_CE` |
| :--- | :--- | :--- | :--- | :--- |
| Active | Forward | Reverse | `I_C = β I_B` (proportional) | Large (>0.7V) |
| Saturation | Forward | Forward | `I_C < β I_B` (not proportional) | Small (≈0.3V) |

## 5. Switching Circuit Analysis

### NPN Switch Circuit

Typical setup: emitter grounded, collector to `V_CC` via `R_C`, base driven through `R_B`.

**Cutoff** (`U_i = 0`):

- `I_B = 0` → cutoff
- `I_C ≈ 0` → `U_CE ≈ V_CC` → load off

**Saturation** (`U_i` high):

- `I_B = (U_i − U_BE) / R_B`, `U_BE ≈ 0.7V`
- If `β I_B ≥ I_C(sat)` → saturated
- `U_CE ≈ 0.3V` → load on

### Design Example

Given `V_CC = 12V`, `R_C = 1kΩ`, `β = 100`, `U_i = 5V`, `U_BE = 0.7V`. Find `R_B` for saturation.

1. `I_C(sat) ≈ (12 − 0.3) / 1000 = 11.7mA`
2. `I_B(min) = 11.7 / 100 = 0.117mA`
3. With 2× margin: `I_B = 0.234mA`
4. `R_B = (5 − 0.7) / 0.234mA ≈ 18.4kΩ`

Use about **15kΩ** in practice for reliable saturation.

> Pitfall: too large `R_B` means insufficient `I_B`, leaving the transistor in the active region — `U_CE` rises, power dissipation increases, and the transistor may burn out.

## 6. Quick State Check

1. Check `U_BE`: below 0.5V → cutoff; about 0.7V → possibly conducting
2. Assume active, compute `I_C = β I_B`
3. Verify `U_CE = V_CC − I_C R_C`: if `> 0.7V` → active confirmed
4. If computed `U_CE < 0.3V` → assumption wrong, actually saturated

> Memory tip: **Assume active first, then verify U_CE. Tiny U_CE means saturation; zero I_B means cutoff.**

## 7. Self-test

1. In cutoff, what does c-e resemble and what is `U_CE`?

<details>
<summary>Answer</summary>
1. An open switch; `U_CE ≈ V_CC`, the supply voltage drops across c-e.
</details>

2. What is the conduction condition for an NPN transistor?

<details>
<summary>Answer</summary>
2. Emitter junction forward biased (base about 0.7V above emitter for silicon), and sufficient base current satisfying `β I_B ≥ I_C(sat)`.
</details>

3. Both active and saturation have a forward-biased emitter junction. How to distinguish?

<details>
<summary>Answer</summary>
3. Check collector junction and `U_CE`: active has reverse-biased collector, `U_CE > 0.7V`, `I_C = β I_B`; saturation has forward-biased collector, `U_CE ≈ 0.3V`, `I_C` no longer proportional to `I_B`.
</details>

4. If `R_B` is too large in a switching circuit, what happens?

<details>
<summary>Answer</summary>
4. Insufficient `I_B` keeps the transistor in the active region. `U_CE` rises, power dissipation and heating increase, the load gets insufficient voltage, and the transistor may burn out.
</details>

---

That's all for this issue. Next we continue with transistor amplifier circuits. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
