# T6 Understanding Fuses

> The fuse is the component that "sacrifices itself to protect the rest" — and one of the oldest protection devices.
> Last issue we learned circuit breakers, which can be reset. A fuse, once blown, must be replaced.

## 1. Definition

A **fuse** (letter symbol **FU**) is a protection device that melts its element when current exceeds a set value, using the heating effect of current to open the circuit.

Connected in series with the protected circuit, the element behaves like a wire normally. On **short circuit** or severe **overload**, excessive current heats and melts the element, cutting the faulty circuit.

> A fuse is one-time — the element must be replaced. This is the biggest difference from a circuit breaker.

## 2. Functions and classification

Main function: **short-circuit protection**; some types also provide overload protection.

| Method | Categories |
| :--- | :--- |
| By structure | Plug-in, screw-type, enclosed-tube, resettable |
| By application | Distribution, motor protection, electronic circuit protection |
| By breaking capacity | General-purpose, high breaking capacity |
| By speed | Slow-blow (general), fast-acting (semiconductor protection) |

Common series: **RL1** (screw), **RC1A** (plug-in), **RT0** (enclosed tube), **RS** (fast-acting).

> Model letters: R = fuse; L = screw, C = plug-in, T = enclosed tube with filler, S = fast.

## 3. Structure and working principle

Three parts:

- **Element**: the core, made of low-melting alloy or silver/copper;
- **Fuse tube / base**: holds the element and extinguishes the arc, often filled with quartz sand;
- **Contacts and terminals**: connect the fuse into the circuit.

Working principle follows Joule's law: `Q = I²Rt`. Heat is proportional to the square of current. When current exceeds the fusing value, the element melts.

The time-current characteristic is **inverse-time**: the larger the current, the faster the fuse operates.

> Memory tip: **More current, faster melting** — that's inverse-time.

## 4. Technical parameters

| Parameter | Meaning |
| :--- | :--- |
| Rated voltage `U_N` | Must not be less than line voltage |
| Rated current `I_N` | Current the fuse can carry continuously |
| Element rated current `I_n` | Current the element carries without melting |
| Fusing current `I_f` | Minimum current that melts the element in specified time, typically 1.5–2× rated |
| Breaking capacity | Maximum short-circuit current it can reliably interrupt |

> Note: Fuse rated current and element rated current are different. A fuse base can accept different element ratings, but the element rating must not exceed the base rating.

## 5. Selection principles

1. Rated voltage ≥ line voltage;
2. Fuse rated current ≥ element rated current;
3. General loads: `I_n ≥ I_js` (calculated current);
4. Single motor: `I_n ≥ (1.5~2.5) I_N` to avoid starting current;
5. Multiple motors: `I_n ≥ (1.5~2.5) I_Nmax + ΣI_N`;
6. Breaking capacity ≥ maximum short-circuit current;
7. Upstream element one or two steps larger than downstream for selectivity;
8. Semiconductor protection requires fast-acting fuses.

### Fuse vs circuit breaker

| Item | Fuse | Circuit breaker |
| :--- | :--- | :--- |
| Protection | Mainly short circuit | Short circuit, overload, undervoltage |
| After operation | Element replaced | Reset and reuse |
| Breaking capacity | Strong | Strong |
| Price | Low | High |
| Selection rule: **simple cases → fuse, complex protection → breaker.** | | |

## 6. Self-test

1. What is the letter symbol for a fuse, and how is it connected?

<details>
<summary>Answer</summary>
1. **FU**. It must be connected in **series** with the protected circuit.
</details>

2. Why is a fuse "inverse-time"?

<details>
<summary>Answer</summary>
2. Heat `Q = I²Rt` grows with the square of current, so larger current melts the element faster. Slight overload melts slowly; large short-circuit current melts almost instantly.
</details>

3. For a 10A motor, what element rating should be chosen?

<details>
<summary>Answer</summary>
3. `I_n ≥ (1.5~2.5) × 10 = 15~25A`. Typically 15–20A — high enough to avoid starting current but not so high as to lose protection.
</details>

4. Can a copper wire replace a blown element?

<details>
<summary>Answer</summary>
4. **No.** Copper has a high melting point and high fusing current, so it may not melt under fault conditions, causing fire or equipment damage.
</details>

---

That's all for this issue. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
