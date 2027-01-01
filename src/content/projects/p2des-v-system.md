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

This project uses a MATLAB simulation to model polarization-resolved two-dimensional electronic spectroscopy (**P-2DES**) for a three-level **"V" system** ($|G\rangle$, $|X\rangle$, $|Y\rangle$) based on metal-free phthalocyanine (**$\mathrm{H_2Pc}$**), whose $Q_x$ and $Q_y$ transition dipoles are fixed in the molecular frame and orthogonal ($\theta_{\alpha\beta} = 90^\circ$).

## Polarization Schemes & Orientational Scaling

By splitting the heterodyne-detected probe pulse into parallel ($S_\parallel = \langle ZZZZ \rangle$) and perpendicular ($S_\perp = \langle ZZXX \rangle$) components simultaneously, both signals can be linearly combined to selectively isolate or suppress spectral contributions:

| Peak Type | $S_\parallel = \langle ZZZZ \rangle$ | $S_\perp = \langle ZZXX \rangle$ |
| :--- | ---: | ---: |
| Diagonal Peaks (DP) | $\tfrac{1}{5}$ | $\tfrac{1}{15}$ |
| Cross Peaks (CP, $\theta_{\alpha\beta} = 90^\circ$) | $\tfrac{1}{15}$ | $\tfrac{2}{15}$ |

Key linear combinations:

- **Cross-peak isolation:** $S_{\mathrm{CP}} = -S_\parallel + 3 S_\perp$
- **Diagonal-peak isolation:** $S_{\mathrm{DP}} = 2 S_\parallel - S_\perp$
- **Magic-angle reconstruction:** $S_{\mathrm{MA}} = S_\parallel + 2 S_\perp$ *(reconstructed without physically setting pump–probe polarization to $\theta \approx 54.7^\circ$)*

## Third-Order Response Simulation

- Computed third-order nonlinear optical response functions under the **second-order cumulant approximation**, using frequency fluctuation correlation functions $C_{\beta\alpha}(t) = \langle \delta\omega_{\beta G}(t)\,\delta\omega_{\alpha G}(0) \rangle$ and line shape functions $g_{\beta\alpha}(t)$.
- Summed stimulated emission (SE) and ground-state bleach (GSB) pathways (diagonal pathways $R_{1\text{–}4}^{(XX)}$ and cross-peak pathways $R_{1\text{–}2}^{(YX)}$) and applied 2D Fourier transforms to produce frequency–frequency maps $S(\omega_1, T_w, \omega_3)$.
- Simulated experimental-style MATLAB spectra at waiting time $T_w = 0.1\ \mathrm{ps}$ across all five schemes ($S_\parallel$, $S_\perp$, $S_{\mathrm{CP}}$, $S_{\mathrm{DP}}$, $S_{\mathrm{MA}}$).

<figure>
  <img src="/figures/p2des-3lvs-schemes.svg" alt="Simulated 2x2 polarization-resolved 2DES absorptive spectra for a three-level V-system at waiting time Tw = 0.1 ps showing parallel, perpendicular, cross-peak isolated, and magic-angle schemes." />
  <figcaption>Absorptive 2DES spectra computed directly from the <code>PC_3LVS_2DES_simulation.m</code> equations at <i>T</i><sub>w</sub> = 0.1 ps and dipole angle <i>θ</i><sub>αβ</sub> = 90°. Each panel is normalized to its own maximum |<i>S</i>| so the weak cross-peak features isolated in <i>S</i><sub>CP</sub> are clearly visible. Verified anisotropies match theory: diagonal <i>r</i> = +0.400, cross-peak <i>r</i> = −0.200, with exact diagonal weight cancellation in <i>S</i><sub>CP</sub>.</figcaption>
</figure>

## Key Simulation Parameters

- **$\omega_{eg}$ and $\omega_{ef}$ ($15000$, $16000\ \mathrm{cm}^{-1}$):** Central transition frequencies for the two excited states ($|e\rangle$, $|f\rangle$) relative to the common ground state $|g\rangle$, setting the diagonal peak positions.
- **$\theta_{\alpha\beta}$ ($90^\circ$):** Relative angle between transition dipoles $\mu_e$ and $\mu_f$. An orthogonal pair gives $P_2(\cos\theta) = -0.5$, which produces the $\tfrac{1}{5}$, $\tfrac{1}{15}$, and $\tfrac{2}{15}$ orientational weights used in $S_{\mathrm{CP}}$.
- **$T_w$ ($0.1\ \mathrm{ps}$):** Population waiting time between excitation ($\omega_1$) and detection ($\omega_3$), capturing short-time correlation before long-time population decay or rotational diffusion.
- **$\Delta^2$ ($400$, $50\ \mathrm{ps}^{-2}$):** Frequency-fluctuation variance controlling diagonal linewidth ($\Delta_{\mathrm{auto}}^2$) and initial cross-peak correlation ($\Delta_{\mathrm{cross}}^2$).
- **$\gamma$ ($2$, $4\ \mathrm{ps}^{-1}$):** Bath correlation decay rate controlling how quickly transitions lose memory of their initial frequency (spectral diffusion).

## Key Findings

- In raw 2D spectra, strong diagonal peaks obscure weaker cross-peak features. Applying $S_{\mathrm{CP}}$ cancels the diagonal background and exposes coupling and population-transfer signatures.
- Magic-angle ($S_{\mathrm{MA}}$) spectra can be recovered directly from simultaneous parallel/perpendicular acquisition.
- This polarization-resolved approach provides a route to resolving overlapping degenerate $Q_x$/$Q_y$ peaks in analogous systems such as **ZnPc**.

## Presentation

- Presented at the **DISCOVER URECA Poster Exhibition** and the **2026 URECA / Odyssey Research Programme Poster Competition**, Nanyang Technological University (Aug 2026).

## Selected References

- Hamm, P. & Zanni, M. *Concepts and Methods of 2D Infrared Spectroscopy*, Cambridge University Press (2011).
- Prasad, S. et al. *J. Chem. Phys.* **2026**, 164, 024202.
- Nguyen, H. L. et al. *ChemPhysChem* **2026**, 27, e202500903.
- Jena, S. et al. *J. Phys. Chem. B* **2023**, 127, 7339–7352.
