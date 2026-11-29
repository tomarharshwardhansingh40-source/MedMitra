export const mockAnalysis = {
  reportType: 'Complete Blood Count (CBC) & Lipid Profile',
  patientSummary:
    'Most of your blood counts are healthy and within the normal range. Your hemoglobin is slightly on the lower side, and your LDL cholesterol and triglycerides are mildly elevated, which can usually be improved with simple diet and lifestyle changes.',
  overallStatus: 'Needs Attention',
  parameters: [
    {
      name: 'Hemoglobin (Hb)',
      value: 11.4,
      unit: 'g/dL',
      referenceRange: '12.0 - 15.5',
      status: 'Low',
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
      meaning: 'A type of blood fat stored from unused calories, especially sugars and refined carbohydrates.',
      whatItMeansForYou:
        'Mildly above normal. Cutting back on sugary drinks, sweets, and late-night heavy meals usually lowers it quickly.',
    },
  ],
  attentionPoints: [
    'Hemoglobin is mildly low (11.4 g/dL) — worth checking iron/ferritin and B12 with your doctor.',
    'LDL Cholesterol (142 mg/dL) and Total Cholesterol (218 mg/dL) are above ideal heart-health targets.',
    'Triglycerides (176 mg/dL) are mildly elevated; cutting refined carbs and sugar can help.',
  ],
  questionsForDoctor: [
    'Should I get a serum ferritin or vitamin B12 test to find out why my hemoglobin is 11.4 g/dL?',
    'Do I need an iron supplement, or can I address my hemoglobin through diet first?',
    'Given my LDL of 142 mg/dL, can we try lifestyle changes for 3 months before considering medication?',
    'How soon should I repeat my lipid profile and CBC to track improvement?',
    'Are there any specific heart-risk factors (like blood pressure or family history) we should review alongside these results?',
  ],
  lifestyleTips: [
    {
      category: 'Diet',
      tip: 'Pair iron-rich foods like spinach, lentils, chickpeas, or dates with vitamin C (lemon, amla) and swap fried snacks for walnuts, almonds, and oats.',
    },
    {
      category: 'Exercise',
      tip: 'Aim for 30 minutes of brisk walking, cycling, or yoga 5 days a week to naturally raise HDL cholesterol and lower triglycerides.',
    },
    {
      category: 'Sleep',
      tip: 'Keep a steady 7–8 hour sleep schedule; poor sleep raises stress hormones that can worsen blood lipids and daytime fatigue.',
    },
    {
      category: 'Habits',
      tip: 'Avoid sugary beverages and late-night heavy dinners, stay hydrated through the day, and avoid smoking or secondhand smoke.',
    },
  ],
  urgentFlag: {
    isUrgent: false,
    reason: '',
  },
  disclaimer:
    'Educational information only. Not a medical diagnosis. Please review this report with a qualified doctor.',
};

export default mockAnalysis;
