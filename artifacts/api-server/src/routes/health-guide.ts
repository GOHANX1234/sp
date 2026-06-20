import { Router, type IRouter } from "express";

const router: IRouter = Router();

const healthGuides = [
  {
    id: 1,
    title: "Heart Health",
    description: "Evidence-based practices to keep your cardiovascular system strong and resilient after 40.",
    icon: "Heart",
    category: "cardiovascular",
    tips: [
      "Aim for at least 150 minutes of moderate aerobic activity per week",
      "Monitor your blood pressure regularly — target below 120/80 mmHg",
      "Reduce sodium intake to less than 2,300 mg per day",
      "Include omega-3 rich foods: salmon, walnuts, flaxseed",
      "Quit smoking — it's the single best thing you can do for your heart",
      "Manage stress through meditation, yoga, or deep breathing exercises",
      "Get your cholesterol checked every 4-6 years",
    ],
  },
  {
    id: 2,
    title: "Nutrition & Diet",
    description: "Fuel your body with the right nutrients to maintain vitality and prevent chronic disease.",
    icon: "Apple",
    category: "nutrition",
    tips: [
      "Fill half your plate with vegetables and fruits at every meal",
      "Choose whole grains over refined carbohydrates",
      "Increase fiber intake to 25-38 grams per day",
      "Limit processed foods and added sugars",
      "Stay well-hydrated — aim for 8 glasses of water daily",
      "Consider a Mediterranean-style diet, proven to reduce cardiovascular risk",
      "Watch portion sizes — metabolism slows naturally after 40",
    ],
  },
  {
    id: 3,
    title: "Exercise & Mobility",
    description: "Keep your body strong, flexible, and pain-free with age-appropriate exercise strategies.",
    icon: "Activity",
    category: "fitness",
    tips: [
      "Include strength training at least twice a week to maintain muscle mass",
      "Incorporate balance exercises to prevent falls",
      "Stretch daily to maintain flexibility and joint health",
      "Low-impact activities like swimming and cycling are excellent after 40",
      "Listen to your body — rest is as important as activity",
      "Consider working with a physical therapist if you have joint pain",
      "Walk at least 8,000-10,000 steps daily",
    ],
  },
  {
    id: 4,
    title: "Mental Wellness",
    description: "Protect and nurture your cognitive health, emotional wellbeing, and mental resilience.",
    icon: "Brain",
    category: "mental-health",
    tips: [
      "Practice mindfulness or meditation for at least 10 minutes daily",
      "Stay socially connected — loneliness is a significant health risk",
      "Challenge your brain with new skills, puzzles, or learning",
      "Prioritize sleep — adults need 7-9 hours per night",
      "Seek professional help early if you notice signs of depression or anxiety",
      "Limit alcohol consumption — no more than 1 drink per day for women, 2 for men",
      "Spend time in nature — it measurably reduces cortisol levels",
    ],
  },
  {
    id: 5,
    title: "Preventive Screenings",
    description: "Stay ahead of disease with the recommended health screenings for adults over 40.",
    icon: "ClipboardCheck",
    category: "prevention",
    tips: [
      "Annual physical exam including blood work",
      "Blood pressure check at every healthcare visit",
      "Cholesterol and blood glucose testing every 1-3 years",
      "Colorectal cancer screening beginning at age 45",
      "Mammogram annually starting at 40 (women)",
      "Prostate cancer discussion with your doctor starting at 50",
      "Bone density scan for women at menopause and men over 70",
    ],
  },
  {
    id: 6,
    title: "Sleep Optimization",
    description: "Improve your sleep quality to support recovery, cognition, and overall health.",
    icon: "Moon",
    category: "sleep",
    tips: [
      "Maintain a consistent sleep and wake schedule, even on weekends",
      "Keep your bedroom cool, dark, and quiet",
      "Avoid screens for at least one hour before bedtime",
      "Limit caffeine after 2 PM",
      "Avoid large meals and alcohol close to bedtime",
      "Consider a relaxing pre-sleep routine: reading, gentle stretching, or a warm bath",
      "If you snore heavily or feel tired despite full sleep, ask about sleep apnea",
    ],
  },
];

router.get("/health-guide", async (_req, res): Promise<void> => {
  res.json(healthGuides);
});

export default router;
