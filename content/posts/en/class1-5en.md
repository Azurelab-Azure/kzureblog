# T5 Complex DC Circuit Analysis

> Series/parallel simplification isn't enough for circuits with multiple sources and branches.
> This issue covers three classic methods: branch current method, Thevenin's theorem and superposition.

## 1. Branch current method

Uses branch currents as unknowns, applying KCL and KVL directly.

For b branches and n nodes:

1. Choose reference directions for branch currents;
2. Write **n−1** independent KCL equations;
3. Write **b−(n−1)** independent KVL equations (usually meshes);
4. Solve the system;
5. Calculate voltage or power with Ohm's law if needed.

> Total equations = number of branches b.

Example: Us₁=12V, Us₂=6V, R₁=2Ω, R₂=4Ω, R₃=6Ω.
- KCL: `I₁ + I₂ = I₃`
- KVL left: `12 − 2I₁ − 6I₃ = 0`
- KVL right: `6 − 4I₂ − 6I₃ = 0`
- Solution: `I₃ ≈ 1.36A`, `I₁ ≈ 1.91A`, `I₂ ≈ −0.55A` (negative means opposite to assumed direction).

### Pitfalls

- KVL loops must be independent (each new loop contains a new branch);
- Known current-source currents reduce unknowns;
- Sign errors are the most common mistake.

## 2. Thevenin's theorem

Any linear active two-terminal network can be replaced by an ideal voltage source in series with a resistor:

- `U_oc` = open-circuit voltage at the terminals
- `R_eq` = equivalent resistance with independent sources zeroed (voltage source → short, current source → open)

Steps: disconnect the load → find `U_oc` → zero sources and find `R_eq` → reconnect load.

> Maximum power transfer: `R_L = R_eq` gives maximum load power.

### Pitfalls

- Controlled sources are **not** zeroed — use the external-source method for `R_eq`;
- Shorting a voltage source changes series/parallel relationships;
- Open-circuit voltage polarity must match the current direction.

## 3. Superposition theorem

In a linear circuit, the response from multiple independent sources equals the sum of responses from each source acting alone.

Steps: select reference direction → keep one source, zero the others (voltage source short, current source open) → compute response → repeat → add algebraically.

> **Power cannot be superposed** (it's quadratic). Controlled sources always remain.

Example: Us=12V, Is=2A, R₁=2Ω, R₃=6Ω.
- Us alone: `I₃' = 12/(2+6) = 1.5A`
- Is alone: `I₃'' = 2 × 2/8 = 0.5A`
- Total: `I₃ = 2.0A`

## 4. Comparison

| Method | Best for | Advantage | Disadvantage |
| :--- | :--- | :--- | :--- |
| Branch current | Few branches (≤3) | Direct concept | Many equations |
| Thevenin | One specific branch | Simplifies greatly | Need U_oc and R_eq |
| Superposition | Multiple sources, linear | Clear per-source | Time-consuming, no power |

> Selection rule: **Few branches → branch current; one branch → Thevenin; many sources → superposition.**

## 5. Self-test

1. For b branches and n nodes, how many KCL and KVL equations?

<details>
<summary>Answer</summary>
1. KCL: n−1; KVL: b−(n−1); total b equations for b unknown currents.
</details>

2. How are voltage and current sources treated when finding R_eq?

<details>
<summary>Answer</summary>
2. Voltage source → short circuit; current source → open circuit. Controlled sources are NOT zeroed.
</details>

3. Why can't power be superposed?

<details>
<summary>Answer</summary>
3. Power is quadratic (`P = I²R`), not linear. Find total current/voltage first, then compute power.
</details>

---

That's all for this issue. Next we enter electronics. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
