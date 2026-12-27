export interface VitalMetric {
  name: string;
  unit: string;
  focus: string;
  method: string;
}

export interface FitCalcGroup {
  id: 'fitness' | 'heart' | 'dailyhealth' | 'biohacking';
  title: string;
  subtitle: string;
  metrics: { name: string; detail: string }[];
}

export interface LabPanel {
  code: string;
  name: string;
  focus: string;
}

export interface RadiologyGroup {
  modality: string;
  count: number;
  studies: string[];
}

export interface WellnessProgram {
  title: string;
  duration: string;
  focus: string;
}

export const DAILY_VITALS: VitalMetric[] = [
  {
    name: 'Heart Rate',
    unit: 'bpm',
    focus: 'Resting and daily pulse trends across weeks.',
    method: 'Manual log or quick entry with automatic status bands.',
  },
  {
    name: 'Blood Pressure',
    unit: 'mmHg',
    focus: 'Systolic and diastolic readings tracked side by side.',
    method: 'Structured dual-value entry with longitudinal charts.',
  },
  {
    name: 'Blood Sugar',
    unit: 'mg/dL',
    focus: 'Fasting, post-meal, and routine glucose tracking.',
    method: 'Context-tagged readings synced to daily history.',
  },
  {
    name: 'Oxygen Saturation',
    unit: 'SpO₂ %',
    focus: 'Baseline respiratory oxygen level monitoring.',
    method: 'Instant logging with out-of-range awareness prompts.',
  },
  {
    name: 'Body Temperature',
    unit: '°C / °F',
    focus: 'Fever progression and recovery check-ins.',
    method: 'Timestamped entries paired with symptom notes.',
  },
  {
    name: 'Weight',
    unit: 'kg / lb',
    focus: 'Steady body mass tracking tied into BMI and TDEE.',
    method: 'Feeds directly into FitCalc energy and body ratio tools.',
  },
];

export const FITCALC_GROUPS: FitCalcGroup[] = [
  {
    id: 'fitness',
    title: 'Fitness & Body Composition',
    subtitle: 'Core metabolic and strength calculations derived from profile measurements.',
    metrics: [
      { name: 'BMI', detail: 'Body mass index from height and weight.' },
      { name: 'BMR', detail: 'Basal metabolic rate for resting daily energy.' },
      { name: 'TDEE', detail: 'Total daily energy expenditure by activity tier.' },
      { name: 'Macros', detail: 'Protein, carb, and fat splits across diet presets.' },
      { name: '1RM', detail: 'Estimated one-rep max from weight and reps.' },
      { name: 'Body Fat %', detail: 'Anthropometric body composition estimation.' },
      { name: 'Ideal Weight', detail: 'Reference target range adjusted for frame.' },
    ],
  },
  {
    id: 'heart',
    title: 'Heart & Cardio Capacity',
    subtitle: 'Training zones and aerobic conditioning benchmarks.',
    metrics: [
      { name: 'HR Zones', detail: 'Five effort zones calculated from max heart rate.' },
      { name: 'VO₂max', detail: 'Estimated maximal oxygen uptake for endurance.' },
    ],
  },
  {
    id: 'dailyhealth',
    title: 'Daily Health Targets',
    subtitle: 'Actionable everyday hydration, intake, and movement baselines.',
    metrics: [
      { name: 'Water Intake', detail: 'Daily hydration target tuned to body weight.' },
      { name: 'Protein Target', detail: 'Goal-aligned gram targets for recovery.' },
      { name: 'Activity Calories', detail: 'Energy burn estimate across workouts.' },
      { name: 'Running Pace', detail: 'Split pace calculation across race distances.' },
      { name: 'Body Ratios', detail: 'Waist-to-hip and proportion tracking.' },
    ],
  },
  {
    id: 'biohacking',
    title: 'Biohacking, Sleep & Recovery',
    subtitle: 'Composite wellness scores built from sleep timers and self-reports.',
    metrics: [
      { name: 'Heart Health Score', detail: 'Composite index combining key cardio inputs.' },
      { name: 'Recovery Score', detail: 'Daily readiness estimate from rest and load.' },
      { name: 'Sleep Quality', detail: 'Rating scale, wake counts, and morning mood.' },
      { name: 'Sleep Graph', detail: 'Visual timeline from live sleep timer sessions.' },
      { name: 'Stress Level', detail: 'Trend tracking for daily strain and rest.' },
    ],
  },
];

export const PATHOLOGY_PANELS: LabPanel[] = [
  {
    code: 'CBC',
    name: 'Complete Blood Count',
    focus: 'Red cells, white cells, platelets, hemoglobin, and hematocrit.',
  },
  {
    code: 'LFT',
    name: 'Liver Function Tests',
    focus: 'Enzymes ALT, AST, ALP, bilirubin, and serum proteins.',
  },
  {
    code: 'RFT',
    name: 'Renal Function Tests',
    focus: 'Creatinine, urea, electrolytes, and kidney filtration markers.',
  },
  {
    code: 'TFT',
    name: 'Thyroid Function Tests',
    focus: 'TSH, T3, and T4 levels affecting energy and metabolism.',
  },
  {
    code: 'LIPID',
    name: 'Lipid Profile',
    focus: 'Total cholesterol, LDL, HDL, and triglyceride balance.',
  },
  {
    code: 'HBA1C',
    name: 'HbA1c (Glycated Hemoglobin)',
    focus: 'Three-month average blood glucose trend assessment.',
  },
  {
    code: 'URINE',
    name: 'Urine Routine & Microscopy',
    focus: 'Screening markers for hydration, kidney, and urinary health.',
  },
  {
    code: 'STOOL',
    name: 'Stool Routine Examination',
    focus: 'Digestive and gastrointestinal screening indicators.',
  },
];

export const RADIOLOGY_GROUPS: RadiologyGroup[] = [
  {
    modality: 'X-Ray Imaging',
    count: 4,
    studies: ['Chest (PA View)', 'Abdomen', 'Spine', 'Bone'],
  },
  {
    modality: 'Ultrasound',
    count: 3,
    studies: ['Whole Abdomen', 'Pelvis', 'Pregnancy (Obstetric)'],
  },
  {
    modality: 'CT Scans',
    count: 4,
    studies: ['Brain', 'Chest', 'Abdomen & Pelvis', 'CT Angiography'],
  },
  {
    modality: 'MRI Studies',
    count: 4,
    studies: ['Brain', 'Spine', 'Joint (Knee / Shoulder)', 'MR Angiography (MRA)'],
  },
  {
    modality: 'Specialized Scans',
    count: 10,
    studies: [
      'Mammography',
      'DEXA Bone Density',
      'Echocardiography (Echo)',
      'PET Scan',
      'PET-CT Scan',
      'Bone Scan (Nuclear)',
      'Thyroid Scan',
      'Cardiac Catheterization',
      'Fluoroscopy',
      'Virtual Colonoscopy',
    ],
  },
];

export const WELLNESS_PROGRAMS: WellnessProgram[] = [
  {
    title: 'Mother Care',
    duration: '280 days',
    focus: 'Week-by-week pregnancy tracking, trimester milestones, and daily tips.',
  },
  {
    title: 'Child Care',
    duration: '1,095 days',
    focus: 'Growth charts, developmental milestones, feeding, and vaccination schedules.',
  },
  {
    title: 'Liver & Kidney',
    duration: '30 days',
    focus: 'Hydration, supportive nutrition, and organ wellness check-ins.',
  },
  {
    title: 'Skin & Hair',
    duration: '30 days',
    focus: 'Morning and night skincare sequences, scalp care, and status tracking.',
  },
  {
    title: 'Gut Health',
    duration: '30 days',
    focus: 'Digestion, bloating relief habits, and daily meal consistency.',
  },
  {
    title: 'Bone & Joint',
    duration: '30 days',
    focus: 'Mobility routines, posture habits, and joint discomfort tracking.',
  },
  {
    title: 'Teeth & Oral Care',
    duration: '30 days',
    focus: 'Daily oral hygiene routines and preventive dental reminders.',
  },
  {
    title: 'Beauty & Fitness',
    duration: '30 days',
    focus: 'Structured movement, sleep, and daily recovery checklists.',
  },
];

export const SYMPTOM_SYSTEMS = [
  'Head',
  'Eyes',
  'Ears',
  'Nose',
  'Teeth',
  'Throat',
  'Chest',
  'Back',
  'Stomach',
  'Liver',
  'Pelvic',
  'Skin',
  'Hands',
  'Legs',
  'Feet',
];

export const HOW_WE_MEASURE_STEPS = [
  {
    step: '01',
    title: 'Capture',
    description:
      'Log vitals manually, snap photos of prescriptions or meals, upload lab PDFs, or run the built-in sleep timer directly inside the app.',
  },
  {
    step: '02',
    title: 'Classify & Structure',
    description:
      'Smart Upload classifies incoming documents and extracts structured fields—medications, dosages, test names, and reference values—into your timeline.',
  },
  {
    step: '03',
    title: 'Calculate & Interpret',
    description:
      'Deterministic formulas power all 19 FitCalc metrics and wellness scores, while Google Gemini translates dense lab jargon into calm, readable context.',
  },
  {
    step: '04',
    title: 'Compare & Export',
    description:
      'Compare historical lab reports side by side, review weekly health summaries, and export clean PDF reports or share cards for doctor visits.',
  },
];

export const REPO_SUMMARY_STATS = [
  { value: 19, suffix: '', label: 'FitCalc & biohacking calculators across 4 domains' },
  { value: 8, suffix: '', label: 'Core pathology panels with side-by-side comparison' },
  { value: 25, suffix: '', label: 'Radiology and imaging guides supported for analysis' },
  { value: 8, suffix: '', label: 'Guided wellness programs including pregnancy & child care' },
];
