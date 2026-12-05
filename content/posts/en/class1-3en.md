# T3 Circuit Basics: Current, Voltage and Three Key Components

> After T1 and T2 on low-voltage apparatus, we step back to explain circuits themselves.
> Current, voltage, potential and power, plus the three passive components — these are the foundation for everything that follows.

## 1. Circuits and circuit models

A **circuit** is the path current flows through, consisting of three parts:

| Part | Function | Examples |
| :--- | :--- | :--- |
| **Power source** | Supplies electrical energy | Battery, generator, DC supply |
| **Load** | Consumes electrical energy | Lamp, motor, resistor |
| **Intermediate links** | Connect, control and protect | Wires, switches, fuses |

> Memory tip: Source "gives", load "uses", intermediate links "connect". A switch is an intermediate link, not a load.

### Circuit functions

1. **Energy transmission and conversion**;
2. **Signal transmission and processing**.

### Circuit model

Real components are replaced with **ideal elements** for analysis. A wire becomes an ideal conductor (zero resistance); a lamp becomes an ideal resistor.

## 2. Current, voltage and potential

### Current

`I = Q / t`. Direction is that of **positive charge** movement. Unit: ampere (A).

### Voltage and potential

- Voltage: `U_AB = V_A − V_B = W_AB / Q`
- Potential: voltage relative to a reference point
- **Key conclusion**: Potential changes with the reference point; voltage does not.

> Memory tip: Potential is "relative height", voltage is "height difference".

### Power and energy

- `P = UI = I²R = U²/R`
- `P > 0` means absorbing power (load), `P < 0` means delivering power (source)
- `W = Pt`, `1 kW·h = 3.6×10⁶ J`

Example: A 220V/60W lamp on 110V: `P' = (110/220)² × 60 = 15W`.

## 3. Three passive components

### Resistor

- `R = ρL / S`
- Linear resistor obeys Ohm's law `U = RI`
- Example: stretching a wire to 2× length gives 4× resistance

### Inductor

- `u_L = L·(di/dt)`, stores magnetic energy `(1/2)Li²`
- DC steady state: acts as **short circuit**
- "Passes DC, blocks AC"; **current cannot change abruptly**

### Capacitor

- `i_C = C·(du/dt)`, stores electric energy `(1/2)Cu²`
- DC steady state: acts as **open circuit**
- "Passes AC, blocks DC"; **voltage cannot change abruptly**

| Comparison | Inductor L | Capacitor C |
| :--- | :--- | :--- |
| Energy | Magnetic field | Electric field |
| DC steady state | Short circuit | Open circuit |
| AC | Blocks high frequency | Passes high frequency |
| Cannot jump | Current i | Voltage u |

> Memory tip: **Inductor guards current, capacitor guards voltage.**

## 4. Ideal sources

| Type | Feature | Internal resistance | Forbidden state |
| :--- | :--- | :--- | :--- |
| Ideal voltage source | Constant terminal voltage | 0 | Cannot be short-circuited |
| Ideal current source | Constant output current | ∞ | Cannot be open-circuited |

## 5. Self-test

1. What three parts make up a circuit? Which part is a switch?

<details>
<summary>Answer</summary>
1. Power source, load and intermediate links. A switch belongs to intermediate links.
</details>

2. In a DC steady-state circuit, what do inductors and capacitors act as?

<details>
<summary>Answer</summary>
2. Inductor = short circuit (u_L = 0); capacitor = open circuit (i_C = 0).
</details>

3. A wire of 20Ω is stretched to twice its length. What is the new resistance?

<details>
<summary>Answer</summary>
3. Volume is constant, so cross-section halves. `R' = ρ(2L)/(S/2) = 4R = 80Ω`.
</details>

---

That's all for this issue. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
