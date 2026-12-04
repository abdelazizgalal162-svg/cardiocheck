# Dataset source and local setup

The original notebook identifies the source as the [Cardiovascular Disease Dataset by `sulianova` on Kaggle](https://www.kaggle.com/datasets/sulianova/cardiovascular-disease-dataset). The Kaggle listing did not expose readable license information in this review, and a metadata index reports the license as unknown. This project therefore does not redistribute the row-level CSV. This is a cautious publication choice based on missing verifiable terms, not a legal conclusion that reuse is prohibited.

## Provide the file locally

1. Obtain `cardio_train.csv` through the original Kaggle listing, subject to its current access and terms.
2. Place it at `data/cardio_train.csv` in the project root. Keep the original semicolon-separated format.
3. Alternatively, set `CARDIO_DATA` to the local file path before running `python train_model.py`.

The saved inference artifact at `artifacts/cardio_pipeline.joblib` is included in the project. Running the website and its backend inference does not require the raw CSV. The notebook is preserved unchanged; in Colab, upload the file to the path it expects (`/content/cardio_train.csv`) or adjust the notebook's local path in your own working copy.
