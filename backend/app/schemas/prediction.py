from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator


class AssessmentRequest(BaseModel):
    model_config = ConfigDict(extra="forbid", strict=True)

    age: int = Field(strict=True, ge=18, le=100, description="Age in years")
    gender: Literal["female", "male"]
    height_cm: int = Field(strict=True, ge=120, le=220)
    weight_kg: float = Field(strict=True, ge=30, le=200)
    systolic_mmhg: int = Field(strict=True, ge=70, le=250)
    diastolic_mmhg: int = Field(strict=True, ge=40, le=200)
    cholesterol: Literal["normal", "above_normal", "well_above_normal"]
    glucose: Literal["normal", "above_normal", "well_above_normal"]
    smoking: bool
    alcohol_consumption: bool
    physically_active: bool

    @model_validator(mode="after")
    def validate_pressure_relationship(self):
        if self.systolic_mmhg <= self.diastolic_mmhg:
            raise ValueError("Systolic pressure must be greater than diastolic pressure.")
        return self

    def to_model_values(self) -> dict:
        levels = {"normal": 1, "above_normal": 2, "well_above_normal": 3}
        return {
            "age": self.age,
            "gender": 1 if self.gender == "female" else 2,
            "height": self.height_cm,
            "weight": self.weight_kg,
            "ap_hi": self.systolic_mmhg,
            "ap_lo": self.diastolic_mmhg,
            "cholesterol": levels[self.cholesterol],
            "gluc": levels[self.glucose],
            "smoke": int(self.smoking),
            "alco": int(self.alcohol_consumption),
            "active": int(self.physically_active),
        }


class PredictionProbabilities(BaseModel):
    no_disease: float = Field(ge=0, le=1)
    disease: float = Field(ge=0, le=1)

    @model_validator(mode="after")
    def probabilities_sum_to_one(self):
        if abs(self.no_disease + self.disease - 1.0) > 1e-6:
            raise ValueError("Class probabilities must sum to one.")
        return self


class PredictionResponse(BaseModel):
    prediction: Literal[0, 1]
    label: Literal["dataset_class_0", "dataset_class_1"]
    probabilities: PredictionProbabilities
    model_name: str
    disclaimer: str


class ModelInfoResponse(BaseModel):
    model_name: str
    artifact_version: int
    feature_count: int
    features: list[str]
    target: str
    age_unit: str
    test_metrics: dict[str, float]
    test_samples: int
    intended_use: str
    clinical_status: str
