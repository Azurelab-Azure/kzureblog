# T6 Understanding Low-Voltage Circuit Breakers

> The low-voltage circuit breaker is an important component in electrical control courses, usually the first or second device in a circuit.
> Understand its structure, models and functions to make confident selections in practice.

## 1. Definition

### Basic concept

A **low-voltage circuit breaker** is a power device used in power systems to **protect power lines** and **electrical equipment**.

Also called an **automatic air switch** or **air circuit breaker**, it is a common distribution device in low-voltage distribution lines and factory electrical control equipment, combining **control** and **multiple protection** functions:

- Under normal conditions, it switches circuits infrequently and controls small-capacity motors;
- When **short circuit, overload or undervoltage** faults occur, it automatically cuts off the faulty circuit to protect lines and equipment.

> A breaker does not need component replacement after tripping — it can be reclosed after the fault is cleared. This is its advantage over fuses.

## 2. Functions and classification

| Classification method | Categories |
| :--- | :--- |
| By arc-extinguishing medium | Air circuit breakers, vacuum circuit breakers |
| By protection performance | Non-selective and selective types |
| By operation | Manual, powered and energy-storage operation |
| By number of poles | Single-pole, two-pole, three-pole and four-pole |
| By installation | Fixed, plug-in and withdrawable |
| By application | Distribution, motor protection, leakage protection and other load (e.g. lighting) breakers |

### Symbols

- Letter symbol: **QF**

![Low-voltage circuit breaker](./assets/class1-2/breaker-appearance.webp)

> Graphic symbol: ![Circuit breaker symbol](./assets/class1-2/breaker-symbol.webp)

## 3. Structure and working principle

Taking the DZ5-20 series as an example:

- **External structure**: opening button, closing button, incoming terminals, outgoing terminals, nameplate (housing).
- **Internal structure**: thermal trip, thermal trip current adjustment device, electromagnetic trip, contact system, arc chute and operating mechanism.

### Working principle

The DZ5-20 has **3 main contacts**, **1 auxiliary normally-open contact** and **1 auxiliary normally-close contact**.

The 3 main contacts are connected in series in the three-phase main circuit:

- Press the green **"ON"** button to close the circuit;
- Press the red **"OFF"** button to open the circuit.

Three protection functions are performed by different trips:

1. **Overload protection (thermal trip)**: The setting current is adjustable. On overload, the thermal element heats up, the bimetal bends, and the lever pushes the latch to open the contacts.
2. **Short-circuit protection (electromagnetic trip)**: Its instantaneous trip setting is adjustable. Factory setting is generally **10 times the rated current**. On short circuit, the electromagnetic force pulls in the armature and opens the contacts instantly.
3. **Undervoltage / no-voltage protection (undervoltage trip)**: When the trip voltage is absent or too low, the breaker cannot be closed.

> Memory tip: **Thermal trip handles overload (slow), electromagnetic trip handles short circuit (instant), undervoltage trip handles abnormal voltage.**

## 4. Technical parameters

Key parameters: **rated voltage, rated current and rated short-circuit breaking capacity**.

DZ5-20 series (from textbook table 1-5):

- **Rated voltage**: 380V AC / 220V DC
- **Main contact rated current**: 20A
- **Poles**: 3-pole / 2-pole

| Trip type | Model | Setting current |
| :--- | :--- | :--- |
| Compound | DZ5-20/330, DZ5-20/230 | Thermal setting 0.15–1.00A (multi-step) |
| Electromagnetic | DZ5-20/320, DZ5-20/220 | Instantaneous 1.50–20.00A |
| Thermal | DZ5-20/310, DZ5-20/210 | Thermal setting 1.50–20.00A |
| No trip | DZ5-20/300, DZ5-20/200 | Used as a switch only |

> The electromagnetic instantaneous setting is **8–12 times the thermal setting** (factory set to 10 times).

## 5. Selection principles

1. **Rated voltage and current** must not be less than the normal working voltage and calculated load current.
2. **Thermal trip setting** should equal the rated current of the controlled load.
3. **Electromagnetic instantaneous setting** must exceed the peak current in normal operation. For motor control: `Iz ≥ K·Ist` (K = 1.5–1.7, Ist = motor starting current).
4. **Undervoltage trip rated voltage** should equal the line rated voltage.
5. **Ultimate breaking capacity** must not be less than the maximum short-circuit current.

## 6. Self-test

1. Why is a circuit breaker described as combining control and multiple protection?

<details>
<summary>Answer</summary>
1. It switches normal circuits infrequently and controls small motors like a switch, and automatically trips on short circuit, overload or undervoltage faults.
</details>

2. What protection do thermal and electromagnetic trips provide, and how do their speeds differ?

<details>
<summary>Answer</summary>
2. Thermal trip handles overload (bimetal bends, slow inverse-time action); electromagnetic trip handles short circuit (armature pulls in, instantaneous).
</details>

3. For a motor with rated current 11.6A, what thermal setting should be used?

<details>
<summary>Answer</summary>
3. 11.6A (equal to the rated load current). Too large a setting means the bimetal won't bend enough on overload, so the motor could burn out.
</details>

4. Why must breaking capacity exceed the maximum short-circuit current?

<details>
<summary>Answer</summary>
4. Short-circuit current is enormous; if breaking capacity is insufficient, the arc cannot be extinguished reliably, damaging the breaker or causing accidents.
</details>

---

That's all for this issue. Next time we continue with low-voltage apparatus. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
