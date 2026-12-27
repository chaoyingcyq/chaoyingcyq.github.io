---
title: 'Explainable Toxicity Prediction on Tox21: GNN vs. LightGBM'
summary: 'Benchmarking a graph convolutional network (Integrated Gradients) against ECFP4 + LightGBM (Tree-SHAP) on Tox21 SR-p53 to test whether explanation methods agree with each other and with known toxicophore chemistry.'
year: 2026
dateLabel: 'Oct 2026'
role: 'CM4044 Module Project (3-Person Team)'
status: 'Coursework'
tags: ['Coursework', 'PyTorch', 'GNN', 'LightGBM', 'SHAP']
featured: false
order: 3
accent: '#B45309'
---

## Overview

Completed as a 3-person team project for **CM4044 Mini Project 2 (MP2-15)**, this study asks a central question in interpretable molecular modeling: *do post-hoc explanation methods agree with each other, and with known toxicophore chemistry, on the Tox21 SR-p53 stress-response assay?*

We compared two models on the same curated dataset and scaffold split:

- **Baseline:** 2048-bit ECFP4 fingerprints with **LightGBM**, explained via **Tree-SHAP** (mapped from active fingerprint bits back to center atoms).
- **Graph Model:** A 3-layer **Graph Convolutional Network (`ToxicityGNN`)** in PyTorch Geometric, explained via **64-step Integrated Gradients (IG)** on the predicted logit.

## My Contribution

- Evaluated the practical utility of **SHAP vs. Integrated Gradients** outputs, inter-method rank correlation, and the chemical validity of counterfactual edits.
- Formulated **deployment trade-offs** between LightGBM and GCN models for virtual screening workflows.
- Co-drafted initial Python analysis and post-hoc visualization scripts.
- Derived chemical insights from model evaluation metrics and SMARTS structural-alert recall tables.
- Co-authored the final presentation slide deck.

## Dataset & Experimental Setup

- **Source & Curation:** Filtered `7,831` raw MoleculeNet Tox21 rows down to **`6,161` curated molecules** (`357` actives, **`5.79%`** positive rate) using RDKit salt stripping, parent standardization, tautomer canonicalization, removal of **`288` PAINS** matches, and InChIKey deduplication (including removing conflicting labels).
- **Scaffold Split (`SEED = 42`):** Murcko scaffold split yielding **`4,456` fit / `473` val / `1,232` test** molecules. The `1,508` acyclic molecules (empty Murcko scaffold) were grouped by molecular formula so they distributed across splits instead of collapsing into a single partition.
- **Model Configurations:**
  - **LightGBM (`LGBMClassifier`):** 8-point validation grid search with balanced class weights; best setting `learning_rate = 0.07`, `n_estimators = 400`, `num_leaves = 31`.
  - **GCN (`ToxicityGNN`, `12,545` parameters):** 3 `GCNConv` layers (`32 → 64 → 64 → 64`) over undirected molecular graphs with 32-dimensional atom node features (element symbol, degree, formal charge, hybridization, aromaticity, and total hydrogens), global mean pooling, `BCEWithLogitsLoss(pos_weight = 16.54)`, Adam (`lr = 1e-3`, `weight_decay = 1e-4`), and early stopping on validation PR-AUC (best checkpoint at epoch `45`).

## Predictive Performance

Accuracy and balanced accuracy were omitted intentionally because of the `5.79%` active rate. MCC and F1 are reported at probability threshold `0.5`.

| Model | Val PR-AUC | Test ROC-AUC | Test PR-AUC | Test MCC | Test F1 |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **ECFP4 + LightGBM** | `0.4211` | `0.7809` | `0.3343` | `0.3174` | `0.3248` |
| **GCN (`ToxicityGNN`)** | `0.2978` | `0.8042` | `0.2275` | `0.2410` | `0.2394` |

**Virtual screening trade-off:** LightGBM achieved stronger precision-recall (`PR-AUC 0.3343` vs. `0.2275`), MCC, and F1 on sparse positives, making it more practical for prioritizing top-ranked hits under tight screening budgets. The GCN achieved slightly higher overall ranking separation (`ROC-AUC 0.8042` vs. `0.7809`), illustrating why threshold-independent ROC-AUC alone can obscure performance on imbalanced assays.

## Explainability & Chemical Validity Findings

Post-hoc analyses were evaluated on **`100` test molecules** (`10` actives, each with at least `3` atoms), comparing both attribution methods in logit/log-odds space.

- **Low Inter-Method Agreement:** Mean signed Spearman rank correlation between Tree-SHAP and Integrated Gradients was **`0.1247`**, and mean unsigned (`|score|`) correlation was **`-0.0344`**. The two methods did not reliably highlight the same atoms.
- **SMARTS Toxicophore Alignment (`8` alerts, `26` molecules, top `20%` attributed atoms):**
  - **GNN + IG:** Mean recall **`0.360`** vs. random **`0.239`** (precision `0.341` vs. `0.284`), performing strongest on **aromatic amines** (`0.917`, `n = 6`), **nitro groups** (`0.500`, `n = 4`), and **epoxides** (`0.500`, `n = 2`).
  - **LightGBM + SHAP:** Mean recall **`0.272`** vs. random **`0.232`** (precision `0.322` vs. `0.277`), performing strongest on **alkyl halides** (`0.396`, `n = 4`).
- **Deletion Faithfulness (mean `|ΔP(toxic)|` AUC across `11` deletion fractions):**
  - **GNN + IG:** **`0.2708`** vs. random atom deletion **`0.1877`** (clearer faithfulness gap).
  - **LightGBM + SHAP:** **`0.0589`** vs. random bit deletion **`0.0482`** (smaller gap).
- **Counterfactual Edit Validity (`5` true actives with `gnn_prob ≥ 0.5`):** Single-step heuristic edits flipped GNN predictions below `0.5` via heteroatom-to-carbon replacements (`S`, `O`, `F`, or `N` to `C`), including dropping one predicted probability from `0.7122` to `0.1169`. However, **`0` of `5`** edits touched any of the `8` SMARTS structural alerts, underscoring the gap between naive graph perturbations and chemically realistic medicinal-chemistry modifications.
