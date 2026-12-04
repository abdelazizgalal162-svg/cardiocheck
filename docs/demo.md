# Demo walkthrough

## Run the local application

Start the FastAPI service and Next.js website using the steps in the root README. Confirm the API health endpoint reports `model_loaded: true` before beginning.

## Walkthrough

1. Open the homepage and explain that CardioCheck demonstrates a fixed dataset classifier.
2. Visit **Methodology** to review the source data, internal holdout metrics, and limitations.
3. Open **Assessment** and enter a hypothetical example: age 50, female category, 170 cm, 70 kg, 120/80 mmHg, normal cholesterol and glucose, no smoking, no alcohol, and active.
4. Review the submitted fields and the returned dataset class label. Avoid interpreting it as a diagnosis, personal risk estimate, or forecast.
5. Enter systolic 75 and diastolic 80 to demonstrate the form's relationship check; the API also rejects this relationship independently.
6. End with the data source, limited external validity, and responsible-use guidance.

Do not use real patient or identifying data in a demonstration.

## Screenshots

Genuine screenshots from the running application are saved in `docs/screenshots/`. They include Landing, Assessment, and Results at desktop and mobile viewports. The mobile screenshots use a 400 × 642 responsive browser viewport. The example in the Results captures was submitted through the real local API and saved model. No mockup is presented as evidence.
