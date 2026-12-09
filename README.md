# RUA-Arena

**RUA-Arena: Benchmarking Recursive Self-Improvement Harnesses for Robot-Use Agents**

This repository hosts the project page for **RUA-Arena**, a harness-centric benchmark evaluating whether recursive self-improvement (RSI) harnesses for Robot-Use Agents generalize across controlled out-of-distribution shifts.

- **Project Website**: `https://xwzhang221.github.io/rua-arena/`
- **30 Manipulation Tasks**: 15 single-arm (`Franka Panda → UR5e + Robotiq 2F-85`) and 15 bimanual (`Dual ARX X5 → Dual I2RT YAM`), totaling 539 oracle-verified OpenUSD layouts in NVIDIA Isaac Sim.
- **6 Controlled OOD Dimensions**: Scene, Object, Task, Instruction, Embodiment, and simultaneous 5-in-1 Compositional transfer.
- **7 Benchmarked Harnesses**: Pure VLM Zero-Shot, RPent, ENPIRE, ASPIRE, EmbodiedEvo, RoboRSI, and SEEK.

## Local Preview

```bash
python3 -m http.server 8000 --directory website
```

Then visit `http://localhost:8000`.
