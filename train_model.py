"""Reproducible CardioCheck benchmark; source CSV remains untouched."""
from __future__ import annotations

import json
import time
from pathlib import Path

import joblib
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.ensemble import ExtraTreesClassifier, GradientBoostingClassifier, HistGradientBoostingClassifier, RandomForestClassifier
from sklearn.impute import SimpleImputer
from sklearn.inspection import permutation_importance
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (accuracy_score, classification_report, ConfusionMatrixDisplay,
                             confusion_matrix, f1_score, precision_score, recall_score,
                             roc_auc_score, RocCurveDisplay)
from sklearn.model_selection import RandomizedSearchCV, StratifiedKFold, cross_validate, train_test_split
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import LinearSVC
from sklearn.tree import DecisionTreeClassifier

ROOT = Path(__file__).resolve().parent
SOURCE = Path(__import__("os").environ.get("CARDIO_DATA", ROOT / "data" / "cardio_train.csv"))
ARTIFACTS = ROOT / "artifacts"
ARTIFACTS.mkdir(exist_ok=True)
SEED = 42
FEATURES = ["age", "gender", "height", "weight", "ap_hi", "ap_lo", "cholesterol", "gluc", "smoke", "alco", "active"]


def load_clean_data(path: Path) -> tuple[pd.DataFrame, pd.Series, dict]:
    df = pd.read_csv(path, sep=";")
    required = set(FEATURES + ["cardio"])
    if not required.issubset(df.columns):
        raise ValueError(f"Missing required columns: {sorted(required - set(df.columns))}")
    audit = {"input_rows": len(df), "missing_cells": int(df.isna().sum().sum()),
             "exact_duplicate_rows_including_id": int(df.duplicated().sum()),
             "exact_duplicate_rows_excluding_id": int(df.drop(columns="id", errors="ignore").duplicated().sum()),
             "target_counts_before_cleaning": {str(k): int(v) for k, v in df.cardio.value_counts().sort_index().items()}}
    if audit["missing_cells"]:
        raise ValueError("Unexpected missing values; investigate before training.")
    # Remove records outside broad source plausibility checks; preserve all other rows.
    valid = (df.ap_hi.between(70, 250) & df.ap_lo.between(40, 200) &
             df.height.between(120, 220) & df.weight.between(30, 200) & (df.ap_hi > df.ap_lo))
    audit["removed_implausible_rows"] = int((~valid).sum())
    data = df.loc[valid, FEATURES + ["cardio"]].copy()
    duplicate_count = int(data.duplicated(subset=FEATURES + ["cardio"]).sum())
    data = data.drop_duplicates(subset=FEATURES + ["cardio"], keep="first").copy()
    audit["removed_exact_duplicate_profiles"] = duplicate_count
    # Dataset age is stored in days; convert to years to match the user-facing input contract.
    data["age"] = (data["age"] / 365.25).round(1)
    if data.cardio.nunique() != 2:
        raise ValueError("Expected both target classes.")
    audit["training_rows"] = len(data)
    audit["target_counts_after_cleaning"] = {str(k): int(v) for k, v in data.cardio.value_counts().sort_index().items()}
    audit["cleaning_rule"] = "Broad plausibility bounds from the supplied notebook; no outlier trimming beyond these rules."
    return data[FEATURES], data.cardio.astype(int), audit


def main() -> None:
    X, y, audit = load_clean_data(SOURCE)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, stratify=y, random_state=SEED
    )
    # Every learned transform is inside the CV pipeline, so each fold fits its own scaler.
    candidates = {
        "Logistic Regression": LogisticRegression(max_iter=1500, random_state=SEED),
        "Decision Tree": DecisionTreeClassifier(min_samples_leaf=20, class_weight="balanced", random_state=SEED),
        "Random Forest": RandomForestClassifier(n_estimators=140, min_samples_leaf=3, n_jobs=-1, random_state=SEED),
        "Extra Trees": ExtraTreesClassifier(n_estimators=140, min_samples_leaf=3, n_jobs=-1, random_state=SEED),
        "Linear SVM": LinearSVC(C=0.5, dual="auto", random_state=SEED),
        "K-Nearest Neighbors": KNeighborsClassifier(n_neighbors=21, weights="distance", n_jobs=-1),
        "Gaussian Naive Bayes": GaussianNB(),
        "Gradient Boosting": GradientBoostingClassifier(n_estimators=90, learning_rate=0.08, max_depth=2, random_state=SEED),
        "HistGradientBoosting": HistGradientBoostingClassifier(max_iter=120, learning_rate=0.08, l2_regularization=1.0, random_state=SEED),
    }
    cv = StratifiedKFold(n_splits=3, shuffle=True, random_state=SEED)
    scoring = {"accuracy": "accuracy", "precision": "precision", "recall": "recall", "f1": "f1", "roc_auc": "roc_auc"}
    rows = []
    fitted = {}
    for name, estimator in candidates.items():
        print(f"Benchmarking {name}...", flush=True)
        pipeline = make_pipeline(SimpleImputer(strategy="median"), StandardScaler(), estimator)
        started = time.time()
        scores = cross_validate(pipeline, X_train, y_train, cv=cv, scoring=scoring, n_jobs=1, return_train_score=True)
        fitted[name] = pipeline
        row = {"model": name}
        for metric in scoring:
            row[f"cv_{metric}_mean"] = float(scores[f"test_{metric}"].mean())
            row[f"cv_{metric}_std"] = float(scores[f"test_{metric}"].std())
            row[f"train_{metric}_mean"] = float(scores[f"train_{metric}"].mean())
        row["cv_seconds"] = round(time.time() - started, 1)
        rows.append(row)
        print(f"  CV ROC-AUC={row['cv_roc_auc_mean']:.4f} ± {row['cv_roc_auc_std']:.4f}; F1={row['cv_f1_mean']:.4f}", flush=True)

    results = pd.DataFrame(rows).sort_values(["cv_roc_auc_mean", "cv_f1_mean"], ascending=False)
    # Bounded randomized search on the leading boosting candidate; test data remains sealed.
    tune_base = make_pipeline(SimpleImputer(strategy="median"), StandardScaler(),
                              HistGradientBoostingClassifier(random_state=SEED))
    search = RandomizedSearchCV(
        tune_base,
        {"histgradientboostingclassifier__max_iter": [80, 120, 180],
         "histgradientboostingclassifier__learning_rate": [0.05, 0.08, 0.12],
         "histgradientboostingclassifier__max_leaf_nodes": [15, 31],
         "histgradientboostingclassifier__l2_regularization": [0.0, 1.0, 3.0]},
        n_iter=6, scoring=scoring, refit="roc_auc", cv=cv, random_state=SEED, n_jobs=1, return_train_score=True,
    )
    print("Tuning HistGradientBoosting (6 randomized settings)...", flush=True)
    search.fit(X_train, y_train)
    tuned_idx = int(search.best_index_)
    tuned_row = {"model": "HistGradientBoosting (tuned)"}
    for metric in scoring:
        tuned_row[f"cv_{metric}_mean"] = float(search.cv_results_[f"mean_test_{metric}"][tuned_idx])
        tuned_row[f"cv_{metric}_std"] = float(search.cv_results_[f"std_test_{metric}"][tuned_idx])
        tuned_row[f"train_{metric}_mean"] = float(search.cv_results_[f"mean_train_{metric}"][tuned_idx])
    tuned_row["cv_seconds"] = None
    rows.append(tuned_row)
    results = pd.DataFrame(rows).sort_values(["cv_roc_auc_mean", "cv_f1_mean"], ascending=False)
    results.to_csv(ARTIFACTS / "model_comparison.csv", index=False)
    chosen_name = str(results.iloc[0].model)
    final_pipeline = search.best_estimator_ if chosen_name.endswith("(tuned)") else fitted[chosen_name]
    # Training-only engineering experiment. The untouched test partition remains out of scope.
    bmi_train = X_train.copy()
    bmi_train["bmi"] = bmi_train.weight / (bmi_train.height / 100.0) ** 2
    bmi_base_model = (search.best_estimator_.steps[-1][1] if chosen_name.endswith("(tuned)") else candidates[chosen_name])
    bmi_scores = cross_validate(make_pipeline(SimpleImputer(strategy="median"), StandardScaler(), bmi_base_model),
                                bmi_train, y_train, cv=cv, scoring={"roc_auc": "roc_auc", "f1": "f1"}, n_jobs=1)
    (ARTIFACTS / "feature_experiment.json").write_text(json.dumps({
        "selected_model": chosen_name,
        "baseline_cv_roc_auc_mean": float(results.iloc[0].cv_roc_auc_mean),
        "bmi_added_cv_roc_auc_mean": float(bmi_scores["test_roc_auc"].mean()),
        "baseline_cv_f1_mean": float(results.iloc[0].cv_f1_mean),
        "bmi_added_cv_f1_mean": float(bmi_scores["test_f1"].mean()),
        "decision": "BMI was evaluated using training folds only; the primary model selection and holdout test remain based on the original features."
    }, indent=2), encoding="utf-8")
    final_pipeline.fit(X_train, y_train)
    pred = final_pipeline.predict(X_test)
    score = final_pipeline.predict_proba(X_test)[:, 1] if hasattr(final_pipeline, "predict_proba") else final_pipeline.decision_function(X_test)
    final_metrics = {
        "selected_model": chosen_name, "selection_rule": "Highest mean 3-fold training ROC-AUC; F1 breaks ties.",
        "test_accuracy": float(accuracy_score(y_test, pred)), "test_precision": float(precision_score(y_test, pred, zero_division=0)),
        "test_recall": float(recall_score(y_test, pred, zero_division=0)), "test_f1": float(f1_score(y_test, pred, zero_division=0)),
        "test_roc_auc": float(roc_auc_score(y_test, score)), "test_confusion_matrix_labels_0_1": confusion_matrix(y_test, pred).tolist(),
        "classification_report": classification_report(y_test, pred, target_names=["class 0", "class 1"], output_dict=True, zero_division=0),
        "seed": SEED, "test_fraction": 0.20, "cv_folds": 3,
    }
    (ARTIFACTS / "data_audit.json").write_text(json.dumps(audit, indent=2), encoding="utf-8")
    (ARTIFACTS / "final_metrics.json").write_text(json.dumps(final_metrics, indent=2), encoding="utf-8")
    joblib.dump({"pipeline": final_pipeline, "features": FEATURES, "model_name": chosen_name,
                 "target": "cardio", "age_unit": "years", "artifact_version": 1}, ARTIFACTS / "cardio_pipeline.joblib")
    # Descriptive, non-causal feature reliance analysis after final model selection.
    importance = permutation_importance(final_pipeline, X_test, y_test, scoring="roc_auc", n_repeats=3,
                                        random_state=SEED, n_jobs=1)
    importance_df = pd.DataFrame({"feature": FEATURES, "mean_roc_auc_decrease": importance.importances_mean,
                                  "std_roc_auc_decrease": importance.importances_std}).sort_values(
                                      "mean_roc_auc_decrease", ascending=False)
    importance_df.to_csv(ARTIFACTS / "permutation_importance.csv", index=False)
    fig, ax = plt.subplots(figsize=(8, 5))
    ordered = importance_df.sort_values("mean_roc_auc_decrease")
    ax.barh(ordered.feature, ordered.mean_roc_auc_decrease, color="#087e83")
    ax.set_xlabel("Decrease in holdout ROC-AUC after permutation")
    ax.set_title("Permutation importance (descriptive, not causal)")
    fig.tight_layout(); fig.savefig(ARTIFACTS / "permutation_importance.png", dpi=160); plt.close(fig)
    fig, ax = plt.subplots(figsize=(6, 5))
    ConfusionMatrixDisplay.from_predictions(y_test, pred, display_labels=["Class 0", "Class 1"], cmap="Blues", ax=ax, colorbar=False)
    ax.set_title("Untouched test set confusion matrix")
    fig.tight_layout(); fig.savefig(ARTIFACTS / "confusion_matrix.png", dpi=160); plt.close(fig)
    fig, ax = plt.subplots(figsize=(7, 5))
    RocCurveDisplay.from_predictions(y_test, score, ax=ax, name=f"{chosen_name} (AUC={final_metrics['test_roc_auc']:.3f})")
    ax.plot([0, 1], [0, 1], "--", color="#64748b"); ax.set_title("Untouched test set ROC curve")
    fig.tight_layout(); fig.savefig(ARTIFACTS / "roc_curve.png", dpi=160); plt.close(fig)
    print(json.dumps({k: final_metrics[k] for k in ["selected_model", "test_accuracy", "test_precision", "test_recall", "test_f1", "test_roc_auc", "test_confusion_matrix_labels_0_1"]}, indent=2))


if __name__ == "__main__":
    main()
