# Impulse Flashover Testing: Porcelain vs Polymeric Post Insulators

A comparative study of the lightning impulse flashover performance of porcelain (ceramic) and polymeric (composite/silicone rubber) post insulators, covering test setup, procedure, data analysis and reporting.

---

## 1. Objective

- Determine and compare the **50% lightning impulse flashover voltage (U50)** of porcelain and polymeric post insulators of equivalent rating.
- Evaluate the effect of **polarity** (positive vs negative), **surface condition** (dry, wet, polluted/aged) and **atmospheric conditions** on flashover behaviour.
- Observe flashover path characteristics and any **surface damage** after repeated impulses (puncture, tracking, erosion, shed damage).
- Provide a repeatable data set and analysis workflow for insulation coordination decisions.

## 2. Background

| Aspect | Porcelain | Polymeric (Composite) |
|---|---|---|
| Housing | Glazed ceramic | Silicone rubber / EPDM sheds on FRP core |
| Surface | Hydrophilic | Hydrophobic (new), may degrade with ageing |
| Weight | Heavy | Light |
| Failure mode of concern | Cracking, glaze damage | Hydrophobicity loss, tracking, core exposure |
| Impulse behaviour | Well characterised | Depends on profile, shed geometry, end fittings and field distortion |

Lightning impulse flashover depends mainly on **dry arcing distance, electrode/end-fitting geometry and shed profile**, with surface material playing a smaller role than for pollution or switching performance. This project quantifies how much of a difference is actually observed.

## 3. Applicable Standards

- **IEC 60060-1**: High-voltage test techniques, general definitions and test requirements
- **IEC 60060-2**: Measuring systems
- **IEC 60168**: Tests on indoor and outdoor post insulators (ceramic or glass)
- **IEC 61952**: Composite line post insulators
- **IEC 62217**: Polymeric HV insulators, general definitions and test methods
- **IEC 60071-1**: Insulation co-ordination
- **IEEE Std 4**: Techniques for high-voltage testing (if following IEEE practice)

> Confirm the edition in force at your laboratory before testing.

## 4. Test Objects

| ID | Type | Rated voltage | Dry arcing distance (mm) | Creepage distance (mm) | No. of sheds | Manufacturer |
|---|---|---|---|---|---|---|
| P-01 | Porcelain | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| P-02 | Porcelain | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| C-01 | Polymeric | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |
| C-02 | Polymeric | _TBD_ | _TBD_ | _TBD_ | _TBD_ | _TBD_ |

Select samples with **matching voltage class and comparable arcing distance** so results reflect material and profile rather than size.

## 5. Test Setup

- **Impulse generator:** multi-stage Marx generator, standard lightning impulse **1.2/50 µs**
- **Voltage measurement:** capacitive/resistive-damped divider with digital impulse recorder (calibrated per IEC 60060-2)
- **Mounting:** insulator vertical on a grounded base, with line-end fitting and clearances to walls and ground per IEC 60060-1 (typically at least 1.5x the arcing distance)
- **Environment logging:** temperature, pressure, relative humidity (for correction factors)
- **Wet tests:** artificial rain per IEC 60060-1 (precipitation rate, resistivity and temperature of water as specified)

### Schematic

```
 Charging unit --> Marx generator --> Front/tail resistors --> Test insulator
                                           |                     |
                                      Voltage divider --> Digitiser/Recorder
                                                                 |
                                                           Ground return
```

## 6. Test Procedure

1. **Preparation:** clean the insulator, record dimensions, photograph, and let it stabilise in the test hall.
2. **Environmental record:** log temperature, pressure and humidity before and during testing.
3. **Waveshape verification:** confirm 1.2/50 µs within tolerance (front time ±30%, time to half-value ±20%) at a reduced voltage.
4. **Estimate U50:** apply a few impulses at increasing voltage to find the approximate flashover level.
5. **Up-and-down method:** apply impulses at a fixed step (about 3% of expected U50). Raise the level after a withstand and lower it after a flashover. Use at least 20 valid impulses per series.
6. **Polarity:** repeat for positive and negative polarity.
7. **Condition variants:** repeat for dry and wet (and polluted/aged, if in scope).
8. **Post-test inspection:** examine for puncture, tracking, erosion and glaze or shed damage, with photographs.

## 7. Data Analysis

**50% flashover voltage (up-and-down):**

```
U50 = Σ(n_i · U_i) / Σ n_i
```

**Standard deviation:**

```
σ = 1.62 · d · [ (Σn_i·i² · Σn_i − (Σn_i·i)²) / (Σn_i)² + 0.029 ]
```

where `d` is the voltage step, `U_i` the test levels and `n_i` the number of events at each level (valid when the step is suitably chosen).

**Atmospheric correction** (to standard conditions: 20 °C, 101.3 kPa, 11 g/m³ absolute humidity):

```
U = U_measured / Kt ,   Kt = k1 · k2 = δ^m · Kh^w
```

with the relative air density `δ`, the humidity correction `Kh` and exponents `m`, `w` from IEC 60060-1.

**Comparison metrics:**

- U50 (positive and negative) per insulator type
- σ / U50 (%) to compare dispersion
- U50 per metre of dry arcing distance (kV/m)
- Polarity effect: U50(+) vs U50(−)
- Dry vs wet reduction (%)

## 8. Results (Template)

| Insulator | Polarity | Condition | U50 (kV) | σ (%) | Corrected U50 (kV) | Remarks |
|---|---|---|---|---|---|---|
| Porcelain | + | Dry | | | | |
| Porcelain | − | Dry | | | | |
| Porcelain | + | Wet | | | | |
| Polymeric | + | Dry | | | | |
| Polymeric | − | Dry | | | | |
| Polymeric | + | Wet | | | | |

_Add plots: flashover probability vs voltage, U50 bar chart, V-t characteristics (if measured)._

## 9. Suggested Repository Structure

```
.
├── README.md
├── docs/                 # Standards notes, test plan, safety procedure
├── data/
│   ├── raw/              # Recorder files, oscillograms
│   └── processed/        # Corrected U50 tables (CSV)
├── analysis/             # Up-and-down, correction and plotting scripts
├── figures/              # Plots and photographs
├── reports/              # Test reports and final write-up
└── LICENSE
```

## 10. Safety

- Work only under the laboratory's **high-voltage safety rules** with a qualified HV supervisor.
- Use earthing sticks and interlocks, confirm the area is clear before every shot, and follow the permit-to-work system.
- Treat all capacitors and the test object as live until grounded and verified.
- Wear appropriate PPE and hearing protection (flashover noise).

## 11. Expected Discussion Points

- Influence of end-fitting and shed geometry on field distribution
- Difference in flashover path between porcelain and polymeric housings
- Polarity effect and its link to the positive-polarity leader mechanism
- Impact of wetting on polymeric (hydrophobic) vs porcelain (hydrophilic) surfaces
- Implications for insulation coordination and line/substation design

## 12. References

1. IEC 60060-1, *High-voltage test techniques, General definitions and test requirements*.
2. IEC 60168, *Tests on indoor and outdoor post insulators of ceramic material or glass for systems with nominal voltage greater than 1000 V*.
3. IEC 61952, *Insulators for overhead lines, Composite line post insulators for A.C. systems with a nominal voltage greater than 1000 V*.
4. IEC 62217, *Polymeric HV insulators for indoor and outdoor use, General definitions, test methods and acceptance criteria*.
5. IEC 60071-1, *Insulation co-ordination, Definitions, principles and rules*.
6. Kuffel, Zaengl, Kuffel, *High Voltage Engineering: Fundamentals*, 2nd ed.

## 13. License

Specify a license (e.g., MIT) for code and data, or state "All rights reserved" for lab-internal use.

## 14. Contact

**Author:** Manglam Dwivedi
**Affiliation:** Rajkiya Engineering Collegege ,Banda
**Email:** 2507340130033
