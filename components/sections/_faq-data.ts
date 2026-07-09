// FAQ page content, verbatim from references/bridgeway-page-copy.md (FAQ block). 15 raw categories consolidated to 9; raw categories 4-6 feed COURSE_MATRIX.

export type FaqQuestion = { id: string; q: string; a: string[] };
export type FaqCategory = { id: string; num: string; title: string; ctas: string[]; questions: FaqQuestion[] };
export type MatrixSegment = { id: string; title: string; ctaLabel: string; values: string[] };

export const FAQ_HERO = {
  eyebrow: "FAQ",
  headline: "Clear answers before you start",
  sub: "Everything most learners and parents want to know about courses, levels, schedules, payments, platform access, and what happens after enrollment.",
  body: "If you are comparing options, use this page to get clear answers quickly. If you already know you want a more structured path, use Get Started and we will guide you to the right course.",
  ctas: ["Get Started", "Talk to us on WhatsApp"],
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    num: "01",
    title: "Getting Started",
    ctas: ["Get Started", "Talk to us on WhatsApp"],
    questions: [
      {
        id: "getting-started-q01",
        q: "What is Bridgeway?",
        a: ["Bridgeway is an online English academy with live classes, clear level structure, and courses for kids, teens, and adults."],
      },
      {
        id: "getting-started-q02",
        q: "Is Bridgeway online or in person?",
        a: ["Bridgeway is online. Learners join live classes from home through the Bridgeway learning system."],
      },
      {
        id: "getting-started-q03",
        q: "Who is Bridgeway for?",
        a: ["Bridgeway is built for three main segments: kids, teens, and adults."],
      },
      {
        id: "getting-started-q04",
        q: "What is the best first step if I am new?",
        a: ["The best first step is usually Get Started if you want a guided route, or Take Free Level Test if you want a clearer idea of your current level first."],
      },
      {
        id: "getting-started-q05",
        q: "What is the difference between Get Started and the free level test?",
        a: [
          "Get Started is the guided route. It helps match you to the right course based on who the course is for, your goals, and your current level.",
          "The free level test gives you an estimated level and helps reduce guesswork before choosing.",
        ],
      },
      {
        id: "getting-started-q06",
        q: "Do I need to know my level before I contact you?",
        a: ["No. You can start with Get Started even if you are not sure of your level."],
      },
      {
        id: "getting-started-q07",
        q: "Can I join Bridgeway from anywhere in Moldova?",
        a: ["Yes. Bridgeway is online, so learners across Moldova can join from home."],
      },
      {
        id: "getting-started-q08",
        q: "Can I still join if I am outside Moldova?",
        a: ["Bridgeway is currently structured first for learners in Moldova. If you are joining from elsewhere, use Get Started and we will confirm what is possible."],
      },
    ],
  },
  {
    id: "levels-placement",
    num: "02",
    title: "Levels and Placement",
    ctas: ["Take Free Level Test", "Get Started"],
    questions: [
      {
        id: "levels-placement-q01",
        q: "Do you follow CEFR levels?",
        a: ["Yes. Bridgeway uses a CEFR-based structure."],
      },
      {
        id: "levels-placement-q02",
        q: "What levels do you cover?",
        a: ["Kids: Pre-A1 to B2+", "Teens and Adults: A1 to C2"],
      },
      {
        id: "levels-placement-q03",
        q: "What is the free level test?",
        a: ["It is a free online English test that helps estimate your current level and support the right course recommendation."],
      },
      {
        id: "levels-placement-q04",
        q: "How long does the test take?",
        a: ["The test is designed to take around 5–10 minutes."],
      },
      {
        id: "levels-placement-q05",
        q: "Do I need to register before starting the test?",
        a: ["No. You do not need to register to begin the test."],
      },
      {
        id: "levels-placement-q06",
        q: "Is the test enough to decide my final course?",
        a: ["The test is a strong starting point, but final course fit is also based on age, stage, goals, and best-fit availability."],
      },
      {
        id: "levels-placement-q07",
        q: "What happens if I do not know my level at all?",
        a: ["That is exactly why the free level test exists. If needed, the guided enrollment route can also help confirm the best path."],
      },
      {
        id: "levels-placement-q08",
        q: "Why does placement matter so much?",
        a: ["Because starting at the wrong level usually creates the wrong pace, lower confidence, weaker participation, and slower progress."],
      },
      {
        id: "levels-placement-q09",
        q: "What are bridge levels like A2+ or B2+?",
        a: ["They are intermediate stages used where relevant to create a more precise route through the level system."],
      },
      {
        id: "levels-placement-q10",
        q: "Can I choose my own level if I want to?",
        a: ["You can share your preference, but Bridgeway uses placement logic to reduce the risk of starting in the wrong course."],
      },
      {
        id: "levels-placement-q11",
        q: "Are children placed by age only?",
        a: ["No. Placement is based on age and level."],
      },
    ],
  },
  {
    id: "courses-formats",
    num: "03",
    title: "Courses and Formats",
    ctas: ["See Courses", "Get Started"],
    questions: [
      {
        id: "courses-formats-q01",
        q: "What kinds of courses do you offer?",
        a: [
          "Bridgeway offers:",
          "group courses",
          "private lessons",
          "Speaking Club",
          "intensive courses",
          "corporate English as a consultative option",
        ],
      },
      {
        id: "courses-formats-q02",
        q: "What is the main course format at Bridgeway?",
        a: ["The main path is the group course format for each segment."],
      },
      {
        id: "courses-formats-q03",
        q: "Do you offer classes for children?",
        a: ["Yes. Bridgeway offers kids courses, kids private lessons, and kids speaking options where relevant."],
      },
      {
        id: "courses-formats-q04",
        q: "Do you offer classes for teenagers?",
        a: ["Yes. Bridgeway offers teen group courses, teen private lessons, teen Speaking Club, and an intensive route where relevant."],
      },
      {
        id: "courses-formats-q05",
        q: "Do you offer classes for adults?",
        a: ["Yes. Bridgeway offers adult group courses, adult private lessons, adult Speaking Club, and an intensive route."],
      },
      {
        id: "courses-formats-q06",
        q: "Do you offer Business English?",
        a: ["Corporate English is available as a consultative option. Use Get Started or contact us directly for that route."],
      },
      {
        id: "courses-formats-q07",
        q: "Do you offer exam preparation?",
        a: ["If you need exam-focused support, tell us in Get Started and we will guide you toward the best current option."],
      },
      {
        id: "courses-formats-q08",
        q: "What is the difference between a group course and private lessons?",
        a: [
          "Group courses are the main structured route with a fixed rhythm, small groups, and clearer group progression.",
          "Private lessons are one-to-one and better for learners who need more flexibility, more personal attention, or a more tailored pace.",
        ],
      },
      {
        id: "courses-formats-q09",
        q: "What is Speaking Club?",
        a: ["Speaking Club is a lighter monthly format designed to help learners practise speaking more regularly and keep English active."],
      },
      {
        id: "courses-formats-q10",
        q: "Is Speaking Club a full course?",
        a: ["No. Speaking Club is a speaking-focused format, not the main full-course path."],
      },
      {
        id: "courses-formats-q11",
        q: "What is an intensive course?",
        a: ["An intensive course is a shorter, more concentrated path with a stronger weekly rhythm than the standard course."],
      },
      {
        id: "courses-formats-q12",
        q: "Is there a speaking format for children?",
        a: ["Yes. Kids Speaking Club is available for children who already have some English base and need more speaking practice."],
      },
    ],
  },
  {
    id: "classes-schedule",
    num: "04",
    title: "Classes and Schedule",
    ctas: ["Get Started", "Talk to us on WhatsApp"],
    questions: [
      {
        id: "classes-schedule-q01",
        q: "Are classes live?",
        a: ["Yes. Bridgeway’s courses are built around live online teaching."],
      },
      {
        id: "classes-schedule-q02",
        q: "What time zone do you use?",
        a: ["All times should be shown in Europe/Chișinău time (EET)."],
      },
      {
        id: "classes-schedule-q03",
        q: "Will I know my exact timetable before paying?",
        a: ["Where the timetable is already fixed, you will see the relevant course schedule. If final group assignment is still being matched, the exact group and timetable are confirmed within 1 business day after enrollment."],
      },
      {
        id: "classes-schedule-q04",
        q: "Do new groups start regularly?",
        a: ["Yes. New groups start regularly based on segment, level, and availability."],
      },
      {
        id: "classes-schedule-q05",
        q: "Can I choose mornings or evenings?",
        a: ["Bridgeway works across available timetables, and best-fit group timing depends on availability."],
      },
      {
        id: "classes-schedule-q06",
        q: "What if I miss a group class?",
        a: ["Group classes are not generally reprogrammed. Where available, recordings and platform continuity help the learner stay aligned."],
      },
      {
        id: "classes-schedule-q07",
        q: "What if I miss a private lesson?",
        a: ["Private lessons can be rescheduled with notice and valid reason according to policy."],
      },
      {
        id: "classes-schedule-q08",
        q: "Can I change groups later?",
        a: ["Only in special cases, if there is availability and the change is approved operationally. It should not be expected as an automatic right."],
      },
      {
        id: "classes-schedule-q09",
        q: "Can I pause my course?",
        a: ["Pause is not offered as a general public promise."],
      },
      {
        id: "classes-schedule-q10",
        q: "Do you give homework?",
        a: ["Yes. Homework is used as useful reinforcement, not as decorative extra work."],
      },
      {
        id: "classes-schedule-q11",
        q: "Do lessons happen every week?",
        a: ["Yes, according to the course format you join."],
      },
    ],
  },
  {
    id: "prices-payments-refunds",
    num: "05",
    title: "Prices, Payments, and Refunds",
    ctas: ["Read Refund Policy", "Talk to us on WhatsApp"],
    questions: [
      {
        id: "prices-payments-refunds-q01",
        q: "In what currency do you show prices?",
        a: ["Bridgeway shows prices in MDL."],
      },
      {
        id: "prices-payments-refunds-q02",
        q: "Are prices visible before I enroll?",
        a: ["Yes. Product pages show the price for defined products."],
      },
      {
        id: "prices-payments-refunds-q03",
        q: "Is there a registration fee?",
        a: ["A registration fee is included in the published course price."],
      },
      {
        id: "prices-payments-refunds-q04",
        q: "Can group courses be paid in instalments?",
        a: ["Yes. Group courses can be paid in 2 instalments."],
      },
      {
        id: "prices-payments-refunds-q05",
        q: "Can I pay online?",
        a: ["Yes. The enrollment flow is designed for secure online payment."],
      },
      {
        id: "prices-payments-refunds-q06",
        q: "Do private lessons and Speaking Club have fixed prices?",
        a: [
          "Yes.",
          "Private lessons: 520 MDL per lesson or 4900 MDL per 10-lesson pack.",
          "Speaking Club: 790 MDL / month.",
        ],
      },
      {
        id: "prices-payments-refunds-q07",
        q: "Do you offer discounts?",
        a: ["Bridgeway may run real, controlled offers where relevant. If a live offer is available, it will be shown clearly."],
      },
      {
        id: "prices-payments-refunds-q08",
        q: "Is there a free trial?",
        a: ["No. The low-friction entry is the free level test, not a free trial class."],
      },
      {
        id: "prices-payments-refunds-q09",
        q: "Is the level test really free?",
        a: ["Yes. The level test is free."],
      },
      {
        id: "prices-payments-refunds-q10",
        q: "Do you offer a refund policy?",
        a: ["Yes. Bridgeway offers a 100% refund within 14 days from payment."],
      },
      {
        id: "prices-payments-refunds-q11",
        q: "How do I request a refund?",
        a: ["Refund requests can be submitted via the official form or through WhatsApp support."],
      },
      {
        id: "prices-payments-refunds-q12",
        q: "How is the refund processed?",
        a: ["Refunds are returned to the same payment method used for the original purchase."],
      },
      {
        id: "prices-payments-refunds-q13",
        q: "How long does a refund take?",
        a: ["Bridgeway aims to resolve refund requests within 72 hours."],
      },
      {
        id: "prices-payments-refunds-q14",
        q: "Can I cancel after I start?",
        a: ["Refund and cancellation are governed by the published refund policy and course conditions."],
      },
      {
        id: "prices-payments-refunds-q15",
        q: "Can group classes be rescheduled if I miss one?",
        a: ["No general re-scheduling is offered for missed group classes."],
      },
      {
        id: "prices-payments-refunds-q16",
        q: "Can private lessons be rescheduled?",
        a: ["Yes, with notice and valid reason, according to the course policy."],
      },
      {
        id: "prices-payments-refunds-q17",
        q: "Can I change products after enrolling?",
        a: ["Course changes are handled case by case, depending on fit, timing, and operational possibility."],
      },
    ],
  },
  {
    id: "enrollment",
    num: "06",
    title: "Enrollment and What Happens After Payment",
    ctas: ["Student Login", "Talk to us on WhatsApp"],
    questions: [
      {
        id: "enrollment-q01",
        q: "What happens after I pay?",
        a: ["After payment, you receive confirmation, a summary of the next step, and course setup information. If final group matching is still in progress, the exact setup is confirmed within 1 business day."],
      },
      {
        id: "enrollment-q02",
        q: "Do I get immediate access?",
        a: ["You receive confirmation immediately. Course/platform access is then activated according to the onboarding setup for your product."],
      },
      {
        id: "enrollment-q03",
        q: "What happens in the first 24 hours?",
        a: ["You should receive confirmation, instructions, and, where applicable, group information, access details, or the next operational step."],
      },
      {
        id: "enrollment-q04",
        q: "What if my group is not assigned yet?",
        a: ["Your place is reserved and the group/timetable is confirmed as soon as the matching process is completed, typically within 1 business day."],
      },
      {
        id: "enrollment-q05",
        q: "Will I know what to do next after enrolling?",
        a: ["Yes. The post-purchase flow is designed to make the next step clear."],
      },
      {
        id: "enrollment-q06",
        q: "Do I need to create a student account?",
        a: ["Yes. Students access their learning area through the student login route."],
      },
      {
        id: "enrollment-q07",
        q: "When should I first log in after purchase?",
        a: ["As soon as your access is activated. The system is designed to encourage first login within the first 24–48 hours."],
      },
    ],
  },
  {
    id: "platform-technology",
    num: "07",
    title: "Platform and Technology",
    ctas: ["Student Login", "Talk to us on WhatsApp"],
    questions: [
      {
        id: "platform-technology-q01",
        q: "What platform do you use?",
        a: ["Bridgeway uses its own online learning environment and course access system."],
      },
      {
        id: "platform-technology-q02",
        q: "What does the platform help with?",
        a: ["The platform supports course access, structure, materials, continuity, and a clearer sense of what comes next."],
      },
      {
        id: "platform-technology-q03",
        q: "Do I need special software?",
        a: ["You need a stable internet connection and a device that can join live online classes comfortably."],
      },
      {
        id: "platform-technology-q04",
        q: "Can I join from a phone?",
        a: ["It may be possible, but a laptop or tablet usually offers a stronger learning experience for regular classes."],
      },
      {
        id: "platform-technology-q05",
        q: "Do I need a camera and microphone?",
        a: ["A working microphone is essential. A camera is strongly recommended for a better live learning experience."],
      },
      {
        id: "platform-technology-q06",
        q: "Is Bridgeway mobile-friendly?",
        a: ["Yes. The flow is designed mobile-first where possible."],
      },
      {
        id: "platform-technology-q07",
        q: "What if I have technical problems?",
        a: ["Use support channels and we will help you resolve access or platform issues as clearly as possible."],
      },
      {
        id: "platform-technology-q08",
        q: "Where do I find my course once I log in?",
        a: ["Inside the student area, where your course access and learning path are organised."],
      },
      {
        id: "platform-technology-q09",
        q: "Is everything in one place?",
        a: ["Bridgeway is built to keep the key parts of the learning experience more connected and easier to follow."],
      },
    ],
  },
  {
    id: "progress-teaching-quality",
    num: "08",
    title: "Progress, Teaching, and Quality",
    ctas: ["Why Bridgeway", "Get Started"],
    questions: [
      {
        id: "progress-teaching-quality-q01",
        q: "How do you define progress?",
        a: ["Progress means stronger ability to understand, respond, participate, and move through a clearer CEFR-based route over time."],
      },
      {
        id: "progress-teaching-quality-q02",
        q: "Do you track progress?",
        a: ["Yes. Bridgeway is built around clearer level logic, ongoing observation in class, and structured progression."],
      },
      {
        id: "progress-teaching-quality-q03",
        q: "Can learners see their progress?",
        a: ["Yes. Learners should have a clearer sense of where they are and what comes next."],
      },
      {
        id: "progress-teaching-quality-q04",
        q: "Do parents receive updates for kids and teens?",
        a: ["Yes. Parent communication and progress visibility are part of the course experience for minors."],
      },
      {
        id: "progress-teaching-quality-q05",
        q: "Do you guarantee fluency?",
        a: ["No. Bridgeway does not make dishonest promises such as guaranteed fluency or guaranteed results in a fixed number of weeks."],
      },
      {
        id: "progress-teaching-quality-q06",
        q: "What can a serious learner expect in 3 months?",
        a: ["More clarity, more confidence, and visible improvement if attendance and participation stay strong."],
      },
      {
        id: "progress-teaching-quality-q07",
        q: "What can a serious learner expect in 6 months?",
        a: ["A more noticeable increase in confidence, autonomy, and overall ability, depending on the starting point and consistency."],
      },
      {
        id: "progress-teaching-quality-q08",
        q: "What matters most for progress?",
        a: ["Level fit, attendance, active participation, and staying inside a structured path long enough for the work to compound."],
      },
      {
        id: "progress-teaching-quality-q09",
        q: "Who teaches the classes?",
        a: ["Bridgeway courses are taught by qualified teachers working inside a clear method and quality structure."],
      },
      {
        id: "progress-teaching-quality-q10",
        q: "Do you use apps only?",
        a: ["No. Bridgeway is built around live classes, real teaching, and structured course logic."],
      },
      {
        id: "progress-teaching-quality-q11",
        q: "Are teachers just independent tutors?",
        a: ["No. Bridgeway is designed as a system, not just a collection of isolated lessons."],
      },
      {
        id: "progress-teaching-quality-q12",
        q: "Do you have quality control around teaching?",
        a: ["Yes. Teaching quality is part of the Bridgeway academic and operational structure."],
      },
      {
        id: "progress-teaching-quality-q13",
        q: "Do teachers follow a set method?",
        a: ["Yes. Bridgeway courses are built around a structured learning route, not improvised sessions."],
      },
    ],
  },
  {
    id: "parents-support",
    num: "09",
    title: "Parents and Support",
    ctas: ["Talk to us on WhatsApp", "Student Login"],
    questions: [
      {
        id: "parents-support-q01",
        q: "Do parents handle enrollment for kids and teens?",
        a: ["Yes. Parents or guardians handle enrollment for minors."],
      },
      {
        id: "parents-support-q02",
        q: "Is parental consent required?",
        a: ["Yes. Parents or guardians must complete the required consent and enrollment steps for minors."],
      },
      {
        id: "parents-support-q03",
        q: "How do you decide the right course for my child or teenager?",
        a: ["Placement is based on age, level, goals, and best-fit availability."],
      },
      {
        id: "parents-support-q04",
        q: "Are kids and teens mixed together?",
        a: ["No. Kids and teens follow different learning paths."],
      },
      {
        id: "parents-support-q05",
        q: "Are groups mixed by level?",
        a: ["Bridgeway aims to place learners by level and segment to create a better-fit learning environment."],
      },
      {
        id: "parents-support-q06",
        q: "What if my child is shy?",
        a: ["That is exactly why group fit, small groups, and calm structure matter. Bridgeway is built to reduce unnecessary pressure and support confidence over time."],
      },
      {
        id: "parents-support-q07",
        q: "What if my teenager already knows some English but still avoids speaking?",
        a: ["That is a common reason to join the teen route. Bridgeway is built to move English from passive recognition into more active use."],
      },
      {
        id: "parents-support-q08",
        q: "Can parents get help choosing between group, private, and speaking formats?",
        a: ["Yes. Use Get Started or Talk to us on WhatsApp and we will guide the choice."],
      },
      {
        id: "parents-support-q09",
        q: "What if I am not sure whether my child should be in group or private lessons?",
        a: ["Use Get Started or the free level test and we will help guide the choice."],
      },
      {
        id: "parents-support-q10",
        q: "How can I contact Bridgeway?",
        a: ["You can contact Bridgeway through WhatsApp, and support can also be available through Telegram, Viber, and email depending on the context."],
      },
      {
        id: "parents-support-q11",
        q: "Can I ask questions before enrolling?",
        a: ["Yes. That is exactly what Talk to us on WhatsApp and Get Started are for."],
      },
      {
        id: "parents-support-q12",
        q: "Do you support students after purchase?",
        a: ["Yes. Support continues through onboarding, access, and course-related help."],
      },
      {
        id: "parents-support-q13",
        q: "What if I am not ready to buy yet?",
        a: ["Start with the free level test or contact us for guidance."],
      },
      {
        id: "parents-support-q14",
        q: "Where do I log in if I am already a student?",
        a: ["Use Student Login."],
      },
      {
        id: "parents-support-q15",
        q: "What is the best way to get a quick answer?",
        a: ["WhatsApp is usually the best direct support route for pre-sale and basic questions."],
      },
    ],
  },
];

export const COURSE_MATRIX = {
  rowLabels: [
    "Main course",
    "Levels",
    "Duration",
    "Live classes",
    "Class length",
    "Group size",
    "Course price",
    "Private lessons",
    "Speaking Club",
    "Intensive route",
  ],
  segments: [
    {
      id: "kids",
      title: "Kids",
      ctaLabel: "See Kids Courses",
      values: [
        "Kids English Course",
        "Pre-A1 to B2+",
        "8 weeks",
        "3 per week",
        "60 minutes",
        "Small groups of 5–8",
        "2990 MDL",
        "Available as a one-to-one option",
        "Kids Speaking Club, for children with some English base",
        "Not offered",
      ],
    },
    {
      id: "teens",
      title: "Teens",
      ctaLabel: "See Teens Courses",
      values: [
        "Teens English Course",
        "A1 to C2",
        "8 weeks",
        "3 per week",
        "90 minutes",
        "Small groups of 5–8",
        "4190 MDL",
        "Available as a one-to-one route",
        "4 sessions per month, 790 MDL / month",
        "Intensive English Course, 4490 MDL",
      ],
    },
    {
      id: "adults",
      title: "Adults",
      ctaLabel: "See Adult Courses",
      values: [
        "Adults English Course",
        "A1 to C2",
        "8 weeks",
        "3 per week",
        "90 minutes",
        "Small groups of 5–8",
        "4190 MDL",
        "520 MDL per lesson, 4900 MDL per 10-lesson pack",
        "4 sessions per month, 790 MDL / month",
        "Intensive English Course, 4490 MDL",
      ],
    },
  ],
};

export const FAQ_FINAL_CTA = {
  headline: "Still have questions?",
  sub: "Start with the clearest next step.",
  body: [
    "If you want a guided recommendation, use Get Started.",
    "If you want to understand your level first, use Take Free Level Test.",
    "If you want to ask something directly, talk to us on WhatsApp.",
  ],
  ctas: ["Get Started", "Take Free Level Test", "Talk to us on WhatsApp"],
};
