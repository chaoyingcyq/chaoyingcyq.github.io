---
title: '2DES Simulation of Chlorophyll a / b Excitation Energy Transfer'
summary: 'MATLAB simulation (URECA CCEB25093) of time-resolved 2D electronic spectra and excitation energy transfer kinetics between Chlorophyll a and Chlorophyll b.'
year: 2026
role: 'NTU URECA Programme (CCEB25093)'
status: 'Research'
tags: ['Physical Chemistry', '2DES', 'Kinetics', 'MATLAB']
featured: true
order: 2
accent: '#35A6E0'
---

## Motivation

Light-harvesting complexes (LHCs) capture solar energy and transfer excitation across molecular networks with near-unity quantum efficiency on ultrafast timescales. Understanding these transient dynamics requires high-resolution, time-resolved techniques such as **Two-Dimensional Electronic Spectroscopy (2DES)**, which correlates excitation and detection frequencies via Fourier transformation.

This **URECA** project (`CCEB25093`) at Nanyang Technological University uses MATLAB to simulate excitation energy transfer kinetics in a coupled **Chlorophyll a / b** system.

## Computational Workflow

1. **Define parameters:** transition energies and forward/backward transfer rates for a coupled two-state model (`A ⇌ B`).
2. **Diagonalize the kinetic rate matrix** `R = [−k_AB, k_BA; k_AB, −k_BA]` to compute analytical population propagation `p(t) = X exp(Λt) X⁻¹ p(0)`.
3. **Simulate pump–probe signal:** compute waiting-time evolution and time-domain interferograms across coherence time `τ` and population time `T`.
4. **2D Fourier transform:** map `S(τ, T, ω_t)` into frequency–frequency correlation plots `S(ω_τ, T, ω_t)` to track diagonal peak decay and cross-peak growth.

## Key Insights & Results

- Generated simulated **2D correlation maps of Chlorophyll a and b** across population waiting times from **`T = 0.0 ps` to `0.5 ps`**.
- Reproduced qualitative energy transfer between Chlorophyll a and b in a simplified two-site model.

<figure>
  <img src="/figures/chl-ab-kinetics.svg" alt="Two-state Chlorophyll a and b 2DES maps at waiting times T = 0.0, 0.2, and 0.5 ps alongside analytical population transfer kinetics curves." />
  <figcaption>Top: illustrative two-state 2DES correlation maps generated from the analytical propagator <code>P(T) = X exp(ΛT) X⁻¹</code> at <code>T = 0.0, 0.2, and 0.5 ps</code> (homogeneous Lorentzian linewidth <code>γ = 80 cm⁻¹</code>, downhill rate <code>k(b→a) = 2.00 ps⁻¹</code>, detailed-balance uphill rate <code>k(a→b) = 0.23 ps⁻¹</code> at 300 K). As <code>T</code> increases, the <code>Chl b</code> diagonal peak decays while the downhill <code>b → a</code> cross peak grows. Bottom: analytical population curves for initial <code>Chl b</code> excitation.</figcaption>
</figure>

## Key Model Parameters

- **`k_BA` and `k_AB` (`2.00`, `0.23 ps⁻¹`):** Downhill (`Chl b → Chl a`) and uphill (`Chl a → Chl b`) transfer rates in the kinetic rate matrix `R`, linked by detailed balance at `300 K`.
- **Coherence time `τ` and waiting time `T`:** `τ` sets the excitation axis (`ω_τ`) after Fourier transformation, while `T` steps the population evolution that drives diagonal decay and cross-peak growth.

## Limitations & Future Work

- **Current limitations:** Does not yet capture spectral diffusion (frequency–frequency correlation loss) or realistic homogeneous and inhomogeneous line-broadening profiles.
- **Next steps:** Incorporate statistical ensemble averaging and **stochastic Liouville equations** to model dissipative bath environments and Brownian fluctuations.

## Selected References

- Gelzinis, A.; Augulis, R.; Butkus, V.; Robert, B.; Valkunas, L. *Biochim. Biophys. Acta, Bioenerget.* **2019**, 1860 (4), 271–285.
- Mukamel, S. *Principles of Nonlinear Optical Spectroscopy*, Oxford University Press (1995).
