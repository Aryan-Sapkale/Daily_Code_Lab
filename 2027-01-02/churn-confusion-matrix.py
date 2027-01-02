"""AI-assisted practice: evaluate synthetic churn predictions.
Run: python 2027-01-02/churn-confusion-matrix.py
Install if needed: python -m pip install numpy scikit-learn
Goal: understand true/false positives, precision, recall and threshold trade-offs.
These are demo probabilities, not predictions from a trained model.
Exercise: try 0.3 and 0.7 as thresholds and compare how many churners you catch.
"""
import numpy as np
from sklearn.metrics import confusion_matrix, precision_score, recall_score


def evaluate(y_true, probabilities, threshold=0.5):
    # >= means a probability exactly equal to the threshold is positive.
    y_pred = (np.asarray(probabilities) >= threshold).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_true, y_pred, labels=[0, 1]).ravel()
    return {
        "true_negative": int(tn), "false_positive": int(fp),
        "false_negative": int(fn), "true_positive": int(tp),
        "precision": float(precision_score(y_true, y_pred, zero_division=0)),
        "recall": float(recall_score(y_true, y_pred, zero_division=0)),
    }


if __name__ == "__main__":
    actual = [0, 0, 1, 1, 0, 1]
    predicted_probability = [0.1, 0.6, 0.8, 0.4, 0.2, 0.9]
    metrics = evaluate(actual, predicted_probability)
    assert metrics["true_negative"] == 2
    assert metrics["false_positive"] == 1
    assert metrics["false_negative"] == 1
    assert metrics["true_positive"] == 2
    assert np.isclose(metrics["precision"], 2 / 3)
    assert np.isclose(metrics["recall"], 2 / 3)
    assert evaluate([0, 1], [0.1, 0.2])["precision"] == 0
    for threshold in (0.3, 0.5, 0.7):
        print(f"Threshold {threshold}: {evaluate(actual, predicted_probability, threshold)}")
    print("All classification metric checks passed.")
