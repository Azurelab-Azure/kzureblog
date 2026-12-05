# T7 Understanding AC Contactors

> In previous issues we met protection devices like circuit breakers and fuses. From this issue we enter the world of **control devices**.
> The AC contactor is one of the most common components in factory electrical control, with the letter symbol **KM**. Starting, stopping and reversing a three-phase induction motor almost always involve it. Once you grasp the idea of "an electromagnet driving contacts", it is no longer mysterious.

## 1. Definition

### Basic Concept

An **AC contactor** is an automatic control device that uses **electromagnetic force** to open or close contacts, thereby switching AC circuits remotely.

Letter symbol: **KM**

Its core function is to **use a small control signal (coil current) to switch a large load current (main contact current)**. A typical application is starting and stopping a three-phase induction motor.

> Memory tip: a contactor is essentially a "remote-controlled big switch". When the coil is energized, contacts close; when de-energized, contacts open.

### Why "AC"?

Because its coil is usually powered by **AC** (AC 380V or 220V) and its main contacts switch **AC circuits**. The counterpart is a DC contactor (DC coil).

## 2. Functions and Classification

### Main Functions

- **Switch circuits**: main contacts connect or disconnect high-current circuits;
- **Frequent operation**: can operate thousands of times per hour, far more than a circuit breaker;
- **Remote control**: achieved by energizing or de-energizing the coil;
- **Undervoltage / no-voltage protection**: when the coil loses power, main contacts open automatically and the motor will not self-start when power returns.

> Note: a contactor **cannot** interrupt short-circuit currents (it lacks the arc-quenching capability). Short-circuit protection requires a breaker or fuse; overload protection requires a thermal relay.

### Classification

| Method | Categories |
| :--- | :--- |
| By operation | Electromagnetic, pneumatic, hydraulic |
| By contact count | 3-pole, 4-pole, 5-pole |
| By arc medium | Air, vacuum |
| By mounting | DIN-rail, screw-fixed |
| By duty | General purpose (AC-3), special duty |

Common series: **CJ10**, **CJ20**, **CJX2**, **LC1**.

> Model example CJX2-3210: CJ = AC contactor, X = compact, 2 = design number, 32 = rated current 32A, 10 = 1 normally-open auxiliary contact, 0 normally-closed.

## 3. Structure and Working Principle

### Structure

| Part | Components | Role |
| :--- | :--- | :--- |
| **Electromagnetic system** | Coil, fixed core, moving armature | Generates magnetic force to drive contacts |
| **Contact system** | 3 main contacts + auxiliary contacts | Switch the circuit |
| **Arc extinguisher** | Arc chutes, covers | Quench arcs when contacts open |
| **Other parts** | Springs, buffers, housing, terminals | Reset, damping, mounting, wiring |

### Contact Types

| Type | Symbol | State | Use |
| :--- | :--- | :--- | :--- |
| **Main contacts** | KM (3 pairs) | Normally open | Switch the three-phase main circuit |
| **NO auxiliary** | KM (NO) | Open when coil off | Self-locking, signal transfer |
| **NC auxiliary** | KM (NC) | Closed when coil off | Interlocking, stop control |

> Memory tip: **main contacts are always normally open**; auxiliary contacts come in NO and NC types. Main contacts are drawn in the power circuit; auxiliary contacts in the control circuit.

### Working Principle

**Coil energized**:

1. Current flows through the coil, generating magnetic force;
2. The armature is pulled in, **closing** the main contacts and connecting power to the motor;
3. NO auxiliary contacts close, NC auxiliary contacts open;
4. The return spring is compressed, storing energy.

**Coil de-energized**:

1. Magnetic force disappears;
2. The return spring releases the armature;
3. Main contacts **open**, cutting power to the motor;
4. Auxiliary contacts return to their original state.

> Memory tip: **energized = pull in, de-energized = release**. This is the most important rule of contactors and the basis for analyzing control circuits.

### Special Treatment of AC Cores

AC current changes magnitude and direction continuously, causing the magnetic force to fluctuate and the armature to vibrate and make noise. Solutions:

- Install a **shading ring** on the core face, creating a phase difference in part of the flux so the combined force always exceeds the spring force;
- Laminate the core with **silicon steel sheets** to reduce eddy current losses and heating.

> Pitfall: a broken shading ring causes loud buzzing when the contactor pulls in and can burn pits into the core face — replace it promptly.

## 4. Technical Parameters

| Parameter | Meaning |
| :--- | :--- |
| Rated operating voltage `U_N` | Main contact voltage, typically 380V |
| Rated current `I_N` | Maximum continuous main contact current |
| Coil voltage `U_c` | AC 380V / 220V / 36V |
| Mechanical life | Operations without load, millions |
| Electrical life | Operations under load, hundreds of thousands |
| Operating frequency | Typically 600–1200 operations/hour |
| Pull-in voltage | About 85%–105% of rated coil voltage |

> Note: coil voltage must match the control supply. Connecting a 220V coil to 380V will burn it out; connecting to 36V will not pull it in.

## 5. Selection Principles

1. **Type**: AC contactors (CJ series) for AC loads, DC contactors for DC loads.
2. **Rated voltage**: main contact voltage ≥ circuit voltage (typically 380V).
3. **Rated current**: main contact current ≥ load current. For motors, `I_N ≥ I_M / 0.8~1`, or roughly 2A per kW as a rule of thumb.
4. **Coil voltage**: must match the control supply (AC 380V, 220V or 36V).
5. **Contact count**: enough main and auxiliary contacts for the control circuit; add auxiliary blocks if needed.
6. **Operating frequency**: actual frequency must not exceed the rated value.

### Selection Example

A three-phase motor: 4kW, 380V, rated current about 8A. Control supply AC 220V.

- Main contact current: `8A × 1.2 = 9.6A` → choose **12A or 16A** class with margin
- Coil voltage: choose **AC 220V**
- Model: CJX2-1210 (12A, 1 NO auxiliary contact)

> Memory tip: **voltage from supply, current from load, coil from control circuit**. Get these three right and selection is basically correct.

## 6. Common Faults

| Symptom | Possible cause | Solution |
| :--- | :--- | :--- |
| Won't pull in | Broken coil, low supply voltage, mechanical jam | Measure coil resistance, check voltage, clean mechanism |
| Buzzing after pull-in | Broken shading ring, dirty or uneven core face | Replace ring, clean core face |
| Burnt contacts | Insufficient contact pressure, high frequency, short circuit | Adjust spring, replace contacts, check for short circuit |
| Coil overheating | Overvoltage, frequent switching, shorted turns | Verify voltage, reduce frequency, replace coil |
| Slow release | Tired spring, residual magnetism, jam | Replace spring, add non-magnetic shim, clean |

## 7. Contactor vs Relay

| Item | AC contactor | Intermediate relay |
| :--- | :--- | :--- |
| Main contacts | Yes, handle high current | No, small contact current (5–10A) |
| Arc extinguisher | Yes | No |
| Main use | Control motors and high-power loads | Signal transfer, expanding contact count |
| Contact count | Few (3 main + auxiliaries) | Many (8 or more) |

> Memory tip: **contactors handle big currents, relays handle small signals**. They are often used together to build complete control logic.

## 8. Self-test

1. What is the letter symbol for an AC contactor and what is its core function?

<details>
<summary>Answer</summary>
1. **KM**. Its core function is to use a small coil current to switch a large main circuit current, enabling remote switching, typically for motor control.
</details>

2. What happens to main and auxiliary contacts when the coil is energized or de-energized?

<details>
<summary>Answer</summary>
2. Energized: armature pulls in, main contacts close, NO auxiliaries close, NC auxiliaries open. De-energized: spring resets, all contacts return to original state.
</details>

3. Why does an AC contactor core need a shading ring?

<details>
<summary>Answer</summary>
3. AC magnetic force fluctuates periodically, causing armature vibration and noise. The shading ring creates a phase difference so the combined force always exceeds the spring force, eliminating vibration.
</details>

4. For a 10A motor with AC 380V control supply, how to select a contactor?

<details>
<summary>Answer</summary>
4. Main contact current should be ≥ 10A; choose 12A or 16A with margin. Coil voltage must match 380V, so choose an AC 380V coil, e.g. CJX2-1210.
</details>

5. Can a contactor replace a circuit breaker for short-circuit protection?

<details>
<summary>Answer</summary>
5. **No**. A contactor lacks sufficient arc-quenching and breaking capacity for short-circuit currents; its contacts may burn. Short-circuit protection must be provided by a breaker or fuse.
</details>

---

That's all for this issue. Next we continue with low-voltage control devices. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
