// ============================================================================
// POWER HOUSE GYM — EDITABLE CONTENT, IMAGES & PRICING CONSTANTS
// Update any image URL, copy, price, schedule, or coach detail below.
// ============================================================================

export const IMAGES = {
  heroFloor: '/src/assets/images/hero_gym_floor_1796472066342.jpg',
  strengthBarbell: '/src/assets/images/strength_barbell_rack_1796472068506.jpg',
  conditioningTurf: '/src/assets/images/conditioning_turf_zone_1796472069000.jpg',
  coachVasu: '/src/assets/images/coach_vasu_portrait_1796472067139.jpg',
  coachAnanya: '/src/assets/images/coach_ananya_portrait_1796472067796.jpg',
  coachKarthik: '/src/assets/images/coach_karthik_portrait_1796472067609.jpg',
};

export const GYM_INFO = {
  name: 'POWER HOUSE GYM',
  shortName: 'POWER HOUSE',
  area: 'KPHB, Kukatpally, Hyderabad',
  address: '2nd Floor, Plaza Sapthagiri, Sri Sai Sapthagiri Residency, KPHB Bus Stop, Hyderabad 500072',
  phoneDisplay: '099484 73355',
  phoneHref: 'tel:+919948473355',
  whatsappNumber: '919948473355',
  whatsappText: 'Hi Power House Gym KPHB! I would like to book my free trial session.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Power+House+Gym+Plaza+Sapthagiri+KPHB+Bus+Stop+Hyderabad+500072',
  rating: '4.9',
  reviewCount: '380',
  hoursLabel: 'Open daily · Closes 9 PM',
  hoursDetail: 'Mon – Sun · 5:30 AM – 9:00 PM',
  slotsRemaining: 7,
  promoLabel: 'Limited Slots This Month',
};

export const NAV_LINKS = [
  { label: 'Plan Quiz', href: '#quiz' },
  { label: 'Programs', href: '#programs' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Location', href: '#contact' },
];

export const MARQUEE_WORDS = ['STRENGTH', 'DISCIPLINE', 'POWER', 'RESULTS'];

export const STATS = [
  { id: 'rating', value: 4.9, decimals: 1, suffix: '★', label: 'Google Rating', detail: 'Verified KPHB members' },
  { id: 'reviews', value: 380, decimals: 0, suffix: '+', label: 'Google Reviews', detail: 'Top-rated in Kukatpally' },
  { id: 'trainers', value: 12, decimals: 0, suffix: '', label: 'Certified Trainers', detail: 'Active floor coaching' },
  { id: 'members', value: 1450, decimals: 0, suffix: '+', label: 'Active Members', detail: 'Training every week' },
];

export const QUIZ_STEPS = {
  goals: [
    { id: 'fat_loss', title: 'Fat Loss', subtitle: 'Drop stubborn body fat while preserving lean strength' },
    { id: 'muscle_gain', title: 'Muscle Gain', subtitle: 'Structured hypertrophy and progressive overload' },
    { id: 'strength', title: 'Strength & Power', subtitle: 'Compound barbell lifts, PRs, and raw force' },
    { id: 'general_fitness', title: 'General Fitness', subtitle: 'Daily energy, mobility, posture, and stamina' },
  ],
  levels: [
    { id: 'beginner', title: 'Complete Beginner', subtitle: 'First time in a gym or returning after a long break' },
    { id: 'intermediate', title: 'Intermediate', subtitle: '6+ months lifting, ready for structured splits' },
    { id: 'advanced', title: 'Experienced Lifter', subtitle: 'Dialing in heavy compounds, macros, and peak form' },
  ],
  days: [
    { id: '3_days', title: '3 Days / Week', subtitle: 'Full-body efficiency for busy IT & student schedules' },
    { id: '5_days', title: '4–5 Days / Week', subtitle: 'Upper/Lower or Push-Pull-Legs for balanced progress' },
    { id: '6_days', title: '6 Days / Week', subtitle: 'High-volume dedicated athletic split' },
  ],
};

export const QUIZ_RECOMMENDATIONS = {
  fat_loss: {
    planName: 'Metabolic Burn & Strength Plan',
    recommendedTier: 'Pro Coaching (Quarterly)',
    split: 'Strength Circuits + Conditioning Turf + Indian Macro Deficit Plan',
    summary: 'Pairs 45-minute resistance sessions with high-output sled & metabolic finishers plus realistic home-cooked South Indian meal targets.',
    coachMatch: 'Ananya (Fat Loss & Functional)',
  },
  muscle_gain: {
    planName: 'Hypertrophy Volume Blueprint',
    recommendedTier: 'Pro Coaching (Quarterly)',
    split: 'Push / Pull / Legs + Progressive Overload Tracking',
    summary: 'Built around calibrated free weights, biomechanical machines, and protein-calibrated meal planning tracked weekly by our coaches.',
    coachMatch: 'Karthik (Hypertrophy & Nutrition)',
  },
  strength: {
    planName: 'Iron Foundation Power Block',
    recommendedTier: 'Elite 1-on-1 Coaching',
    split: 'Squat, Bench, Deadlift Focus + Accessory Stability',
    summary: 'Heavy compound programming with real-time bar-path feedback, warm-up ramp sets, and joint-safe progression.',
    coachMatch: 'Vasu (Head Strength Coach)',
  },
  general_fitness: {
    planName: 'Everyday Athlete Conditioning',
    recommendedTier: 'Starter Membership',
    split: 'Full-Body Strength + Mobility + Zone-2 Cardio',
    summary: 'Improves posture, stamina, and core resilience with zero intimidation and guided onboarding from day one.',
    coachMatch: 'Vasu & Floor Coaching Team',
  },
};

export const WHY_PILLARS = [
  {
    id: 'equipment',
    span: 'lg:col-span-2',
    iconName: 'Dumbbell',
    kicker: '01 · Hardware',
    title: 'Commercial-Grade Iron & Turf',
    description:
      'Calibrated Olympic barbells, competition benches, plate-loaded leverage machines, dumbbells up to 60 kg, and a dedicated sled conditioning lane with zero waiting.',
    metric: '12,400 Sq. Ft Floor',
  },
  {
    id: 'coaches',
    span: 'lg:col-span-1',
    iconName: 'ClipboardCheck',
    kicker: '02 · Accountability',
    title: 'Coaches Track Every Rep',
    description:
      'Our trainers do not stand on phones. Expect active form correction, load logs, and bi-weekly check-ins included.',
    metric: '1:12 Floor Ratio',
  },
  {
    id: 'diet',
    span: 'lg:col-span-1',
    iconName: 'Apple',
    kicker: '03 · Nutrition',
    title: 'Practical Indian Diet Guidance',
    description:
      'Macro frameworks built around rice, roti, eggs, paneer, and dal—sustainable nutrition without crash starvation.',
    metric: 'Weekly Macro Reviews',
  },
  {
    id: 'clean',
    span: 'lg:col-span-2',
    iconName: 'Sparkles',
    kicker: '04 · Environment',
    title: 'Spotless, Cool & Energetic Floor',
    description:
      'Sanitized rubber flooring, powerful climate ventilation, organized weight trees, and a focused playlist that keeps you moving from 5:30 AM to 9 PM.',
    metric: 'Cleaned 4x Daily',
  },
  {
    id: 'beginner',
    span: 'lg:col-span-1',
    iconName: 'ShieldCheck',
    kicker: '05 · First-Timers',
    title: 'Zero-Ego Beginner Onboarding',
    description:
      'Day-one movement screen, machine walkthroughs, and supportive spotters so your first gym experience feels effortless.',
    metric: '3-Session Guided Start',
  },
  {
    id: 'value',
    span: 'lg:col-span-2',
    iconName: 'BadgePercent',
    kicker: '06 · Value',
    title: 'Transparent KPHB Pricing',
    description:
      'No hidden maintenance fees or pushy upsells. Everything you need to transform—floor access, assessment, and form coaching—starts under ₹1,500/month.',
    metric: 'No Hidden Charges',
  },
];

export const PROGRAMS = [
  {
    id: 'personal-training',
    title: 'Personal Training',
    tag: '1-on-1 Coaching',
    duration: '60 Min Sessions',
    intensity: 'Tailored to You',
    image: IMAGES.coachVasu,
    shortDesc: 'Dedicated coach guiding every rep, tempo, warm-up, and weekly body composition checkpoint.',
    outcomes: [
      'Custom 12-week strength & body-recomp roadmap',
      'Real-time biomechanical form correction',
      'Weekly WhatsApp nutrition & step accountability',
    ],
  },
  {
    id: 'strength-muscle',
    title: 'Strength & Muscle',
    tag: 'Hypertrophy',
    duration: '60–75 Min',
    intensity: 'Progressive Load',
    image: IMAGES.strengthBarbell,
    shortDesc: 'Science-backed progressive overload combining heavy barbell compounds with targeted machine isolation.',
    outcomes: [
      '4-day or 5-day structured training logbook',
      'Compound mastery: Squat, Deadlift, Bench, Overhead Press',
      'Symmetry & weak-point hypertrophy blocks',
    ],
  },
  {
    id: 'fat-loss',
    title: 'Fat Loss Transformation',
    tag: 'Metabolic Recomp',
    duration: '50 Min',
    intensity: 'High Output',
    image: IMAGES.coachAnanya,
    shortDesc: 'Preserve hard-earned muscle while torching body fat through strength circuits and realistic calorie deficits.',
    outcomes: [
      'Sustainable Indian home-food macro playbook',
      'Bi-weekly waist, scale & strength trend tracking',
      'High-burn conditioning finishers without joint burnout',
    ],
  },
  {
    id: 'cardio-functional',
    title: 'Cardio & Functional',
    tag: 'Athletic Engine',
    duration: '45 Min',
    intensity: 'Conditioning',
    image: IMAGES.conditioningTurf,
    shortDesc: 'Sled pushes, kettlebell complexes, battle ropes, and agility drills to build unstoppable stamina.',
    outcomes: [
      'VO2 max & heart-rate recovery conditioning',
      'Core stability, rotational power, and mobility',
      'Ideal for corporate athletes & weekend sports players',
    ],
  },
  {
    id: 'diet-nutrition',
    title: 'Diet & Nutrition',
    tag: 'Fuel & Recovery',
    duration: 'Ongoing Plan',
    intensity: 'Habit-Based',
    image: IMAGES.heroFloor,
    shortDesc: 'Practical meal structuring for vegetarian and non-vegetarian kitchens so results actually stick.',
    outcomes: [
      'Exact protein & calorie targets based on your BMR',
      'Pre/post-workout meal timing & hydration guide',
      'Dining-out & festival survival adjustments',
    ],
  },
];

export const TIMETABLE = {
  Mon: [
    { id: 'mon-m1', period: 'Morning', time: '06:00 AM – 07:15 AM', title: 'Upper Body Strength & Posture', coach: 'Vasu', spots: '4 slots left' },
    { id: 'mon-m2', period: 'Morning', time: '07:30 AM – 08:30 AM', title: 'Fat Loss Metabolic Circuit', coach: 'Ananya', spots: '6 slots left' },
    { id: 'mon-e1', period: 'Evening', time: '05:30 PM – 06:45 PM', title: 'Push Hypertrophy Block', coach: 'Karthik', spots: '3 slots left' },
    { id: 'mon-e2', period: 'Evening', time: '07:15 PM – 08:30 PM', title: 'Beginner Barbell Foundations', coach: 'Vasu', spots: '5 slots left' },
  ],
  Tue: [
    { id: 'tue-m1', period: 'Morning', time: '06:00 AM – 07:00 AM', title: 'Sled & Turf Conditioning', coach: 'Ananya', spots: '5 slots left' },
    { id: 'tue-m2', period: 'Morning', time: '08:00 AM – 09:15 AM', title: 'Lower Body Power & Mobility', coach: 'Vasu', spots: '7 slots left' },
    { id: 'tue-e1', period: 'Evening', time: '06:00 PM – 07:15 PM', title: 'Pull & Back Width Focus', coach: 'Karthik', spots: '4 slots left' },
    { id: 'tue-e2', period: 'Evening', time: '07:30 PM – 08:30 PM', title: 'Core & Kettlebell Burn', coach: 'Ananya', spots: '6 slots left' },
  ],
  Wed: [
    { id: 'wed-m1', period: 'Morning', time: '06:15 AM – 07:30 AM', title: 'Deadlift & Posterior Chain', coach: 'Vasu', spots: '3 slots left' },
    { id: 'wed-m2', period: 'Morning', time: '08:00 AM – 09:00 AM', title: 'Zone-2 Engine & Mobility', coach: 'Arjun', spots: '8 slots left' },
    { id: 'wed-e1', period: 'Evening', time: '05:30 PM – 06:45 PM', title: 'Shoulders & Arms Hypertrophy', coach: 'Karthik', spots: '5 slots left' },
    { id: 'wed-e2', period: 'Evening', time: '07:15 PM – 08:30 PM', title: 'Full-Body Fat Torch', coach: 'Ananya', spots: '4 slots left' },
  ],
  Thu: [
    { id: 'thu-m1', period: 'Morning', time: '06:00 AM – 07:15 AM', title: 'Squat Mechanics & Core', coach: 'Vasu', spots: '5 slots left' },
    { id: 'thu-m2', period: 'Morning', time: '07:30 AM – 08:30 AM', title: 'Athletic Agility & Ropes', coach: 'Ananya', spots: '6 slots left' },
    { id: 'thu-e1', period: 'Evening', time: '06:00 PM – 07:15 PM', title: 'Upper Strength & Bench Press', coach: 'Vasu', spots: '2 slots left' },
    { id: 'thu-e2', period: 'Evening', time: '07:30 PM – 08:45 PM', title: 'Leg Hypertrophy Session', coach: 'Karthik', spots: '5 slots left' },
  ],
  Fri: [
    { id: 'fri-m1', period: 'Morning', time: '06:00 AM – 07:15 AM', title: 'Full-Body Compound Mix', coach: 'Vasu', spots: '4 slots left' },
    { id: 'fri-m2', period: 'Morning', time: '08:00 AM – 09:00 AM', title: 'Metabolic Sled Challenge', coach: 'Ananya', spots: '5 slots left' },
    { id: 'fri-e1', period: 'Evening', time: '05:30 PM – 06:45 PM', title: 'Back & Biceps Density', coach: 'Karthik', spots: '3 slots left' },
    { id: 'fri-e2', period: 'Evening', time: '07:15 PM – 08:30 PM', title: 'Friday Night Iron Club', coach: 'Vasu', spots: '6 slots left' },
  ],
  Sat: [
    { id: 'sat-m1', period: 'Morning', time: '06:30 AM – 08:00 AM', title: 'Weekend PR & Technique Clinic', coach: 'Vasu', spots: '4 slots left' },
    { id: 'sat-m2', period: 'Morning', time: '08:30 AM – 09:30 AM', title: 'Partner Turf Conditioning', coach: 'Ananya', spots: '6 slots left' },
    { id: 'sat-e1', period: 'Evening', time: '05:00 PM – 06:15 PM', title: 'Weak-Point Isolation & Core', coach: 'Karthik', spots: '7 slots left' },
    { id: 'sat-e2', period: 'Evening', time: '06:30 PM – 07:45 PM', title: 'Mobility & Recovery Flow', coach: 'Arjun', spots: '8 slots left' },
  ],
  Sun: [
    { id: 'sun-m1', period: 'Morning', time: '07:00 AM – 08:30 AM', title: 'Open Floor + Nutrition Q&A', coach: 'Karthik', spots: '9 slots left' },
    { id: 'sun-m2', period: 'Morning', time: '09:00 AM – 10:15 AM', title: 'Active Recovery & Stretching', coach: 'Arjun', spots: '8 slots left' },
    { id: 'sun-e1', period: 'Evening', time: '05:00 PM – 06:30 PM', title: 'Sunday Reset Conditioning', coach: 'Ananya', spots: '6 slots left' },
    { id: 'sun-e2', period: 'Evening', time: '06:45 PM – 08:00 PM', title: 'Open Gym Assisted Lifting', coach: 'Vasu', spots: '7 slots left' },
  ],
};

export const TRANSFORMATIONS = [
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    age: 28,
    role: 'Software Engineer, Madhapur',
    duration: '16 Weeks',
    headline: '-18 kg Fat Loss & Pain-Free Back',
    beforeStat: '94 kg · 29% Body Fat',
    afterStat: '76 kg · 15% Body Fat',
    beforeImage: IMAGES.conditioningTurf,
    afterImage: IMAGES.heroFloor,
    story:
      'Long desk hours left me lethargic at 94 kg. Vasu fixed my squat and deadlift mechanics in week one, and with simple home-cooked calorie targets I dropped 18 kg without giving up weekend biryani.',
  },
  {
    id: 'sneha',
    name: 'Sneha Madhavan',
    age: 25,
    role: 'Product Designer, KPHB',
    duration: '12 Weeks',
    headline: '-11 kg & First Strict Pull-Ups',
    beforeStat: '71 kg · Zero Lifting History',
    afterStat: '60 kg · 3 Strict Pull-Ups',
    beforeImage: IMAGES.strengthBarbell,
    afterImage: IMAGES.coachAnanya,
    story:
      'Power House was my very first gym. Everyone made me feel comfortable right away, corrected every dumbbell row, and helped me build confidence I never knew I had.',
  },
  {
    id: 'vikram',
    name: 'Vikram Reddy',
    age: 24,
    role: 'Graduate Student, JNTU',
    duration: '20 Weeks',
    headline: '+9 kg Lean Muscle Gain',
    beforeStat: '59 kg · Hardgainer',
    afterStat: '68 kg · Athletic Frame',
    beforeImage: IMAGES.heroFloor,
    afterImage: IMAGES.coachKarthik,
    story:
      'I spun my wheels for a year before joining here. Karthik structured a 5-day progressive overload log and bumped my daily protein to 140g. My bench jumped from 40 kg to 85 kg.',
  },
  {
    id: 'deepak',
    name: 'Deepak Nair',
    age: 34,
    role: 'Operations Lead, Kukatpally',
    duration: '14 Weeks',
    headline: 'Squat 60 kg → 140 kg & -9 kg Waist',
    beforeStat: '88 kg · High Stress',
    afterStat: '79 kg · Peak Stamina',
    beforeImage: IMAGES.conditioningTurf,
    afterImage: IMAGES.strengthBarbell,
    story:
      'The 6 AM atmosphere here is unmatched in Kukatpally. Clean floor, zero ego, and coaches who genuinely remember your previous week’s numbers.',
  },
];

export const COACHES = [
  {
    id: 'vasu',
    name: 'Vasu',
    role: 'Head Strength & Conditioning Coach',
    specialty: 'Barbell Mechanics · Body Recomp',
    image: IMAGES.coachVasu,
    certification: 'NSCA-CSCS · K11 Certified',
    experience: '9+ Years · 420+ Clients Coached',
    quote: 'Master the basics with relentless consistency and the weights will follow.',
  },
  {
    id: 'ananya',
    name: 'Ananya',
    role: 'Fat Loss & Functional Specialist',
    specialty: 'Metabolic Conditioning · Women’s Strength',
    image: IMAGES.coachAnanya,
    certification: 'ACE-CPT · Functional Movement Screen L2',
    experience: '6+ Years · Marathon & Turf Coach',
    quote: 'First-day nerves vanish the moment you hit your first clean set with proper form.',
  },
  {
    id: 'karthik',
    name: 'Karthik',
    role: 'Hypertrophy & Sports Nutrition Coach',
    specialty: 'Lean Muscle · Indian Macro Planning',
    image: IMAGES.coachKarthik,
    certification: 'ISSA Master Trainer · Sports Nutritionist',
    experience: '7+ Years · Physique Prep',
    quote: 'You do not need bland food to get lean—you need precision, patience, and progressive overload.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'starter',
    name: 'Starter Access',
    subtitle: 'Full iron floor, cardio & locker access',
    prices: { monthly: 1799, quarterly: 4499, annual: 13999 },
    perMonth: { monthly: 1799, quarterly: 1500, annual: 1167 },
    bestValue: false,
    features: [
      'Full gym floor access (5:30 AM – 9:00 PM)',
      'Day-1 movement screen & orientation',
      'General floor trainer form assistance',
      'Locker, shower & chilled water access',
    ],
  },
  {
    id: 'pro',
    name: 'Pro Transformation',
    subtitle: 'Most popular for guided fat loss & muscle',
    prices: { monthly: 2999, quarterly: 7499, annual: 22999 },
    perMonth: { monthly: 2999, quarterly: 2500, annual: 1917 },
    bestValue: true,
    features: [
      'Everything in Starter Access',
      'Custom workout split updated every 4 weeks',
      'Personalized Indian macro & diet blueprint',
      'Bi-weekly body composition & progress review',
      'Priority access to turf conditioning slots',
    ],
  },
  {
    id: 'elite',
    name: 'Elite 1-on-1 Coaching',
    subtitle: 'Dedicated personal trainer every session',
    prices: { monthly: 6999, quarterly: 18499, annual: 59999 },
    perMonth: { monthly: 6999, quarterly: 6166, annual: 5000 },
    bestValue: false,
    features: [
      'Everything in Pro Transformation',
      '16 dedicated 1-on-1 coached sessions / month',
      'Real-time rep tracking with Vasu, Ananya, or Karthik',
      'Daily WhatsApp meal & recovery check-ins',
      'Flexible travel freeze (up to 30 days/year)',
    ],
  },
];

export const COMPARE_ROWS = [
  { feature: 'Full Floor & Turf Access (5:30 AM – 9 PM)', starter: 'Included', pro: 'Included', elite: 'Included' },
  { feature: 'Day-1 Form & Mobility Screen', starter: 'Included', pro: 'Included', elite: 'Included' },
  { feature: 'Custom 4-Week Workout Split', starter: '—', pro: 'Included', elite: 'Included' },
  { feature: 'Personalized Indian Diet & Macro Chart', starter: '—', pro: 'Included', elite: 'Daily Adjusted' },
  { feature: 'Bi-Weekly Body Composition Check-In', starter: '—', pro: 'Included', elite: 'Weekly' },
  { feature: 'Dedicated 1-on-1 Personal Trainer', starter: '—', pro: 'Optional Add-on', elite: '16 Sessions / Mo' },
  { feature: 'Membership Freeze Option', starter: '—', pro: '15 Days / Yr', elite: '30 Days / Yr' },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'Strength',
    title: 'Calibrated Squat Racks & Olympic Platforms',
    caption: 'Heavy compound zone lit for focus from 5:30 AM.',
    image: IMAGES.heroFloor,
    tall: true,
  },
  {
    id: 'g2',
    category: 'Training',
    title: 'Chalk, Knurling & Heavy Pulls',
    caption: 'Competition-grade steel barbells and bumper plates.',
    image: IMAGES.strengthBarbell,
    tall: false,
  },
  {
    id: 'g3',
    category: 'Cardio',
    title: 'Pro Sled Turf & Conditioning Lane',
    caption: '25-meter high-density turf for sled drives and metabolic finishers.',
    image: IMAGES.conditioningTurf,
    tall: true,
  },
  {
    id: 'g4',
    category: 'Vibes',
    title: 'Coach Vasu — Floor Leadership',
    caption: 'Hands-on cueing and encouraging energy every single shift.',
    image: IMAGES.coachVasu,
    tall: false,
  },
  {
    id: 'g5',
    category: 'Training',
    title: 'Kettlebell & Functional Bay',
    caption: 'Guided fat-loss and athletic mobility coaching.',
    image: IMAGES.coachAnanya,
    tall: false,
  },
  {
    id: 'g6',
    category: 'Strength',
    title: 'Dumbbell Row & Hypertrophy Zone',
    caption: 'Up to 60 kg pairs with spacious mirrors and dedicated benches.',
    image: IMAGES.coachKarthik,
    tall: true,
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    reviewer: 'Sai Charan T.',
    meta: 'Local Guide · 24 reviews · 2 weeks ago',
    rating: 5,
    theme: 'Easy-to-talk-to Coach & Form Correction',
    quote:
      'Best gym near KPHB Bus Stop by a mile. Coach Vasu is super easy to talk to—he spotted my rounded lower back on deadlifts on day two and corrected my brace immediately. Zero attitude, pure support.',
  },
  {
    id: 'r2',
    reviewer: 'Niharika V.',
    meta: 'Member for 8 months · 1 month ago',
    rating: 5,
    theme: 'Comfortable First-Gym Experience',
    quote:
      'As someone who was terrified of walking into a weight room, Power House made my first gym experience genuinely comfortable. Ananya walked me through every machine and never rushed me.',
  },
  {
    id: 'r3',
    reviewer: 'Prashanth Rao',
    meta: 'Local Guide · 41 reviews · 3 weeks ago',
    rating: 5,
    theme: 'Clean & Energetic Environment',
    quote:
      'Super clean and energetic environment even at peak 7 PM rush. Plates are always racked, AC circulation is solid, and everyone around you actually trains hard and respects the space.',
  },
  {
    id: 'r4',
    reviewer: 'Harsha Vardhan',
    meta: 'Member for 1 year · 5 days ago',
    rating: 5,
    theme: 'Positive Atmosphere & Real Results',
    quote:
      'Such a positive atmosphere here in Kukatpally. Coaches genuinely track your numbers and check in if you miss two days. Down 12 kg since January and still hitting PRs.',
  },
  {
    id: 'r5',
    reviewer: 'Meghana S.',
    meta: 'Member for 5 months · 3 weeks ago',
    rating: 5,
    theme: 'Proper Form Correction',
    quote:
      'Worth every rupee. Instead of leaving beginners on treadmills, they teach proper squat, hinge, and push form from day one. Easily deserves its 4.9 rating.',
  },
];

export const FAQS = [
  {
    q: 'How does the Free Trial session work?',
    a: 'Book your slot below or message us on WhatsApp. You get a full 60-minute guided floor session with a coach—including a quick movement check, equipment tour, and a sample workout tailored to your goal with zero obligation.',
  },
  {
    q: 'I have never lifted weights before. Will I get proper guidance?',
    a: 'Yes! Over 40% of our members started as complete beginners. Every new joiner gets a 3-session guided onboarding covering safe form, machine settings, and a realistic starter split.',
  },
  {
    q: 'What are the gym timings and peak hours?',
    a: 'We are open daily from 5:30 AM to 9:00 PM (including Sundays). Peak energy is 6:30–8:30 AM and 6:00–8:00 PM, while 10:00 AM–4:30 PM is ultra-quiet if you prefer wide-open racks.',
  },
  {
    q: 'Where exactly is Power House Gym located in KPHB?',
    a: 'We are on the 2nd Floor of Plaza Sapthagiri, Sri Sai Sapthagiri Residency, right at KPHB Bus Stop, Kukatpally, Hyderabad 500072—easy 2-minute walk from KPHB Metro Station with two-wheeler and car parking nearby.',
  },
  {
    q: 'Do you provide Indian diet plans with memberships?',
    a: 'Yes! Pro Transformation and Elite 1-on-1 plans include customized vegetarian and non-vegetarian Indian meal charts built around your household food and calorie targets.',
  },
  {
    q: 'Can I pause or freeze my quarterly/annual membership if I travel?',
    a: 'Yes—Quarterly plans include up to 15 freeze days and Annual plans include up to 30 freeze days when notified in advance at the front desk.',
  },
];
