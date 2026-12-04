import pytest

from cardio import FEATURES, load_bundle, predict_class, validate_measurements


def example():
    return dict(zip(FEATURES, [50, 1, 170, 70, 120, 80, 1, 1, 0, 0, 1]))


def test_valid_input_and_prediction():
    values = example()
    validate_measurements(values)
    assert predict_class(values) in (0, 1)


@pytest.mark.parametrize("field", FEATURES)
def test_missing_field_rejected(field):
    values = example()
    del values[field]
    with pytest.raises(ValueError, match="Missing measurements"):
        validate_measurements(values)


def test_inconsistent_blood_pressure_rejected():
    values = example(); values["ap_hi"] = 79
    with pytest.raises(ValueError, match="Systolic pressure"):
        validate_measurements(values)


def test_out_of_range_and_wrong_category_rejected():
    values = example(); values["cholesterol"] = 4
    with pytest.raises(ValueError, match="cholesterol"):
        validate_measurements(values)
    values = example(); values["height"] = 500
    with pytest.raises(ValueError, match="height"):
        validate_measurements(values)


def test_bundle_feature_order_matches_ui_contract():
    assert load_bundle()["features"] == FEATURES
