# Dynamic Braking and Plugging of a DC Shunt Motor: Virtual Lab

A comparative study and real-time interactive browser simulation of electrical braking methods—**Dynamic (Rheostatic) Braking** and **Plugging (Reverse Current Braking)**—for a DC shunt motor, covering theory, circuit setup, test procedure, data analysis, and assessment modules.

---

## 1. Objective

- Study and compare the electrical and mechanical deceleration characteristics of **Dynamic Braking** and **Plugging** in a DC shunt motor.
- Evaluate the effect of **external braking resistance ($R_b$)** on peak armature current ($I_a$), electromagnetic retarding torque ($T_m$), and stopping time.
- Observe the transient behavior of rotor speed ($\text{RPM}$) and armature current ($I_a$) around zero speed, including **speed reversal during plugging** if supply disconnection does not occur.
- Provide an interactive simulation environment alongside self-evaluation quizzes (`Pre-Test` and `Post-Test`) for electrical machines coursework.

## 2. Background

| Aspect | Dynamic Braking (Rheostatic) | Plugging (Reverse Current Braking) |
|---|---|---|
| Armature Supply | Disconnected ($V_{\text{applied}} = 0\text{ V}$) | Reversed polarity ($V_{\text{applied}} = -V$) |
| Field Winding | Connected across DC supply (constant flux) | Connected across DC supply (constant flux) |
| Driving EMF in Loop | Back EMF only ($E_b$) | Supply + Back EMF ($V + E_b$) |
| Braking Torque at $\omega = 0$ | Drops to zero; motor remains stopped | Remains high in reverse; causes reverse rotation |
| Energy Dissipation | Kinetic energy dissipated as heat in $R_a + R_b$ | Both kinetic energy and supply energy dissipated in $R_a + R_b$ |

In a DC shunt motor, braking is achieved by reversing the direction of electromagnetic torque ($T_m = K\Phi I_a$). While dynamic braking uses the motor's rotational inertia to act as a self-excited generator across a braking resistor, plugging forces a large reverse current by inverting armature terminal polarity—requiring a higher external resistance $R_b$ and timely disconnection at zero speed.

## 3. Governing Theory & Standards

- **IEEE Std 113**: *IEEE Guide: Test Procedures for Direct-Current Machines*
- **IEC 60034-1**: *Rotating electrical machines — Rating and performance*
- **Governing Electrical & Mechanical Equations**:
  - Back EMF: $E_b = K\Phi \cdot \omega$
  - Electromagnetic Torque: $T_m = K\Phi \cdot I_a$
  - Mechanical Dynamics: $J \frac{d\omega}{dt} = T_m - B\omega$

## 4. Machine & Simulation Parameters

| Parameter | Symbol | Value | Unit | Notes |
|---|---|---|---|---|
| DC Supply Voltage | $V$ | $220$ | $\text{V}$ | Constant rated supply |
| Armature Resistance | $R_a$ | $1.0$ | $\Omega$ | Internal armature winding resistance |
| Motor Constant | $K\Phi$ | $1.35$ | $\text{V/(rad/s)}$ | Constant shunt field flux assumption |
| Moment of Inertia | $J$ | $1.5$ | $\text{kg}\cdot\text{m}^2$ | Combined rotor and load inertia |
| Viscous Friction | $B$ | $0.02$ | $\text{N}\cdot\text{m/(rad/s)}$ | Mechanical damping coefficient |
| External Braking Resistance | $R_b$ | $1.0 - 30.0$ | $\Omega$ | User-adjustable via control panel slider |
| Integration Time Step | $\Delta t$ | $0.01$ | $\text{s}$ | Fixed $10\text{ ms}$ numerical step |

## 5. Simulation Setup

- **Physics Engine (`v.js`):** Fixed-step numerical integration loop computing $E_b$, $I_a$, $T_m$, angular acceleration $\alpha$, and $\text{RPM}$ in real time.
- **Interactive Circuit Schematic (SVG):** Visualizes live current paths for **Normal Run**, **Dynamic Braking**, and **Plugging** across the DC bus ($V+ / V-$), Shunt Field ($F$), Armature ($A$), and External Resistor ($R_b$).
- **Telemetry & Oscilloscope (`<canvas>`):**
  - Digital meters displaying instantaneous **Motor Speed ($\text{RPM}$)** and **Armature Current ($I_a$ in $\text{A}$)**.
  - Auto-scaling dual-trace live graph plotting speed (emerald) and current (amber) over a rolling $10\text{ s}$ window ($500$ frames).

### Schematic

```
 V+ (220 V) ──┬──────────────────────────┬──────────────────────┐
              │ (Normal Run)             │ (Plugging Rev)       │
           [Armature A] ──┬── [Rb] ──────┘                      │
              │           │ (Dynamic Braking)                [Field F]
              │           └──────────────┐                      │
 V- (0 V) ────┴──────────────────────────┴──────────────────────┘
```

## 6. Test Procedure

1. **Preparation:** Open `Aim.html` or `index.html` in a web browser, review the theoretical background (`Theory.html`), and complete the `Pre-Test` (`pre-test.html`).
2. **Baseline Normal Run:** Set the **External Braking Resistance ($R_b$)** slider to $10.0\ \Omega$, click **Start Motor (Normal Run)**, and allow the rotor speed to reach steady-state $\text{RPM}$.
3. **Part A — Dynamic Braking:**
   - Click **Apply Dynamic Braking** and observe the highlighted SVG loop, speed decay curve, and negative current pulse.
   - Repeat the run-and-brake cycle for $R_b = 5.0\ \Omega$ and $R_b = 25.0\ \Omega$, recording peak braking current and stopping time.
4. **Part B — Plugging (Reverse Current Braking):**
   - Bring the motor to steady-state speed in **Normal Run**, then set $R_b = 15.0\ \Omega$.
   - Click **Apply Plugging** and observe the high initial braking current and rapid deceleration.
   - Observe the zero-speed crossing behavior: press **Disconnect** right as speed reaches $0\ \text{RPM}$ to stop the motor, or leave it connected to observe reverse acceleration.
5. **Post-Test Evaluation:** Complete the `Post-Test` (`post-test.html`) and submit observations on the `Feedback` (`feedback.html`) page.

## 7. Data Analysis

**Armature current by operating mode:**

```
Normal Run:       Ia = (V - Eb) / Ra
Dynamic Braking:  Ia = (0 - Eb) / (Ra + Rb) = -Eb / (Ra + Rb)
Plugging:         Ia = (-V - Eb) / (Ra + Rb) = -(V + Eb) / (Ra + Rb)
```

**Initial peak braking current (at steady-state speed $\omega_0$, where $E_{b0} = K\Phi \cdot \omega_0$):**

```
|Ia_peak (Dynamic)|  = E_b0 / (Ra + Rb)
|Ia_peak (Plugging)| = (V + E_b0) / (Ra + Rb)
```

**Comparison metrics:**

- Steady-state no-load speed ($\text{RPM}_0$) and steady-state current ($I_{a0}$)
- Peak braking current $|I_{a,\text{peak}}|$ ($\text{A}$) vs external resistance $R_b$ ($\Omega$)
- Time to reach zero speed $t_{\text{stop}}$ ($\text{s}$) for Dynamic Braking vs Plugging
- Reverse steady-state speed ($\text{RPM}_{\text{rev}}$) if plugging is not disconnected at $\omega = 0$

## 8. Results (Template)

| Braking Method | $R_b$ ($\Omega$) | Initial Speed ($\text{RPM}$) | Peak Braking Current $|I_a|$ ($\text{A}$) | Time to Zero Speed ($\text{s}$) | Behavior After $\omega = 0$ |
|---|---|---|---|---|---|
| Dynamic Braking | $5.0$ | | | | Remains at $0\ \text{RPM}$ |
| Dynamic Braking | $10.0$ | | | | Remains at $0\ \text{RPM}$ |
| Dynamic Braking | $25.0$ | | | | Remains at $0\ \text{RPM}$ |
| Plugging | $10.0$ | | | | Reverses direction unless disconnected |
| Plugging | $15.0$ | | | | Reverses direction unless disconnected |
| Plugging | $25.0$ | | | | Reverses direction unless disconnected |

_Add screenshots of the live oscilloscope curves (`Speed` vs `Current`) for each $R_b$ setting._

## 9. Repository Structure

```
.
├── README.md           # Project documentation and lab guide
├── index.html          # Main interactive simulator dashboard & SVG circuit
├── v.js                # Physics simulation engine & canvas graph renderer
├── styles.css          # Custom styling, digital font rules & wire animations
├── Aim.html            # Experiment aim and objectives
├── Theory.html         # Theoretical background, equations & comparison table
├── pre-test.html       # Self-grading pre-experiment quiz
├── procedure.html      # Step-by-step lab procedure (Part A & Part B)
├── post-test.html      # Self-grading post-experiment evaluation quiz
├── references.html     # Standard electrical machinery textbooks
└── feedback.html       # Student/instructor feedback form (localStorage)
```

## 10. Running Locally & Deployment Notes

- **Zero-dependency execution:** No build step or backend server is required. Clone the repository and open `index.html` (or `Aim.html`) in any modern browser, or serve locally via `python -m http.server 8000`.
- **Case sensitivity on GitHub Pages:** Ensure navigation links match exact filenames (`Aim.html` and `Theory.html`) when hosting on case-sensitive Linux servers such as GitHub Pages.

## 11. Expected Discussion Points

- Why plugging produces approximately twice the driving voltage ($V + E_b$) compared to dynamic braking ($E_b$) at the instant of switching
- Trade-off between faster deceleration (smaller $R_b$) and thermal/commutation limits of the armature (excessive $I_a$)
- Necessity of a zero-speed switch or centrifugal relay in industrial plugging applications to prevent speed reversal
- Asymptotic speed decay in dynamic braking as $E_b \to 0$ near standstill

## 12. References

1. P. S. Bimbhra, *Electrical Machinery*, Khanna Publishers.
2. A. E. Fitzgerald, Charles Kingsley Jr., and Stephen D. Umans, *Electric Machinery*, McGraw-Hill Education.
3. G. K. Dubey, *Fundamentals of Electrical Drives*, Narosa Publishing House.
4. B. L. Theraja and A. K. Theraja, *A Textbook of Electrical Technology (Vol. II: AC and DC Machines)*, S. Chand Publishing.

## 13. License

This project is open-source and available under the [MIT License](LICENSE).

## 14. Contact

**Author:** Manglam Dwivedi
**Affiliation:** _Department of Information Technology / Rajkiya Engineering College ,Banda  
**Email:** dwivedimanglam54@gmail.com
