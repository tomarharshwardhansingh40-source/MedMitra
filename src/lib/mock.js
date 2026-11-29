export const mockAnalysis = {
  reportType: 'Complete Blood Count (CBC), Sugar & Lipid Profile',
  healthScore: 62,
  patientSummary:
    'Most blood counts look healthy, but your fasting blood glucose is in the critical high range and needs prompt review with a doctor. Your hemoglobin is slightly low, and your LDL cholesterol and triglycerides are mildly elevated.',
  overallStatus: 'Consult Doctor Soon',
  parameters: [
    {
      name: 'Fasting Blood Glucose',
      value: 265,
      unit: 'mg/dL',
      referenceRange: '70 - 99',
      status: 'Critical',
      system: 'Pancreas',
      meaning: 'Measures the amount of sugar in your blood after at least 8 hours without food.',
      whatItMeansForYou:
        'A reading of 265 mg/dL is significantly above the normal fasting range and worth discussing promptly with a qualified doctor.',
    },
    {
      name: 'Hemoglobin (Hb)',
      value: 11.4,
      unit: 'g/dL',
      referenceRange: '12.0 - 15.5',
      status: 'Low',
      system: 'Blood',
      meaning: 'The protein in red blood cells that carries oxygen throughout your body.',
      whatItMeansForYou:
        'A mildly low level can sometimes cause tiredness or low energy. Often linked to low iron, vitamin B12, or folate intake.',
    },
    {
      name: 'Total WBC Count',
      value: 7400,
      unit: '/µL',
      referenceRange: '4,000 - 11,000',
      status: 'Normal',
      system: 'Blood',
      meaning: 'White blood cells are your immune system cells that help fight infections.',
      whatItMeansForYou:
        'Your count is right in the middle of the healthy range, showing no sign of active infection or immune stress.',
    },
    {
      name: 'Platelet Count',
      value: 245000,
      unit: '/µL',
      referenceRange: '150,000 - 450,000',
      status: 'Normal',
      system: 'Blood',
      meaning: 'Tiny blood cell fragments that help your blood clot normally to stop bleeding.',
      whatItMeansForYou:
        'Your clotting cell count is completely healthy and normal.',
    },
    {
      name: 'Total Cholesterol',
      value: 218,
      unit: 'mg/dL',
      referenceRange: '< 200',
      status: 'High',
      system: 'Heart',
      meaning: 'The overall amount of cholesterol circulating in your blood.',
      whatItMeansForYou:
        'Slightly above the desirable mark of 200 mg/dL, mainly driven by your LDL and triglyceride levels.',
    },
    {
      name: 'LDL Cholesterol',
      value: 142,
      unit: 'mg/dL',
      referenceRange: '< 100',
      status: 'High',
      system: 'Heart',
      meaning: 'Often called "bad" cholesterol because excess LDL can slowly build up in artery walls.',
      whatItMeansForYou:
        'Moderately elevated above 100 mg/dL. Reducing fried foods, ghee/butter excess, and refined carbs helps lower it.',
    },
    {
      name: 'HDL Cholesterol',
      value: 46,
      unit: 'mg/dL',
      referenceRange: '> 40',
      status: 'Normal',
      system: 'Heart',
      meaning: 'Often called "good" cholesterol because it helps clear excess cholesterol from your blood.',
      whatItMeansForYou:
        'Your protective HDL level is above the minimum target; regular brisk walking can boost it even higher.',
    },
    {
      name: 'Triglycerides',
      value: 176,
      unit: 'mg/dL',
      referenceRange: '< 150',
      status: 'High',
      system: 'Heart',
      meaning: 'A type of blood fat stored from unused calories, especially sugars and refined carbohydrates.',
      whatItMeansForYou:
        'Mildly above normal. Cutting back on sugary drinks, sweets, and late-night heavy meals usually lowers it quickly.',
    },
  ],
  bodySystems: [
    {
      system: 'Pancreas',
      status: 'Attention',
      note: 'Fasting blood glucose (265 mg/dL) is markedly elevated — prompt doctor review advised.',
    },
    {
      system: 'Heart',
      status: 'Watch',
      note: 'LDL (142 mg/dL) and Triglycerides (176 mg/dL) are mildly above heart-healthy targets.',
    },
    {
      system: 'Blood',
      status: 'Watch',
      note: 'Hemoglobin is slightly low (11.4 g/dL); WBC and Platelet counts are normal.',
    },
    {
      system: 'Liver',
      status: 'Normal',
      note: 'No liver abnormalities flagged in this panel.',
    },
    {
      system: 'Kidney',
      status: 'Normal',
      note: 'No kidney flags observed in this report.',
    },
    {
      system: 'Thyroid',
      status: 'Normal',
      note: 'No thyroid markers flagged in this report.',
    },
  ],
  dietPlan: {
    eat: [
      'Palak & methi (iron-rich greens)',
      'Amla, lemon & guava (vitamin C)',
      'Oats, ragi & bajra',
      'Soaked almonds & walnuts',
      'Moong dal, rajma & chana',
      'Roasted flaxseeds & chia',
    ],
    limit: [
      'Deep-fried samosas & pakoras',
      'Sugary chai, colas & sweets',
      'Excess ghee, butter & vanaspati',
      'Maida biscuits & white bread',
      'Late-night heavy rice/desserts',
    ],
    sampleDay: {
      breakfast: 'Vegetable oats or moong dal chilla with mint chutney + warm lemon water',
      lunch: '2 multigrain rotis, palak dal, cucumber-tomato kachumber & a small bowl of curd',
      snacks: 'Roasted makhana or chana with 4 almonds, 2 walnuts & unsweetened green tea',
      dinner: 'Light vegetable khichdi or grilled paneer/tofu with sautéed veggies before 8:30 PM',
    },
  },
  followUpTests: [
    {
      test: 'HbA1c & Repeat Fasting Glucose',
      why: 'Confirms average 3-month blood sugar alongside the elevated 265 mg/dL fasting reading.',
      whenToRepeat: 'Promptly with doctor',
    },
    {
      test: 'Serum Ferritin & Vitamin B12',
      why: 'Checks iron stores and B12 levels to clarify mildly low hemoglobin (11.4 g/dL).',
      whenToRepeat: 'In 2–4 weeks',
    },
    {
      test: 'Fasting Lipid Profile',
      why: 'Tracks reduction in LDL cholesterol and triglycerides after lifestyle changes.',
      whenToRepeat: 'In 3 months',
    },
  ],
  glossary: [
    {
      term: 'fasting blood glucose',
      meaning: 'Blood sugar measured after not eating or drinking calories for 8–12 hours.',
    },
    {
      term: 'hemoglobin',
      meaning: 'An iron-rich protein in red blood cells that carries oxygen from your lungs to the rest of your body.',
    },
    {
      term: 'LDL cholesterol',
      meaning: 'Low-density lipoprotein — often called "bad" cholesterol because extra amounts can build up in arteries.',
    },
    {
      term: 'triglycerides',
      meaning: 'A common type of blood fat created from unused calories, especially sugars and refined carbohydrates.',
    },
  ],
  attentionPoints: [
    'Fasting Blood Glucose (265 mg/dL) is in the critical range — please contact a doctor promptly.',
    'Hemoglobin is mildly low (11.4 g/dL) — worth checking iron/ferritin and B12.',
    'LDL Cholesterol (142 mg/dL) and Triglycerides (176 mg/dL) are above ideal heart-health targets.',
  ],
  questionsForDoctor: [
    'Should we check an HbA1c test right away to understand my fasting blood glucose of 265 mg/dL?',
    'What immediate steps or monitoring should I follow until my appointment?',
    'Should I get a serum ferritin or vitamin B12 test to find out why my hemoglobin is 11.4 g/dL?',
    'Given my LDL of 142 mg/dL, what nutrition and exercise targets are safest for me?',
    'How soon should I repeat my glucose, CBC, and lipid profile to track progress?',
  ],
  lifestyleTips: [
    {
      category: 'Diet',
      tip: 'Focus on high-fiber whole grains (oats, millets), greens like palak/methi, and avoid sugary drinks and refined sweets.',
    },
    {
      category: 'Exercise',
      tip: 'Aim for 30 minutes of brisk walking after meals or light yoga 5 days a week, once cleared by your doctor.',
    },
    {
      category: 'Sleep',
      tip: 'Keep a steady 7–8 hour sleep schedule; poor sleep raises stress hormones that affect blood sugar and lipids.',
    },
    {
      category: 'Habits',
      tip: 'Stay hydrated with plain water, avoid late-night heavy dinners, and never skip regular follow-up visits.',
    },
  ],
  urgentFlag: {
    isUrgent: true,
    reason:
      'Fasting Blood Glucose (265 mg/dL) is markedly elevated into the critical range. Please consult a qualified doctor promptly (or call emergency care if experiencing severe thirst, confusion, dizziness, or vomiting).',
  },
  disclaimer:
    'Educational information only. Not a medical diagnosis. Please review this report with a qualified doctor.',
};

export default mockAnalysis;
