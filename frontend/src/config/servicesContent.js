/** Services page — aligned with What We Offer */

export const SERVICES_INTRO = {
  title: 'Find Your Perfect',
  highlight: 'Program',
}

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services', icon: 'target' },
  { id: 'training', label: 'Training', icon: 'user' },
  { id: 'recovery-wellness', label: 'Recovery & Wellness', icon: 'brain' },
]

/** Enquiry form — “I'm interested in” dropdown */
export const ENQUIRY_INTEREST_OPTIONS = [
  ...SERVICE_CATEGORIES.map(({ id, label }) => ({ value: id, label })),
  { value: 'membership', label: 'Membership' },
  { value: 'trial', label: 'Free Trial' },
  { value: 'corporate', label: 'Corporate Plan' },
  { value: 'other', label: 'Other' },
]

export const SERVICE_ITEMS = [
  {
    id: 'joint-friendly-cardio',
    category: 'training',
    title: 'Joint Friendly Cardio',
    tagline: 'Low impact, high endurance',
    cardDescription: 'Low-impact cardio for stamina — easy on joints, great for endurance.',
    description:
      'Build cardiovascular stamina with low-impact machines and coached pacing — easier on knees and hips while still pushing your endurance at CLUB ZENO.',
    highlights: [
      'Joint-friendly cardio options',
      'Improves stamina and heart health',
      'Ideal for beginners and active recovery days',
      'Coach-guided intensity',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780300324/355f62d7-5888-471b-9647-8b45d9b839be.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'kettlebell',
    category: 'training',
    title: 'Kettlebell',
    tagline: 'Functional strength & power',
    cardDescription: 'Functional strength and conditioning with expert kettlebell training.',
    description:
      'Train with kettlebells for full-body strength, conditioning, and athletic power. Our coaches teach safe swings, cleans, and complexes scaled to your level.',
    highlights: [
      'Full-body functional training',
      'Strength, power & conditioning',
      'Form-focused coaching',
      'Scalable for all experience levels',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780299427/60b318a1-a089-43c3-b33a-55e7e22ff356.png',
    imagePosition: 'center top',
    imageFitDesktop: 'contain',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'weight-lifting',
    category: 'training',
    title: 'Weight Lifting',
    tagline: 'Build real strength',
    cardDescription: 'Barbell and free-weight training to build strength, muscle, and power.',
    description:
      'Barbell and free-weight sessions focused on building strength, muscle, and power — with coaches watching your form on every heavy set.',
    highlights: [
      'Barbell & free-weight training',
      'Strength and muscle development',
      '1:1 form correction',
      'Progressive overload programming',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780298565/25b5715c-34bb-498e-ab24-77e5945d455a.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'resistance',
    category: 'training',
    title: 'Resistance Training',
    tagline: 'Machines, cables & free weights',
    cardDescription: 'Machines, cables, and free weights for serious muscle building.',
    description:
      'Use machines, cables, and free weights in structured resistance sessions — built for hypertrophy, strength, and balanced muscle development.',
    highlights: [
      'Machines, cables & free weights',
      'Muscle building & toning',
      'Prescribed sets and reps',
      'Coach-monitored performance',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780300147/d2f58e2e-04d0-4574-bce7-6f70c6172dda.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'recovery',
    category: 'recovery-wellness',
    title: 'Recovery',
    tagline: 'Recharge between sessions',
    cardDescription: 'Recovery zone to recharge muscles and cut soreness.',
    description:
      'Use our recovery zone for stretching, mobility, and coached cool-downs — so you train harder, recover faster, and stay consistent.',
    highlights: [
      'Guided stretching & mobility',
      'Reduces soreness between sessions',
      'Supports injury prevention',
      'Pairs with heavy training days',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780300054/a12011b1-ae03-4b02-979c-bbd5ce74fa80.png',
    duration: '20 min',
    level: 'All members',
  },
  {
    id: 'pilates',
    category: 'training',
    title: 'Slider Pilates',
    tagline: 'Core control & balance',
    cardDescription: 'Slider pilates for core strength, balance, and controlled movement.',
    description:
      'Slider pilates sessions build deep core strength, hip stability, and controlled movement — improving posture and supporting your lifts.',
    highlights: [
      'Slider-based pilates work',
      'Core strength & stability',
      'Better balance and posture',
      'Complements strength training',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780299824/07114ecb-17ff-479d-80e0-3960eddf582e.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'air-resistance-cardio',
    category: 'training',
    title: 'Air Resistance Cardio',
    tagline: 'Row hard, breathe easy',
    cardDescription:
      'Rowing and air-resistance cardio to build stamina with smooth, joint-friendly effort.',
    description:
      'Rowing and air-resistance cardio build stamina with smooth, scalable effort — great for fat burn and endurance without pounding your joints.',
    highlights: [
      'Air-resistance rowing & cardio',
      'Low-impact endurance training',
      'Scalable intensity',
      'Full-body cardio conditioning',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1781504229/cf2b1ae3-0d2d-46d5-9a08-5fb568bea6b7.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'structural-compound-lift',
    category: 'training',
    title: 'Compound Lifts',
    tagline: 'Squat, hinge, press, pull',
    cardDescription:
      'Barbell squats and compound lifts coached for strength, form, and real-world power.',
    description:
      'Barbell squats and compound lifts coached for strength, form, and real-world power — the foundation of serious training at CLUB ZENO.',
    highlights: [
      'Squats, hinges & compound patterns',
      'Strength and real-world power',
      'Close coach supervision',
      'Safe progression on the barbell',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1781504282/d767fd2b-4623-4339-99b2-fd4eceee6dd7.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'animal-flow',
    category: 'training',
    title: 'Animal Flow',
    tagline: 'Move with control',
    cardDescription: 'Ground-based bodyweight flows for mobility, control, and athletic movement.',
    description:
      'Ground-based bodyweight flows that improve mobility, coordination, and athletic movement — a dynamic complement to lifting and cardio.',
    highlights: [
      'Ground-based movement flows',
      'Mobility & body control',
      'Athletic coordination',
      'No equipment needed',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1781504348/f7f0eafd-2a54-4b29-b0dc-e2ed634927e0.png',
    duration: '20 min',
    level: 'All levels',
  },
  {
    id: 'nutrition-coaching',
    category: 'recovery-wellness',
    title: 'Nutrition Coaching',
    tagline: 'Fuel your results',
    cardDescription:
      'Practical nutrition guidance for muscle gain, fat loss, and sustainable eating.',
    description:
      'Get practical nutrition guidance aligned with your training — muscle gain, fat loss, or maintenance. Learn meal timing, portion habits, and sustainable eating for Nagpur’s busy schedule.',
    highlights: [
      'Goal-based meal planning support',
      'Fat loss & muscle gain strategies',
      'Simple, local-food friendly advice',
      'Works with your training program',
    ],
    image:
      'https://res.cloudinary.com/dbzeao0ff/image/upload/v1780316263/e58035d7-73fb-4b7e-adcb-d2480638acb6.png',
    mobileOnlyCard: true,
    duration: '20 min',
    level: 'All members',
  },
]

export function getServicesByCategory(categoryId) {
  if (categoryId === 'all') return SERVICE_ITEMS
  return SERVICE_ITEMS.filter((s) => s.category === categoryId)
}

export const SERVICE_SECTIONS = [
  { id: 'training', label: 'Training', icon: 'user' },
  { id: 'recovery-wellness', label: 'Recovery & Wellness', icon: 'brain' },
]
