# T1 Classification of Low-Voltage Apparatus

> Before learning about all the components, we need to distinguish high-voltage from low-voltage apparatus. All the electrical control devices covered in this series are low-voltage apparatus.
> Only after making this distinction can we make more accurate judgments when selecting components later.

## 1. The basis of classification

1. **Low-voltage apparatus**: operates in AC 50/60 Hz circuits with a **rated voltage** of AC 1200V or DC 1500V and below.
2. **High-voltage apparatus**: operates in AC 50/60 Hz circuits with a rated voltage above AC 1200V or DC 1500V.

> Note: Low-voltage apparatus must also have switching, protection, control or regulation functions.

**Since most electrical control devices in this series are low-voltage apparatus, we only cover low-voltage apparatus here.**

> Supplement: Different standards use either 1000V or 1200V as the AC upper limit. This series follows **AC 1200V / DC 1500V** as defined earlier. The final interpretation belongs to your answer key.

## 2. Classification by purpose

| Category | Core function | Typical devices |
| :--- | :--- | :--- |
| **Distribution apparatus** | Transmits and distributes electrical energy, switches distribution lines, cuts power on fault | Knife switch, isolator, circuit breaker, fuse |
| **Control apparatus** | Controls motor start, stop, reversing, speed regulation and braking | AC contactor, intermediate relay, time relay, speed relay |
| **Command apparatus** | Issues control commands, switches control circuits | Push button, limit switch, proximity switch, universal transfer switch |
| **Protection apparatus** | Protects circuits and equipment against overload, short circuit, undervoltage and leakage | Fuse, thermal relay, overcurrent relay, undervoltage relay, leakage protector |
| **Execution apparatus** | Converts electrical signals into mechanical action to drive machinery | Electromagnet, solenoid valve, electromagnetic clutch, electromagnetic brake |

> Note: Classification is not absolute. A **fuse** can be both distribution and protection apparatus; a **circuit breaker** combines distribution with short-circuit, overload and undervoltage protection.

## 3. Classification by operation

| Category | Features | Typical devices |
| :--- | :--- | :--- |
| Manual apparatus | Operated by human force; slow action, low operating frequency | Knife switch, combination switch, push button, transfer switch |
| Automatic apparatus | Acts automatically by electromagnetic force or physical changes; remote control; high frequency | Contactor, relay, circuit breaker |

> Memory tip: Does it "need a human to operate"? A contactor closes as soon as the coil is energized (automatic); a button must be pressed (manual).

## 4. Classification by contact mechanism

| Category | Definition | Typical devices | Features |
| :--- | :--- | :--- | :--- |
| **Contact apparatus** | Has separable moving and static contacts that switch circuits by touching and separating | Knife switch, push button, contactor, relay, circuit breaker | Reliable switching, high current capacity; but mechanical wear and contact arcing limit frequency |
| **Contactless apparatus** | Uses electronic components (thyristors, transistors) to switch by conduction and cutoff, with no mechanical contacts | Proximity switch, solid-state relay, electronic timer, thyristor regulator | No spark, no wear, fast, long life; but poor overload capacity and higher cost |

> Memory tip: Contact = visible mechanical contacts; contactless = electronic switching, no moving parts.

## 5. Classification by working environment

| Category | Definition | Typical devices |
| :--- | :--- | :--- |
| **General-purpose** | Works in normal environments, no special protection needed | Ordinary contactors, relays, breakers, knife switches |
| **Special-purpose** | Designed for high/low temperature, humidity, altitude, dust, corrosive gas, explosion risk or vibration | Explosion-proof, mining and marine apparatus |

## 6. Classification by controlled object

| Category | Definition | Typical devices | Performance requirements |
| :--- | :--- | :--- | :--- |
| **Low-voltage distribution apparatus** | Transmits and distributes energy in LV systems, cuts circuits on fault | Knife switch, isolator, fuse, low-voltage circuit breaker | Accurate and reliable action, sufficient **thermal** and **dynamic stability** to withstand short-circuit currents |
| **Low-voltage control apparatus** | Controls motor start, stop, reversing, speed and braking in drive systems | Contactor, relays, command devices (buttons, limit switches), electromagnets | Reliable operation, **high switching frequency**, long life, small size, light weight |

## 7. Self-test

1. Which of the above categories does a contactor belong to?

<details>
<summary>Answer</summary>
1. Automatic apparatus, contact apparatus, general-purpose apparatus and low-voltage control apparatus.
</details>

2. Why do contactless devices have long life and fast action but cannot easily replace contactors?

<details>
<summary>Answer</summary>
2. They switch by semiconductors with no mechanical wear or arcing, giving long life and speed; but they have poor overload capacity, higher cost, and suffer from voltage drop and heat when conducting, so they cannot simply replace large contactors.
</details>

3. Why do low-voltage distribution apparatus emphasize thermal and dynamic stability?

<details>
<summary>Answer</summary>
3. They must withstand the heat (thermal effect) and electrodynamic force (mechanical effect) of short-circuit currents, so they need sufficient thermal and dynamic stability to survive faults without damage.
</details>

4. What categories do push buttons, limit switches and proximity switches belong to?

<details>
<summary>Answer</summary>
4. All three are **command apparatus**; limit switches trigger by mechanical collision, proximity switches by non-contact detection.
</details>

---

That's all for this issue. Next time we'll officially begin learning about components. By and happy.

---

1. **Copyright**: © 2026 Kzure Lab. All rights reserved.
2. **Usage**: For research. Questions to chzurelab@outlook.com
3. **Links**: www.codegin.top
