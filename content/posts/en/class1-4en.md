# T4 Resistors in Series and Parallel

> In T3 we learned the basics. Now we start simplifying circuits.
> Series and parallel may seem elementary, but power distribution and mixed circuits still trip up many students.

## 1. Series circuits

Resistors connected end-to-end, with the same current through each.

| Feature | Formula |
| :--- | :--- |
| Current | `I = I₁ = I₂ = ... = Iₙ` |
| Voltage | `U = U₁ + U₂ + ... + Uₙ` |
| Equivalent resistance | `R_eq = R₁ + R₂ + ... + Rₙ` |
| Voltage division | `U_k = U × R_k / R_eq` |
| Power | `P_k = I²R_k` (proportional to R) |

> Memory tip: Series **divides voltage, not current**. Larger resistance gets more voltage.

Example: 3Ω and 7Ω in series on 20V → `R_eq=10Ω`, `I=2A`, `U₁=6V`, `U₂=14V`, `P₁=12W`, `P₂=28W`.

Fault feature: one open point stops the whole circuit.

## 2. Parallel circuits

Resistors connected across the same two nodes, with the same voltage.

| Feature | Formula |
| :--- | :--- |
| Voltage | `U = U₁ = U₂ = ... = Uₙ` |
| Current | `I = I₁ + I₂ + ... + Iₙ` |
| Equivalent resistance | `1/R_eq = 1/R₁ + 1/R₂ + ...` |
| Two-resistor shortcut | `R_eq = R₁R₂/(R₁+R₂)` |
| Current division | `I_k = I × R_eq / R_k` |
| Power | `P_k = U²/R_k` (inversely proportional to R) |

> Memory tip: Parallel **divides current, not voltage**. Smaller resistance carries more current.

Example: 6Ω and 12Ω in parallel, total current 9A → `R_eq=4Ω`, `U=36V`, `I₁=6A`, `I₂=3A`.

## 3. Mixed circuits

Key method:

1. Mark nodes (merge equal-potential points);
2. Identify paths — series has no branching, parallel has branching;
3. Simplify from the farthest part toward the source.

Example: R₁=2Ω + R₂=3Ω in series, parallel with R₃=5Ω, on 10V:
`R₁₂=5Ω` → `R_eq=2.5Ω` → `I=4A` → branch voltage 10V → `I_R1=2A`.

## 4. Common mistakes

| Mistake | Correct approach |
| :--- | :--- |
| Forgetting the reciprocal for parallel | Use `R₁R₂/(R₁+R₂)` for two; reciprocal for three or more |
| Mixing up division formulas | Voltage division only for series; current division only for parallel |
| Short/open circuit effects | Short (R=0) in parallel → total zero; open (R=∞) in series → total infinite |
| Power rules reversed | Series `P=I²R` (large R = more power); parallel `P=U²/R` (small R = more power) |

## 5. Self-test

1. In series, which resistor gets more voltage? In parallel, which gets more current?

<details>
<summary>Answer</summary>
1. Series: larger resistance gets more voltage (`U = IR`). Parallel: smaller resistance carries more current (`I = U/R`).
</details>

2. Two 10Ω resistors in parallel? Three?

<details>
<summary>Answer</summary>
2. Two → 5Ω. Three → 10/3 ≈ 3.33Ω. More parallel branches mean smaller total resistance.
</details>

3. A 220V/100W and 220V/40W lamp in series on 220V — which is brighter?

<details>
<summary>Answer</summary>
3. The 40W lamp has higher resistance (`R = U²/P`). In series with equal current, `P = I²R`, so the 40W lamp dissipates more and is brighter.
</details>

---

That's all for this issue. Next: complex DC circuit analysis. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
