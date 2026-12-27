---
title: 'Polarization-Resolved 2DES (P-2DES) Modeling of a Three-Level V-System'
summary: 'Computational framework for simulating polarization-resolved two-dimensional electronic spectra of coupled three-level V-systems (H₂Pc) to isolate cross-peaks and electronic coherence pathways.'
year: 2026
dateLabel: 'Aug 2026'
role: 'Odyssey Research Programme · NTU SPMS'
status: 'Poster'
tags: ['Ultrafast Spectroscopy', '2DES', 'MATLAB', 'Nonlinear Optics']
featured: true
order: 1
accent: '#1D5B57'
links:
  code: 'https://github.com/chaoyingcyq/p2des-3lvs-simulation'
---

## Overview

Developed under the **NTU URECA** and **SPMS Odyssey Research Programmes** (School of Physical and Mathematical Sciences, NTU).

This project builds a MATLAB computational framework to simulate polarization-resolved two-dimensional electronic spectroscopy (**P-2DES**) for a three-level **"V" system** (`|G⟩`, `|X⟩`, `|Y⟩`) modeled after metal-free phthalocyanine (**H₂Pc**), whose `Q_x` and `Q_y` transition dipoles are fixed in the molecular frame and orthogonal (`θ_αβ = 90°`).

## Polarization Schemes & Orientational Scaling

By splitting the heterodyne-detected probe pulse into parallel (`S∥ = ⟨ZZZZ⟩`) and perpendicular (`S⊥ = ⟨ZZXX⟩`) components simultaneously, both signals can be linearly combined to selectively isolate or suppress spectral contributions:

| Peak Type | `S∥ = ⟨ZZZZ⟩` | `S⊥ = ⟨ZZXX⟩` |
| :--- | ---: | ---: |
| Diagonal Peaks (DP) | `1/5` | `1/15` |
| Cross Peaks (CP, `θ_αβ = 90°`) | `1/15` | `2/15` |

Key linear combinations:

- **Cross-peak isolation:** `S_CP = −S∥ + 3 S⊥`
- **Diagonal-peak isolation:** `S_DP = 2 S∥ − S⊥`
- **Magic-angle reconstruction:** `S_MA = S∥ + 2 S⊥` *(reconstructed without physically setting pump–probe polarization to `θ ≈ 54.7°`)*

## Third-Order Response Simulation

- Computed third-order nonlinear optical response functions under the **second-order cumulant approximation**, using frequency fluctuation correlation functions `C_βα(t) = ⟨δω_βG(t) δω_αG(0)⟩` and line shape functions `g_βα(t)`.
- Summed stimulated emission (SE) and ground-state bleach (GSB) pathways (diagonal pathways `R₁–₄^(XX)` and cross-peak pathways `R₁–₂^(YX)`) and applied 2D Fourier transforms to produce frequency–frequency maps `S(ω₁, T_w, ω₃)`.
- Simulated experimental-style MATLAB spectra at waiting time `T_w = 0.1 ps` across all five schemes (`S∥`, `S⊥`, `S_CP`, `S_DP`, `S_MA`).

## Key Findings

- In raw 2D spectra, strong diagonal peaks obscure weaker cross-peak features; applying `S_CP` cancels the diagonal background and exposes coupling and population-transfer signatures.
- Magic-angle (`S_MA`) spectra can be recovered directly from simultaneous parallel/perpendicular acquisition.
- This polarization-resolved approach provides a route to resolving overlapping degenerate `Q_x`/`Q_y` peaks in analogous systems such as **ZnPc**.

## Presentation

- Presented at the **DISCOVER URECA Poster Exhibition** and the **2026 URECA / Odyssey Research Programme Poster Competition**, Nanyang Technological University (Aug 2026).

## Selected References

- Hamm, P. & Zanni, M. *Concepts and Methods of 2D Infrared Spectroscopy*, Cambridge University Press (2011).
- Prasad, S. et al. *J. Chem. Phys.* **2026**, 164, 024202.
- Nguyen, H. L. et al. *ChemPhysChem* **2026**, 27, e202500903.
- Jena, S. et al. *J. Phys. Chem. B* **2023**, 127, 7339–7352.
