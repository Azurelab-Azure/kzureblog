# T7 Push Buttons, Jog and Self-Locking Control

> In the last issue we met the AC contactor KM — "a big switch controlled by an electromagnet".
> This issue introduces the "magic device" that commands it — the **push button**. Simple as it looks, it is the most important input element in electrical control circuits. More importantly, we'll use it to understand two fundamental control schemes: **jogging** and **self-locking**. These are the foundation of all motor control circuits that follow.

## 1. Understanding Push Buttons

### Basic Concept

A **push button** is a manually operated master switch that issues control commands and switches small-current control circuits.

Letter symbol: **SB**

It does not directly control the high-current motor circuit. Instead, it controls the contactor coil, which then controls the motor.

> Memory tip: the button is the "commander" and the contactor is the "executor". You press the button, the contactor moves, the motor turns.

### Structure

A push button consists of the following parts:

| Part | Function |
| :--- | :--- |
| Button cap | The part pressed by fingers, often red, green, black, etc. |
| Return spring | Restores the button to its original position after release |
| Moving contact (bridge contact) | Closes or opens with button action |
| Fixed contact | Stationary contact |
| Housing and terminals | Mounting and wiring |

### Classification

Buttons are classified into three types by contact state:

| Type | Symbol | Normal state | When pressed | After release | Typical use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **NO button** | SB (NO) | Open | Closed | Open | Start button |
| **NC button** | SB (NC) | Closed | Open | Closed | Stop button |
| **Compound button** | SB | One NO and one NC pair | NO closes, NC opens | Restored | Forward/reverse control |

> Color convention: **green** is usually the start button and **red** the stop or emergency-stop button. However, this is not fixed — colors can be changed according to actual needs.

### Circuit Symbols

In electrical schematics:

- Normally open contact: two separated short lines, closed when pressed
- Normally closed contact: two connected short lines, opened when pressed
- Compound button: NO and NC contacts drawn together, linked by a dashed line

## 2. Jog Control

### What is Jogging

**Jogging** means: the motor runs while the button is held and stops immediately when released.

It is the simplest control method, used for grounding, rapid tool-carriage movement and crane positioning.

> Memory tip: jogging means "runs as long as you hold, stops the moment you let go".

### Jog Circuit

**Power circuit**: supply → breaker QF → contactor main contacts KM → thermal relay FR → motor M

**Control circuit**: supply → stop button (optional) → start button SB (NO) → contactor coil KM → supply

### Operation

1. Press button SB → NO contact closes → KM coil energized
2. KM main contacts close → motor connected to power and starts
3. Release button SB → NO contact opens → KM coil de-energized
4. KM main contacts open → motor stops

### Features of Jog Circuits

| Feature | Description |
| :--- | :--- |
| Simple structure | Only one button and one contactor |
| No self-holding | Stops when released; must hold the button |
| Applications | Short, frequent, precise positioning |

## 3. Self-Locking Control

### What is Self-Locking

**Self-locking** (also called self-holding) means: after pressing the start button and releasing it, the contactor remains energized and the motor keeps running.

Method: connect one of the contactor's **normally open auxiliary contacts** in parallel with the start button.

> Memory tip: self-locking means "press once, keeps running; to stop, press the stop button".

### Self-Locking Circuit

**Power circuit**: same as the jog circuit.

**Control circuit**:

- Stop button SB1 (NC) in series in the circuit
- Start button SB2 (NO) in parallel with the KM NO auxiliary contact
- Contactor coil KM connected after them

### Operation

**Starting**:

1. Press SB2 (NO) → contact closes → KM coil energized
2. KM main contacts close → motor runs
3. At the same time, KM NO auxiliary contact closes → bypasses SB2
4. Release SB2 → although SB2 opens, current flows through the KM auxiliary contact → motor keeps running

**Stopping**:

1. Press SB1 (NC) → contact opens → KM coil de-energized
2. KM main contacts open → motor stops
3. KM auxiliary contact also opens → self-locking released
4. Release SB1 → NC contact restores, but SB2 is still open → motor does not restart

> Key insight: **self-locking uses the contactor's own NO auxiliary contact to "keep feeding" its coil.** The auxiliary contact is parallel to the start button; when the button is released, the auxiliary contact takes over.

### Protection Functions

| Protection | Method |
| :--- | :--- |
| Short circuit | Breaker QF or fuse FU |
| Overload | Thermal relay FR NC contact in series in control circuit |
| Undervoltage / no-voltage | Coil de-energized releases self-locking; no auto-restart on power return |

> Pitfall: the self-locking contact must be a **normally open** auxiliary contact. An NC contact will cause tripping on start or a non-functional circuit.

## 4. Jog vs Self-Locking

| Item | Jog | Self-Locking |
| :--- | :--- | :--- |
| Buttons | 1 (NO) | 2 (NO start + NC stop) |
| Auxiliary contact | Not needed | One NO auxiliary contact |
| After release | Stops immediately | Keeps running |
| Stop method | Release button | Press stop button |
| Applications | Positioning, adjustment, brief motion | Continuous operation |
| Complexity | Simple | Slightly complex |

> Memory tip: **jog relies on "holding", self-locking relies on "parallel auxiliary contact".** Combining both gives a jog-and-continuous control circuit.

## 5. Common Faults in Self-Locking Circuits

| Symptom | Possible cause | Check |
| :--- | :--- | :--- |
| Contactor won't pull in on start | Bad button contact, broken coil, supply fault | Check button continuity, coil resistance, supply |
| No self-locking after start | Wrong auxiliary wiring, poor contact | Check if auxiliary contact is parallel to start button |
| Stops when button released | Self-locking contact not closed or miswired | Check KM NO auxiliary contact |
| Stop button ineffective | Stop button wired as NO, contacts stuck | Check SB1 is NC |
| Auto-restart after power return | Self-locking failed or button stuck | Check stop button and self-locking circuit |

## 6. Self-test

1. What is the letter symbol for a push button? What are the normal states of NO and NC buttons?

<details>
<summary>Answer</summary>
1. **SB**. A NO button is open normally and closes when pressed; an NC button is closed normally and opens when pressed.
</details>

2. What is jogging and where is it used?

<details>
<summary>Answer</summary>
2. The motor runs while the button is held and stops immediately on release, with no self-holding. Used for short, frequent, precise positioning such as rapid tool-carriage movement or crane alignment.
</details>

3. How is self-locking achieved and why is the start button in parallel with the KM NO auxiliary contact?

<details>
<summary>Answer</summary>
3. Connect a KM NO auxiliary contact in parallel with the start button. Pressing start energizes KM and closes the auxiliary contact, forming a bypass. When the button is released, current flows through the auxiliary contact to keep the coil energized.
</details>

4. Why does a self-locking circuit provide undervoltage / no-voltage protection?

<details>
<summary>Answer</summary>
4. Undervoltage or power loss de-energizes the contactor, opening both main and auxiliary contacts and releasing self-locking. When power returns, the start button is still open, so the coil cannot energize and the motor will not self-start.
</details>

5. A self-locking circuit runs on start but stops when released. What could be wrong?

<details>
<summary>Answer</summary>
5. The self-locking path has failed. The KM NO auxiliary contact may be miswired (not parallel to the start button), have poor contact, or an NC auxiliary contact may have been used by mistake.
</details>

---

That's all for this issue. Next we continue with motor forward/reverse control. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
