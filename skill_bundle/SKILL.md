---
name: hydrogel-method-skill
description: Use this skill when you need to run or extend Hydrogel project workflows covering formulation, synthesis SOP, needle-based sample fabrication, DGS experiment execution, COMSOL model setup, analysis scripts, and next-step characterization planning.
---

# Hydrogel Lab Legacy Protocol Skill

## When to use
Use this skill for any task in the Hydrogel lab legacy protocol project that involves:
- simulation setup/reconstruction in COMSOL,
- formulation/synthesis and specimen preparation,
- DGS test workflow and data interpretation,
- method-consistent analysis scripting,
- planning follow-up characterization.

## Workflow
1. **Classify task**: `simulation | synthesis | experiment | analysis | future-work`.
2. **Open canonical source** from the mapping below.
3. **Apply source priority rules** before making decisions.
4. **Execute with existing script family first**; only create new scripts if no close family exists.
5. **Validate outputs** (`json/csv/figures/pdf`) against expected artifacts.

## Canonical source mapping
- Simulation setup and parameter hierarchy: `references/simulation_setup.md`
- Formulations + synthesis SOP + instrument notes: `references/synthesis_and_experiment.md`
- Needle method + specimen acquisition: `references/specimen_fabrication.md`
- Forward test plan (SEM/FTIR etc.): `references/future_work.md`
- Skill usage protocol for collaborators: `protocol/README.md`

## Source priority rules
1. **Final thesis modeling chapter** for final transport/kinetic parameters.
2. **Thesis experimental chapter** for geometry and DGS platform logic.
3. **Proposal / planning docs** for future-work roadmap.
4. **COMSOL exports (.java/.mph export text)** for interface/solver structure recovery only.
5. **Spreadsheet recipe logs** for real batch amounts and operation order.

## Required output checklist
- If task is simulation: include geometry, physics interfaces, BC/IC, mesh, solver, and validation metric.
- If task is synthesis/experiment: include materials, ratio, step order, timing, and QC checkpoints.
- If task is analysis: include input path, processing assumptions, output schema, and figure/QC checks.
- If task is planning: include objective, method, deliverable, and pass/fail criterion.
