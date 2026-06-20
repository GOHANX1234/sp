import { db, articlesTable, doctorsTable, servicesTable, testimonialsTable } from "@workspace/db";

async function seed() {
  console.log("Seeding database...");

  await db.insert(doctorsTable).values([
    {
      name: "Dr. Margaret Chen",
      specialty: "Internal Medicine",
      bio: "Dr. Chen has over 20 years of experience in adult primary care, with a focus on preventive medicine and chronic disease management. She completed her residency at Johns Hopkins and fellowship at Mayo Clinic.",
      imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&auto=format&fit=crop",
      yearsExperience: 20,
      rating: 4.9,
      qualifications: ["MD, Johns Hopkins University", "FACP", "Board Certified Internal Medicine"],
      availableDays: ["Mon", "Tue", "Wed", "Thu"],
    },
    {
      name: "Dr. Robert Harrington",
      specialty: "Cardiology",
      bio: "Dr. Harrington is a board-certified cardiologist specializing in preventive cardiology and heart disease management in adults over 40. He has published over 50 peer-reviewed papers and is a Fellow of the American College of Cardiology.",
      imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&auto=format&fit=crop",
      yearsExperience: 18,
      rating: 4.8,
      qualifications: ["MD, Harvard Medical School", "FACC", "Board Certified Cardiology"],
      availableDays: ["Mon", "Wed", "Fri"],
    },
    {
      name: "Dr. Susan Patel",
      specialty: "Endocrinology",
      bio: "Dr. Patel specializes in diabetes management, thyroid disorders, and metabolic health in midlife adults. She takes a holistic approach, integrating lifestyle medicine with advanced pharmacotherapy.",
      imageUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&auto=format&fit=crop",
      yearsExperience: 15,
      rating: 4.9,
      qualifications: ["MD, Stanford University", "Board Certified Endocrinology", "Certified Diabetes Educator"],
      availableDays: ["Tue", "Thu", "Fri"],
    },
    {
      name: "Dr. James Okafor",
      specialty: "Orthopedics",
      bio: "Dr. Okafor focuses on joint preservation, arthritis management, and sports injuries in adults over 40. His non-surgical approach prioritizes quality of life and mobility preservation.",
      imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop",
      yearsExperience: 12,
      rating: 4.7,
      qualifications: ["MD, Columbia University", "Board Certified Orthopedic Surgery", "Sports Medicine Fellowship"],
      availableDays: ["Mon", "Tue", "Thu"],
    },
    {
      name: "Dr. Linda Vasquez",
      specialty: "Psychiatry",
      bio: "Dr. Vasquez specializes in mood disorders, anxiety, and cognitive health in adults navigating life transitions. She combines evidence-based psychotherapy with thoughtful medication management.",
      imageUrl: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=600&auto=format&fit=crop",
      yearsExperience: 16,
      rating: 4.8,
      qualifications: ["MD, NYU School of Medicine", "Board Certified Psychiatry", "CBT Certified"],
      availableDays: ["Mon", "Wed", "Fri"],
    },
    {
      name: "Dr. Thomas Burke",
      specialty: "Gastroenterology",
      bio: "Dr. Burke is an expert in digestive health, colonoscopy, and colorectal cancer prevention. He is recognized as a top gastroenterologist in New York and has performed over 10,000 procedures.",
      imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&auto=format&fit=crop",
      yearsExperience: 22,
      rating: 4.9,
      qualifications: ["MD, Cornell Medical College", "FACG", "Board Certified Gastroenterology"],
      availableDays: ["Tue", "Wed", "Thu", "Fri"],
    },
  ]).onConflictDoNothing();

  await db.insert(servicesTable).values([
    { name: "Annual Wellness Exam", description: "A comprehensive head-to-toe physical examination including lab work, vitals, and personalized health assessment tailored for adults 40+.", icon: "🩺", duration: 60, category: "preventive", isPremium: false },
    { name: "Cardiac Risk Assessment", description: "Advanced cardiovascular screening including EKG, stress test evaluation, and a full lipid panel to assess your 10-year heart disease risk.", icon: "❤️", duration: 90, category: "cardiology", isPremium: true },
    { name: "Diabetes Management", description: "Personalized diabetes care including A1C monitoring, medication management, nutritional coaching, and continuous glucose monitoring guidance.", icon: "💉", duration: 45, category: "endocrinology", isPremium: false },
    { name: "Colonoscopy Screening", description: "Gold-standard colorectal cancer screening recommended for all adults 45+. Performed by our expert gastroenterologists with same-day results.", icon: "🔬", duration: 90, category: "gastroenterology", isPremium: false },
    { name: "Mental Health Consultation", description: "A confidential assessment of your mental and emotional health, including screening for depression, anxiety, cognitive changes, and sleep disorders.", icon: "🧠", duration: 60, category: "mental-health", isPremium: false },
    { name: "Joint & Mobility Assessment", description: "Comprehensive orthopedic evaluation of joint health, flexibility, and mobility. Includes imaging review and non-surgical treatment planning.", icon: "🦴", duration: 60, category: "orthopedics", isPremium: false },
    { name: "Hormone Panel", description: "Comprehensive hormone testing for men and women, including thyroid, adrenal, and sex hormones — with personalized interpretation and treatment options.", icon: "⚗️", duration: 45, category: "endocrinology", isPremium: true },
    { name: "Preventive Cancer Screening", description: "Age-appropriate cancer screenings including PSA, mammography referral, lung CT for smokers, and skin cancer assessment.", icon: "🛡️", duration: 60, category: "preventive", isPremium: true },
    { name: "Nutritional Counseling", description: "One-on-one consultation with our registered dietitian to create a personalized nutrition plan for weight management, disease prevention, or specific health goals.", icon: "🥗", duration: 45, category: "wellness", isPremium: false },
    { name: "Sleep Disorder Evaluation", description: "Assessment for sleep apnea, insomnia, and other sleep disorders. Includes sleep history, questionnaires, and referral for home sleep testing when indicated.", icon: "😴", duration: 45, category: "wellness", isPremium: false },
    { name: "Bone Density Scan", description: "DEXA scan to assess bone mineral density and fracture risk. Essential for post-menopausal women and men over 70, with interpretation by our specialists.", icon: "💊", duration: 30, category: "preventive", isPremium: false },
    { name: "Premium Health Package", description: "Our signature comprehensive care package: annual exam, all recommended screenings, specialist consultation, personalized health plan, and priority scheduling.", icon: "⭐", duration: 180, category: "premium", isPremium: true },
  ]).onConflictDoNothing();

  await db.insert(articlesTable).values([
    {
      title: "The Heart Health Habits That Actually Matter After 40",
      summary: "Cardiologists separate fact from fiction on the lifestyle changes that measurably reduce your cardiovascular risk as you age.",
      content: `Heart disease remains the leading cause of death for adults over 40 in the United States. Yet the good news — backed by decades of research — is that the majority of cardiovascular events are preventable with the right lifestyle choices.

Dr. Robert Harrington, our cardiologist at HealthCare Plus, has spent two decades reviewing the evidence. Here are the habits that genuinely move the needle.

Regular aerobic exercise is the single most impactful intervention. Aim for 150 minutes per week of moderate-intensity activity — a brisk walk counts. Studies show this reduces cardiovascular mortality by 35%.

Know your numbers. Blood pressure below 120/80, LDL cholesterol below 100 mg/dL, and fasting blood sugar below 100 mg/dL are the key targets. These are controllable through diet, exercise, and medication when needed.

Diet quality matters enormously. The Mediterranean diet — rich in olive oil, vegetables, fish, and whole grains — has the strongest evidence base for cardiovascular protection.

Don't underestimate sleep. Less than 6 hours per night doubles your risk of a cardiac event. Good sleep is cardiovascular medicine.

Stress management is not optional. Chronic psychological stress raises cortisol, promotes inflammation, and directly increases cardiac risk. Regular mindfulness practice, social connection, and adequate rest are protective.

Finally, the most important thing you can do is to maintain a relationship with a trusted physician who knows your history. Cardiovascular risk is cumulative, and early intervention makes a dramatic difference.`,
      category: "Heart Health",
      imageUrl: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&auto=format&fit=crop",
      author: "Dr. Robert Harrington",
      featured: true,
      readingMinutes: 6,
      tags: ["heart health", "cardiology", "prevention"],
    },
    {
      title: "Why Your Metabolism Changes After 40 — And What to Do About It",
      summary: "The science of metabolic change in midlife, and the evidence-based strategies to maintain a healthy weight and energy level.",
      content: `If you've noticed that the eating habits that kept you lean in your 30s are no longer working, you're not imagining things. Metabolism genuinely slows as we age — but the reasons are more specific and actionable than most people realize.

After 40, adults lose an average of 3-8% of muscle mass per decade, a process called sarcopenia. Since muscle is metabolically active tissue, this directly reduces your resting metabolic rate. The result: you burn fewer calories doing exactly the same things.

Hormonal shifts compound this. Declining estrogen (in women) and testosterone (in men and women) change how the body stores fat — particularly favoring abdominal accumulation, which carries metabolic risk.

The good news is that these changes are substantially reversible with the right approach.

Resistance training is the most effective metabolic intervention. Lifting weights 2-3 times per week preserves and rebuilds muscle mass, directly counteracting the metabolic slowdown. No other single intervention has comparable evidence.

Protein intake becomes more important, not less. Adults over 40 require more dietary protein to achieve the same muscle protein synthesis as younger adults. Aim for 0.7-1g per pound of body weight.

Avoid severe caloric restriction. Very low calorie diets cause further muscle loss and metabolic adaptation that makes long-term maintenance harder. A modest deficit of 300-500 calories, combined with resistance training, produces sustainable results.

Prioritize sleep and stress management — both significantly impact the hormones that govern fat storage and appetite.`,
      category: "Nutrition",
      imageUrl: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&auto=format&fit=crop",
      author: "Dr. Susan Patel",
      featured: true,
      readingMinutes: 7,
      tags: ["metabolism", "weight management", "nutrition"],
    },
    {
      title: "The Complete Guide to Colorectal Cancer Screening",
      summary: "Everything you need to know about colonoscopy and other colorectal screenings — when to start, what to expect, and why it saves lives.",
      content: `Colorectal cancer is the second-leading cause of cancer death in the United States — and one of the most preventable. Regular screening can detect polyps before they become cancerous, and catch early-stage cancers when they are nearly 100% curable.

Current guidelines recommend screening beginning at age 45 for average-risk adults. If you have a family history of colorectal cancer or polyps, you may need to start earlier.

Colonoscopy remains the gold standard. The procedure allows your gastroenterologist to examine the entire colon and remove any polyps during the same session. A normal colonoscopy typically means you won't need another for 10 years.

The prep — clearing the colon the day before — has improved dramatically. Modern prep solutions are lower-volume and better tolerated than in previous years.

For those who prefer a less invasive option, stool-based tests including the FIT test (done annually) and Cologuard (done every 3 years) are FDA-approved alternatives. However, any positive result must be followed up with colonoscopy.

The most important thing to understand is this: the procedure itself is safe, brief, and performed under sedation. You will feel nothing. The risk of colorectal cancer — if undetected — is far greater than any risk from the procedure.

Dr. Thomas Burke's practice has a zero-complication record over 10,000 procedures. If you are 45 or older and haven't been screened, please schedule your consultation today.`,
      category: "Prevention",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop",
      author: "Dr. Thomas Burke",
      featured: false,
      readingMinutes: 6,
      tags: ["cancer screening", "colonoscopy", "prevention"],
    },
    {
      title: "Managing Joint Pain: What Works and What Doesn't",
      summary: "An orthopedic specialist's honest assessment of the treatments for arthritis and joint pain that have real evidence behind them.",
      content: `Approximately 54 million Americans have arthritis, and the prevalence increases steeply after age 45. Joint pain is one of the most common reasons adults seek medical care — and one of the most mismanaged.

The truth is that most joint pain responds well to non-surgical treatment. Only a small minority of patients ultimately need joint replacement surgery.

Physical therapy is consistently underused and undervalued. A properly designed exercise program — focused on strengthening the muscles that support affected joints — reduces pain and improves function as effectively as surgery for most cases of knee osteoarthritis.

Weight management has a profound impact. Every pound of body weight exerts approximately 4 pounds of force on the knee joint. A 10-pound weight loss translates to a 40-pound reduction in knee stress.

Anti-inflammatory medications provide symptom relief but do not slow disease progression. They should be used at the lowest effective dose for the shortest necessary duration.

Glucosamine and chondroitin supplements have disappointing clinical trial results for most patients, despite their widespread use.

Intra-articular corticosteroid injections provide meaningful short-term relief — typically 6-12 weeks — and are appropriate when pain is severe and other measures are insufficient.

Platelet-rich plasma (PRP) injections show promise in early studies but lack definitive evidence. We discuss this honestly with our patients who ask about it.

The bottom line: see a specialist early, pursue conservative treatment thoroughly, and reserve surgery as a genuinely last resort.`,
      category: "Orthopedics",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop",
      author: "Dr. James Okafor",
      featured: false,
      readingMinutes: 7,
      tags: ["joint pain", "arthritis", "orthopedics"],
    },
    {
      title: "Sleep and Mental Health After 40: The Connection You Need to Understand",
      summary: "A psychiatrist explains how sleep disruption and mood disorders are deeply interconnected, and how to break the cycle.",
      content: `Sleep problems and mental health challenges have a bidirectional relationship that becomes increasingly important after 40. Poor sleep worsens mood, anxiety, and cognitive function. Untreated depression and anxiety disrupt sleep architecture. The two conditions reinforce each other in ways that trap many patients in a frustrating cycle.

Understanding this relationship is the first step to breaking it.

After 40, sleep architecture changes naturally. We spend less time in restorative deep sleep (slow-wave sleep) and REM sleep. We wake more frequently. We become more sensitive to environmental disruptions. These changes are normal — but they can be significantly exacerbated by psychological stress.

Cognitive Behavioral Therapy for Insomnia (CBT-I) is the most effective long-term treatment for chronic insomnia — more effective than sleeping pills, with no side effects and sustained results. It involves identifying and changing thought patterns and behaviors that interfere with sleep.

For mood disorders, the same principles apply. Treatment (whether psychotherapy, medication, or combination) almost always improves sleep as a secondary benefit.

Sleep hygiene matters, but it's often overemphasized. Consistent sleep and wake times, a cool dark room, and avoiding screens before bed are all helpful — but they're not sufficient for significant insomnia or mood disorders.

If you are experiencing persistent sleep problems alongside mood changes, these deserve professional evaluation. They are treatable conditions, not inevitable aspects of aging.`,
      category: "Mental Health",
      imageUrl: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&auto=format&fit=crop",
      author: "Dr. Linda Vasquez",
      featured: true,
      readingMinutes: 7,
      tags: ["sleep", "mental health", "psychiatry"],
    },
    {
      title: "Blood Pressure: The Silent Risk You Can Control",
      summary: "High blood pressure affects nearly half of American adults and has no symptoms until it causes serious harm. Here is what you need to know.",
      content: `Hypertension — high blood pressure — is often called the silent killer because it causes no symptoms while silently damaging blood vessels, the heart, kidneys, and brain. Nearly half of American adults have high blood pressure, and only 1 in 4 have it under adequate control.

After 40, blood pressure tends to rise as blood vessels naturally lose elasticity. This makes monitoring and management increasingly important.

The current standard is 120/80 mmHg as normal, with 130/80 mmHg as the threshold for hypertension Stage 1. If you haven't had yours checked recently, do it today.

Lifestyle changes are genuinely effective and should always be the first line of treatment:

The DASH diet (Dietary Approaches to Stop Hypertension) reduces systolic blood pressure by 8-14 mmHg — comparable to a medication. It emphasizes fruits, vegetables, low-fat dairy, and whole grains while limiting sodium.

Sodium restriction to under 2,300 mg per day reduces blood pressure by 5-6 mmHg on average.

Regular aerobic exercise reduces systolic pressure by 4-9 mmHg.

Alcohol should be limited — more than one drink per day for women or two for men raises blood pressure.

When lifestyle measures are insufficient, medication is highly effective and well-tolerated. The goal is not to avoid medication — it's to achieve controlled blood pressure by whatever means is necessary.

Uncontrolled hypertension doubles your stroke risk and quadruples your risk of heart failure. Controlled hypertension with medication carries essentially normal risk. The math is straightforward.`,
      category: "Heart Health",
      imageUrl: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&auto=format&fit=crop",
      author: "Dr. Margaret Chen",
      featured: false,
      readingMinutes: 6,
      tags: ["blood pressure", "hypertension", "cardiovascular"],
    },
    {
      title: "Type 2 Diabetes After 40: Prevention, Diagnosis, and Management",
      summary: "The comprehensive guide to understanding your diabetes risk, catching prediabetes early, and managing type 2 diabetes effectively.",
      content: `Type 2 diabetes affects over 37 million Americans, and tens of millions more have prediabetes without knowing it. The condition is strongly associated with aging — risk increases substantially after 40 — but it is not inevitable, and it is highly manageable with the right approach.

Understanding your risk starts with simple tests. A fasting blood glucose above 100 mg/dL indicates prediabetes; above 126 mg/dL indicates diabetes. An A1C between 5.7% and 6.4% indicates prediabetes; 6.5% or above indicates diabetes.

The prediabetes window is crucial. Research shows that structured lifestyle intervention during prediabetes can prevent type 2 diabetes from developing in over half of high-risk individuals.

The Diabetes Prevention Program — a landmark clinical trial — demonstrated that modest weight loss (5-7% of body weight) and 150 minutes of weekly exercise reduced diabetes onset by 58%. This outperformed metformin.

For those who have already been diagnosed with type 2 diabetes, the landscape of treatment has improved dramatically. Newer medication classes including GLP-1 agonists (semaglutide, tirzepatide) not only lower blood sugar but promote weight loss and protect cardiovascular and kidney health.

Diet quality — particularly reducing refined carbohydrates and ultra-processed foods — has a profound impact on blood sugar control. Low-carbohydrate diets and Mediterranean diets both have strong evidence.

Regular monitoring, A1C checks every 3-6 months, and management of cardiovascular risk factors are the foundations of good diabetes care. Work with a specialist to create a personalized plan.`,
      category: "Chronic Disease",
      imageUrl: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&auto=format&fit=crop",
      author: "Dr. Susan Patel",
      featured: false,
      readingMinutes: 8,
      tags: ["diabetes", "blood sugar", "chronic disease"],
    },
    {
      title: "Gut Health and Aging: What the Research Actually Shows",
      summary: "The gut microbiome changes significantly with age. Here is what we know, what we don't, and what practical steps actually help.",
      content: `Gut health has become one of the most discussed — and most misunderstood — topics in health media. The microbiome is genuinely important, but much of what circulates online is overstatement or commercial marketing. Here is the honest science.

The gut microbiome — the trillions of bacteria, viruses, and fungi living in your digestive tract — does shift with age. After 40, microbial diversity tends to decrease, which research associates with increased inflammation, reduced immune function, and slower gut motility.

The best way to support microbiome health is not expensive supplements. It is dietary diversity. Eating 30 or more different plant foods per week is associated with a richer, more diverse microbiome than any supplement tested to date.

Fiber is the most important factor. Dietary fiber feeds beneficial bacteria and promotes production of short-chain fatty acids that reduce intestinal inflammation and strengthen the gut barrier. Most Americans eat 15g per day; optimal is 25-38g.

Fermented foods — yogurt, kefir, kimchi, sauerkraut — have shown promise in clinical trials for increasing microbiome diversity and reducing inflammatory markers.

Probiotic supplements have a complex evidence base. For specific conditions like antibiotic-associated diarrhea and IBS, particular strains have demonstrated benefit. As a general health supplement, the evidence is less clear.

Antibiotics should be used judiciously and only when necessary. A single course can disrupt the microbiome for months.

The gut-brain axis is real — there is genuine bidirectional communication between the digestive system and the nervous system, mediated partly through the vagus nerve. Stress management and adequate sleep support gut health through this pathway.`,
      category: "Nutrition",
      imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&auto=format&fit=crop",
      author: "Dr. Thomas Burke",
      featured: false,
      readingMinutes: 7,
      tags: ["gut health", "microbiome", "nutrition"],
    },
    {
      title: "Bone Health in Your 40s and 50s: Preventing Osteoporosis Before It Starts",
      summary: "Bone loss accelerates dramatically in midlife. Here is the proactive approach that preserves density and prevents fractures.",
      content: `Osteoporosis is widely considered a disease of old age, but the foundation for its prevention — or development — is largely determined in your 40s and 50s. By the time most people receive an osteoporosis diagnosis, significant bone loss has already occurred.

Peak bone mass is reached in the late 20s. From that point forward, bone is continuously broken down (resorption) and rebuilt (formation) in a process called remodeling. In midlife, particularly around menopause in women, resorption begins to outpace formation, leading to net bone loss.

Calcium and Vitamin D are essential, but dosing matters. Adults 40-70 need 1,000 mg of calcium daily (1,200 mg for women over 50 and men over 70), ideally from food sources. Vitamin D targets are 600-800 IU daily for most adults, with higher doses for those with documented deficiency.

Weight-bearing exercise is irreplaceable. Walking, jogging, dancing, and resistance training all stimulate bone remodeling and increase density. Swimming and cycling, while excellent for cardiovascular health, provide minimal bone benefit.

Smoking and excessive alcohol both accelerate bone loss and should be avoided.

Bone density screening (DEXA scan) is recommended for all women at menopause and for men with risk factors at age 70. The test is painless, quick, and informative.

When bone loss is significant, medications including bisphosphonates (alendronate, risedronate) have robust evidence for fracture prevention and are generally well tolerated.

The most important message: act now. Prevention is far more effective — and less expensive — than treatment after fractures occur.`,
      category: "Prevention",
      imageUrl: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&auto=format&fit=crop",
      author: "Dr. Margaret Chen",
      featured: false,
      readingMinutes: 7,
      tags: ["bone health", "osteoporosis", "prevention"],
    },
  ]).onConflictDoNothing();

  await db.insert(testimonialsTable).values([
    {
      patientName: "Barbara M.",
      age: 58,
      rating: 5,
      comment: "After years of feeling dismissed by my previous doctors, HealthCare Plus completely changed my experience. Dr. Chen spent a full hour with me on my first visit, actually listened to my concerns, and identified a thyroid issue that had been missed for years. I feel like myself again.",
      condition: "Thyroid disorder",
      date: "March 2026",
    },
    {
      patientName: "Richard T.",
      age: 64,
      rating: 5,
      comment: "Dr. Harrington literally saved my life. A routine stress test caught significant coronary artery disease before I had any symptoms. I had a stent placed, changed my lifestyle, and two years later I'm healthier than I was at 50. I can't recommend HealthCare Plus highly enough.",
      condition: "Coronary artery disease",
      date: "January 2026",
    },
    {
      patientName: "Sandra K.",
      age: 52,
      rating: 5,
      comment: "I was skeptical about seeing a psychiatrist, but Dr. Vasquez made me feel completely at ease. She helped me understand that my sleep problems and anxiety were connected, and with CBT we addressed both. I sleep better, feel better, and my work performance has improved dramatically.",
      condition: "Anxiety & insomnia",
      date: "April 2026",
    },
    {
      patientName: "Michael O.",
      age: 61,
      rating: 5,
      comment: "Dr. Burke performed my colonoscopy and removed two polyps that could have become serious. The entire experience — from the prep instructions to the follow-up — was professional and compassionate. No discomfort at all. I'm grateful I didn't put it off any longer.",
      condition: "Colorectal cancer screening",
      date: "February 2026",
    },
    {
      patientName: "Donna L.",
      age: 49,
      rating: 5,
      comment: "Dr. Patel helped me get my type 2 diabetes under control after years of struggling. She didn't just prescribe medication — she worked with me on my diet, referred me to the nutritionist, and followed up monthly. My A1C went from 9.2 to 6.7 in six months.",
      condition: "Type 2 diabetes",
      date: "May 2026",
    },
    {
      patientName: "George A.",
      age: 56,
      rating: 4,
      comment: "I came in with severe knee pain and was convinced I needed surgery. Dr. Okafor evaluated me thoroughly and recommended physical therapy and targeted exercises instead. Six months later, I'm back to hiking without pain. Outstanding care and very honest advice.",
      condition: "Knee osteoarthritis",
      date: "March 2026",
    },
  ]).onConflictDoNothing();

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
