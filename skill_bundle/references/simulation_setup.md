# Simulation Setup Guide (COMSOL)

## Purpose
Capture a reproducible path to reconstruct Hydrogel simulation models (1D, 2D axisymmetric, and optional 3D branches).

## Minimum sections every setup must specify
1. Geometry definition and dimensions
2. Physics interfaces and coupled fields
3. Material properties and parameter table
4. Initial and boundary conditions
5. Mesh strategy and refinement level
6. Study steps and solver sequence
7. Exported observables and validation target

## Suggested COMSOL entry template
- **Model family**: `1D screening | 2D axisymmetric tube | 3D annulus`
- **Component(s)**:
- **Global parameters**:
- **Variables/functions**:
- **Physics nodes**:
- **BC/IC table**:
- **Mesh**:
- **Study/solver**:
- **Post-processing outputs**:
- **Sanity checks**:

## Versioning note
When thesis values and historical Java-export defaults conflict, keep thesis-final values and annotate the overwritten Java-export value.
