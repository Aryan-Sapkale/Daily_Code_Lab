"""AI-assisted practice: reconcile synthetic inventory against a stock count.
Run: python 2027-01-02/inventory-reconciliation.py
Install if needed: python -m pip install pandas
Goal: use merge(), fillna(), and vectorized calculations in a BI workflow.
Exercise: extend this example with a warehouse column and reconcile by SKU + warehouse.
"""
import pandas as pd


def reconcile(expected, counted):
    # Each SKU has one row per source; validate catches accidental duplicates.
    joined = expected.merge(counted, on="sku", how="outer", indicator=True,
                            validate="one_to_one")
    # Flag absent records before filling missing quantities.
    joined["source_status"] = joined["_merge"].map({
        "left_only": "missing_count", "right_only": "unlisted_item", "both": "matched"
    }).astype(str)
    for col in ("expected_qty", "counted_qty"):
        joined[col] = joined[col].fillna(0).astype(int)
    joined["difference"] = joined["counted_qty"] - joined["expected_qty"]
    return joined.drop(columns="_merge").sort_values("sku").reset_index(drop=True)


if __name__ == "__main__":
    expected = pd.DataFrame({"sku": ["A1", "B2", "C3"], "expected_qty": [10, 6, 4]})
    counted = pd.DataFrame({"sku": ["A1", "B2", "D4"], "counted_qty": [8, 6, 3]})
    result = reconcile(expected, counted)
    # The stock for C3 was not counted; D4 was not listed in the system.
    assert result["difference"].tolist() == [-2, 0, -4, 3]
    assert result["source_status"].tolist() == [
        "matched", "matched", "missing_count", "unlisted_item"
    ]
    assert result["difference"].sum() == -3
    print(result.to_string(index=False))
    print("All reconciliation checks passed.")
