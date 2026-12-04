# Limitations and responsible use

- **Dataset:** A single public dataset does not establish representativeness, contemporary clinical relevance, or transportability. Available provenance and collection context are limited.
- **Labels:** The target is a cross-sectional dataset label, not an adjudicated diagnosis and not a future event.
- **Selection:** Broad plausibility bounds remove records; unusual but valid clinical values can fall outside those bounds. Cleaning may change the population represented.
- **Bias:** No sufficient demographic, geographic, or subgroup evidence is available to establish fairness. The source categories are coarse and may not represent people well.
- **Generalization:** A random internal holdout does not equal external or prospective validation.
- **Threshold:** The default estimator threshold is not selected for clinical sensitivity or specificity tradeoffs.
- **Calibration:** The interface displays the saved estimator's class probabilities because they are available from `predict_proba()`. They have not been clinically calibrated or given individual-risk meaning and must not be treated as personal cardiovascular risk.
- **Privacy:** The app does not persist submitted rows by design, but deployment infrastructure may record operational logs. Do not enter identifying or real patient information.
- **Safety:** Do not use for diagnosis, reassurance, treatment, medication, or individual risk decisions. Seek qualified health advice for health concerns.
