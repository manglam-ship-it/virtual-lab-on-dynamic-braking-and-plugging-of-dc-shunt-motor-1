## Introduction 
 

<b>Discipline | <b>Information Technology
:--|:--|
<b> Lab | <b> Electrical Lab
<b> Experiment|     <b> Dynamic Braking and Plugging in of DC shunt motor

### About the Experiment 

# Virtual Lab on Dynamic Braking and Plugging of a DC Shunt Motor

An interactive virtual laboratory to study and compare **Normal Motoring**, **Dynamic Braking (Rheostatic Braking)**, and **Plugging (Reverse Voltage Braking)** of a DC shunt motor.

## About the Experiment

This experiment demonstrates how a DC shunt motor slows down or stops under two common braking methods—**dynamic braking** and **plugging**—compared against **normal motoring** operation:

- **Objective**: Observe and analyze how speed (RPM), back EMF ($E_b$), armature current ($I_a$), and electromagnetic torque ($T_e$) change when switching from motoring to dynamic braking or plugging, and see the role of external braking resistance ($R_b$).
- **Normal Motoring**: The armature is connected to supply voltage $V$ with back EMF $E_b = k\phi\omega$, giving armature current $I_a = \frac{V - E_b}{R_a}$ and driving torque $T_e = k\phi I_a$.
- **Dynamic Braking (Rheostatic Braking)**: The armature is disconnected from the DC supply while field excitation remains active, and a braking resistor $R_b$ is connected across the armature ($I_a = \frac{-E_b}{R_a + R_b}$). Kinetic energy is converted into heat across $R_a + R_b$, and braking torque drops to zero as speed reaches zero.
- **Plugging (Reverse Voltage Braking)**: The armature supply polarity is reversed with current-limiting resistance $R_b$ in series ($I_a = \frac{-V - E_b}{R_a + R_b}$). Because supply voltage and back EMF add in the same direction around the loop, it produces high initial braking current and strong retarding torque, requiring disconnection near zero speed so the motor does not accelerate in reverse.

## Repository Structure

- `experiment/` — Interactive simulation files.
- `storyboard/` — Stage-by-stage lab flow and experimental procedure (`storyboard/README.md`).
- `pedagogy/` — Target audience and learning outcomes mapped to cognitive levels (`pedagogy/README.md`).

## How to Use

1. Review the learning goals in [`pedagogy/README.md`](pedagogy/README.md) and the experiment stages in [`storyboard/README.md`](storyboard/README.md).
2. Open the files in [`experiment/`](experiment/) (or host via GitHub Pages / local static server) to adjust motor parameters, switch operating modes, step the simulation, and log observations.

<b>Name of Developer | <b> Manglam Dwivedi
:--|:--|
<b> Institute | <b>  Rajkiya Engineering College, Banda
<b> Email id|     <b>  dwivedimanglam54@gmail.com
<b> Department |  Information Technology

### Contributors List

SrNo | Name | Faculty or Student | Department| Institute | Email id
:--|:--|:--|:--|:--|:--|
1 | Manglam Dwivedi | Student | I.T. | Rajkiya Engineering College, Banda | dwivedimanglam54@gmail.com
