"""CardioCheck educational classifier interface."""
from pathlib import Path

import pandas as pd
import streamlit as st
from cardio import load_bundle, predict_class, validate_measurements

ROOT = Path(__file__).resolve().parents[1]
ARTIFACT = ROOT / "artifacts" / "cardio_pipeline.joblib"
st.set_page_config(page_title="CardioCheck | Health learning", page_icon="♥", layout="wide")

st.markdown("""
<style>

:root { --navy:#102a43; --teal:#087e83; --muted:#526579; --line:#dce6e9; }
.stApp { background:#f4f8f8; color:var(--navy); }
.block-container { max-width:1180px; padding-top:2rem; padding-bottom:3rem; }
html, body, [class*="css"] { font-family:'DM Sans',sans-serif; }
h1,h2,h3 { font-family:'Manrope',sans-serif; color:var(--navy); letter-spacing:-.025em; }
.hero { background:#102a43; border-radius:24px; padding:30px 34px; color:#fff; margin-bottom:20px; }
.hero h1 { color:#fff; font-size:2.5rem; margin:0 0 .25rem; }
.hero p { color:#d4e8e9; margin:0; }
.panel { background:#fff; border:1px solid var(--line); border-radius:18px; padding:20px 22px; margin:10px 0; }
.notice { background:#eaf5f3; border-left:4px solid #087e83; border-radius:12px; padding:14px 18px; color:#173f48; }
.result { background:#fff; border:1px solid var(--line); border-radius:20px; padding:26px; text-align:center; }
.result small { color:var(--muted); text-transform:uppercase; letter-spacing:.09em; font-weight:700; }
.result strong { display:block; font:800 2rem Manrope,sans-serif; margin:.4rem; color:#087e83; }
div.stButton > button, div.stFormSubmitButton > button { width:100%; border-radius:11px; min-height:3rem; font-weight:700; background:#087e83; color:white; border:0; }
div.stButton > button:hover, div.stFormSubmitButton > button:hover { background:#06686d; color:white; }
[data-testid="stWidgetLabel"] p { color:#193b4a; font-weight:650; }
[data-testid="stSidebar"] { background:#edf4f4; }
@media (max-width:700px) { .hero {padding:22px;} .hero h1 {font-size:2rem;} }
</style>
""", unsafe_allow_html=True)


@st.cache_resource
def cached_bundle():
    return load_bundle(ARTIFACT)

st.markdown('<div class="hero"><h1>♥ CardioCheck</h1><p>Intelligent cardiovascular insights · educational model demonstration</p></div>', unsafe_allow_html=True)
st.markdown('<div class="notice"><b>For learning only.</b> This model is not clinically validated and cannot diagnose disease, estimate future risk, or replace advice from a qualified health professional. Do not use its output to make health decisions.</div>', unsafe_allow_html=True)

page = st.radio("Navigate", ["Overview", "Health assessment", "How it works", "About & limitations"], horizontal=True, label_visibility="collapsed")

with st.sidebar:
    st.markdown("### CardioCheck")
    st.caption("A transparent classroom demonstration using a public cardiovascular dataset.")
    st.divider()
    st.caption("No assessment values are saved by this app. Avoid entering identifiable information.")

if page == "Overview":
    st.markdown("## Learn how a classifier reads health data")
    st.write("Explore how a conventional machine-learning model maps a small set of measurements to the dataset's existing class label. The exercise is designed to teach model behavior and evaluation—not to assess an individual's health.")
    a, b, c = st.columns(3)
    for col, title, body in [(a,"01 · Enter","Use measurements in the stated units."),(b,"02 · Review","Check the values and ranges before submitting."),(c,"03 · Learn","See a class output and review the model's limits.")]:
        with col: st.markdown(f'<div class="panel"><b>{title}</b><p>{body}</p></div>', unsafe_allow_html=True)
    st.info("Start at **Health assessment** to try the educational workflow.")

elif page == "Health assessment":
    st.markdown("## Health assessment")
    st.write("Enter a hypothetical or de-identified example. The app does not save values.")
    try:
        bundle = cached_bundle()
    except Exception as exc:
        st.error(f"The model could not be loaded: {exc}")
        st.stop()
    with st.form("assessment"):
        st.markdown("### Personal information")
        c1,c2,c3 = st.columns(3)
        with c1: age = st.number_input("Age in years", 18, 100, 50)
        with c2: gender_label = st.selectbox("Sex category used by source dataset", ["Female", "Male"])
        with c3: height = st.number_input("Height (cm)", 120, 220, 170)
        weight = st.number_input("Weight (kg)", 30.0, 200.0, 70.0, step=.5)
        st.markdown("### Blood pressure")
        c1,c2 = st.columns(2)
        with c1: systolic = st.number_input("Systolic pressure (mmHg)", 70, 250, 120)
        with c2: diastolic = st.number_input("Diastolic pressure (mmHg)", 40, 200, 80)
        st.markdown("### Health indicators")
        c1,c2 = st.columns(2)
        with c1: cholesterol_label = st.selectbox("Cholesterol category", ["Normal", "Above normal", "Well above normal"])
        with c2: glucose_label = st.selectbox("Glucose category", ["Normal", "Above normal", "Well above normal"])
        st.markdown("### Lifestyle")
        c1,c2,c3 = st.columns(3)
        with c1: smoke = st.selectbox("Smoking in source dataset", ["No", "Yes"])
        with c2: alcohol = st.selectbox("Alcohol intake in source dataset", ["No", "Yes"])
        with c3: active = st.selectbox("Physically active in source dataset", ["Yes", "No"])
        submitted = st.form_submit_button("Run educational classification")

    if submitted:
        if systolic <= diastolic:
            st.error("Please review the blood pressure values: systolic pressure must be greater than diastolic pressure for this demo.")
        else:
            values = {
                "age": age, "gender": 1 if gender_label == "Female" else 2, "height": height,
                "weight": weight, "ap_hi": systolic, "ap_lo": diastolic,
                "cholesterol": ["Normal", "Above normal", "Well above normal"].index(cholesterol_label)+1,
                "gluc": ["Normal", "Above normal", "Well above normal"].index(glucose_label)+1,
                "smoke": int(smoke == "Yes"), "alco": int(alcohol == "Yes"), "active": int(active == "Yes")}
            try:
                validate_measurements(values)
                frame = pd.DataFrame([values], columns=bundle["features"])
                label = predict_class(values, bundle)
                st.markdown("### Result")
                title = "Dataset class 1" if label == 1 else "Dataset class 0"
                st.markdown(f'<div class="result"><small>Model classification</small><strong>{title}</strong><span>This is a model output for the supplied example, not a clinical interpretation.</span></div>', unsafe_allow_html=True)
                st.caption(f"Model: {bundle['model_name']}. No personal risk percentage is shown; these estimates have not been calibrated or clinically validated.")
                with st.expander("Review the submitted measurements"):
                    st.dataframe(frame, use_container_width=True, hide_index=True)
            except Exception as exc:
                st.error(f"The example could not be processed. Check the inputs and model files. Details: {exc}")

elif page == "How it works":
    st.markdown("## How the demonstration works")
    st.write("The training script audits the source CSV, applies broad plausibility filters documented in the supplied notebook, converts age from days to years, and reserves a stratified test set. Candidate pipelines fit preprocessing inside each training fold. Model choice uses mean cross-validation ROC-AUC; the holdout test set is evaluated once after selection.")
    try:
        bundle = cached_bundle()
        st.write(f"**Current model:** {bundle['model_name']}  ·  **Input fields:** {len(bundle['features'])}")
    except Exception: st.info("Run the training script to create and report the current model bundle.")
    st.write("The class labels reproduce the dataset's cross-sectional label. They are not an estimate of future cardiovascular risk.")

else:
    st.markdown("## About & limitations")
    st.write("CardioCheck demonstrates the path from structured tabular data to a binary machine-learning output. It may help students discuss validation, model selection, and responsible communication.")
    st.warning("This public dataset has limited population and context information. Its labels, sampling, and measurements may not represent other populations or current clinical practice. A strong test score would not establish clinical usefulness.")
    st.write("Do not use the result for diagnosis, reassurance, treatment, medication, or future-risk decisions. If you have health concerns, discuss them with a qualified health professional.")

st.divider()
st.caption("CardioCheck · Educational machine-learning project · No medical use")

