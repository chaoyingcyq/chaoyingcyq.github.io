---
title: 'Polarization-Resolved 2DES (P-2DES) Modeling of a Three-Level V-System'
summary: 'MATLAB simulation of polarization-resolved two-dimensional electronic spectra for coupled three-level V-systems (H₂Pc).'
year: 2026
dateLabel: 'Aug 2026'
role: 'Odyssey Research Programme · NTU SPMS'
status: 'Poster'
tags: ['Ultrafast Spectroscopy', '2DES', 'MATLAB', 'Nonlinear Optics']
featured: true
order: 1
accent: '#146292'
---

## Overview

Developed under the **NTU URECA** and **SPMS Odyssey Research Programmes** (School of Physical and Mathematical Sciences, NTU).

This project uses a MATLAB simulation to model polarization-resolved two-dimensional electronic spectroscopy (**P-2DES**) for a three-level **"V" system** (`|G⟩`, `|X⟩`, `|Y⟩`) based on metal-free phthalocyanine (**H₂Pc**), whose `Q_x` and `Q_y` transition dipoles are fixed in the molecular frame and orthogonal (`θ_αβ = 90°`).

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

<figure>
  <img src="/figures/p2des-3lvs-schemes.svg" alt="Simulated 2x2 polarization-resolved 2DES absorptive spectra for a three-level V-system at waiting time Tw = 0.1 ps showing parallel, perpendicular, cross-peak isolated, and magic-angle schemes." />
  <figcaption>Absorptive 2DES spectra computed directly from the <code>PC_3LVS_2DES_simulation.m</code> equations at <code>T_w = 0.1 ps</code> and dipole angle <code>θ_αβ = 90°</code>. Each panel is normalized to its own maximum <code>|S|</code> so the weak cross-peak features isolated in <code>S_CP</code> are clearly visible. Verified anisotropies match theory: diagonal <code>r = +0.400</code>, cross-peak <code>r = −0.200</code>, with exact diagonal weight cancellation in <code>S_CP</code>.</figcaption>
</figure>

## Key Simulation Parameters

- **`ω_eg` and `ω_ef` (`15000`, `16000 cm⁻¹`):** Central transition frequencies for the two excited states (`|e⟩`, `|f⟩`) relative to the common ground state `|g⟩`, setting the diagonal peak positions.
- **`θ_αβ` (`90°`):** Relative angle between transition dipoles `μ_e` and `μ_f`. An orthogonal pair gives `P₂(cos θ) = −0.5`, which produces the `1/5`, `1/15`, and `2/15` orientational weights used in `S_CP`.
- **`T_w` (`0.1 ps`):** Population waiting time between excitation (`ω₁`) and detection (`ω₃`), capturing short-time correlation before long-time population decay or rotational diffusion.
- **`Δ²` (`400`, `50 ps⁻²`):** Frequency-fluctuation variance controlling diagonal linewidth (`Δ_auto²`) and initial cross-peak correlation (`Δ_cross²`).
- **`γ` (`2`, `4 ps⁻¹`):** Bath correlation decay rate controlling how quickly transitions lose memory of their initial frequency (spectral diffusion).

## Key Findings

- In raw 2D spectra, strong diagonal peaks obscure weaker cross-peak features. Applying `S_CP` cancels the diagonal background and exposes coupling and population-transfer signatures.
- Magic-angle (`S_MA`) spectra can be recovered directly from simultaneous parallel/perpendicular acquisition.
- This polarization-resolved approach provides a route to resolving overlapping degenerate `Q_x`/`Q_y` peaks in analogous systems such as **ZnPc**.

## Presentation

- Presented at the **DISCOVER URECA Poster Exhibition** and the **2026 URECA / Odyssey Research Programme Poster Competition**, Nanyang Technological University (Aug 2026).

## Selected References

- Hamm, P. & Zanni, M. *Concepts and Methods of 2D Infrared Spectroscopy*, Cambridge University Press (2011).
- Prasad, S. et al. *J. Chem. Phys.* **2026**, 164, 024202.
- Nguyen, H. L. et al. *ChemPhysChem* **2026**, 27, e202500903.
- Jena, S. et al. *J. Phys. Chem. B* **2023**, 127, 7339–7352.
