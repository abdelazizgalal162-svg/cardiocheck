# Model card

## Intended use

Educational demonstration of binary classification and evaluation using the public Cardiovascular Disease dataset. Not intended for clinical, diagnostic, screening, treatment, or future-risk use.

## Data and preprocessing

The supplied file has 70,000 rows, 13 columns, no missing cells, and near-balanced target classes. After excluding the unique `id`, 24 exact duplicate profiles (48 rows) are found; repeated rows have matching labels. Broad plausibility checks from the supplied notebook retain systolic pressure 70–250, diastolic pressure 40–200, height 120–220 cm, weight 30–200 kg, and systolic greater than diastolic. After these checks and keeping one copy of each exact repeated profile, 68,591 rows remain. Age is converted from days to years. No additional outlier clipping is applied.

## Model and evaluation

Nine available sklearn models are compared on the training partition with 3-fold stratified CV, followed by a bounded six-setting randomized search of HistGradientBoosting. The tuned model's untouched holdout scores were accuracy 0.7315, precision 0.7470, recall 0.6917, F1 0.7183, and ROC-AUC 0.8006. Full results are in `artifacts/final_metrics.json`; comparison scores are in `artifacts/model_comparison.csv`. Confusion matrix, ROC, and descriptive permutation-importance plots are in `artifacts/`. Permutation importance describes model reliance in this holdout sample and does not imply causation.

Adding BMI produced CV ROC-AUC 0.8011 and F1 0.7216 versus 0.8014 and 0.7214 on the original features. Given the negligible ROC-AUC change, the final feature set remains unchanged. Results are in `artifacts/feature_experiment.json`.

## Outputs

The model returns the source target class (0 or 1) and the saved estimator's `predict_proba()` output, mapped using its `classes_` attribute. Class 0 is “No Disease” and class 1 is “Disease” according to the preserved notebook. These probability outputs are not calibrated or clinically interpreted and must not be presented as an individual risk estimate.

## Caveats

The dataset's cohort, collection process, label definition, and representativeness limit generalization. Feature values and label relationships may encode measurement or sampling artifacts. The model has no external validation, prospective validation, clinical review, or fairness assessment. See [limitations](limitations.md).
