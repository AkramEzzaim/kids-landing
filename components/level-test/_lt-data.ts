import type { CEFRLevel, LtAudience, LtQuestion, LtRecommendation } from "./_lt-types";

export const LT_COPY = {
  hero: {
    eyebrow: "Free Level Test",
    lead: "Know your level.",
    accent: "Pick the right course.",
    sub: "Five to ten minutes. CEFR-based. Free.",
    cta: "Start the Test",
    support: "No sign-up to begin",
  },
  tiles: [
    {
      title: "Your level",
      body: "A clear CEFR estimate in plain English.",
    },
    {
      title: "Your route",
      body: "The course path that fits you best.",
    },
    {
      title: "Less guesswork",
      body: "Stop hoping the level is right.",
    },
  ],
  mainCta: {
    lead: "Ready?",
    accent: "Find your level.",
    sub: "Start now. See your result in minutes.",
    primary: "Start the Test",
    secondary: "Get Started Instead",
  },
  audience: {
    title: "Who is taking the test?",
    sub: "Pick one. We will tailor the path.",
    options: [
      { id: "kids" as const, label: "Kids", hint: "Ages 6–12", emoji: "🚀" },
      { id: "teens" as const, label: "Teens", hint: "Ages 13–17", emoji: "🎒" },
      { id: "adults" as const, label: "Adults", hint: "18+", emoji: "💼" },
    ],
    cta: "Continue",
  },
  questions: {
    title: "Level Test",
    sub: "Pick the best answer",
    instruction: "Which one fits best?",
    hint: "No trick questions. Go with your first instinct.",
    adaptTitle: "Nice work — the test adapts as you go",
    adaptSub: "Questions adjust to your answers so the level estimate stays useful.",
    next: "Continue",
    back: "Back",
    support: "Step",
  },
  almostDone: {
    lead: "Almost",
    accent: "there!",
    sub: "One more step before your result.",
    body: "Add email for the full summary, or skip to see your level now.",
    cta: "Continue",
  },
  email: {
    lead: "Your result,",
    accent: "your way.",
    sub: "Email is optional. Get the full summary, or skip and see your level now.",
    firstName: "First name",
    email: "Email address",
    optIn: "Send me study tips and free resources.",
    primary: "See My Results",
    secondary: "Continue Without Email",
    microFull: "Full result with email",
    microBasic: "Basic summary without",
    trustLead: "Your data stays protected",
    trustSub: "We use your details only for your result and updates you opt into.",
    trustBody: "We do not ask for more than we need to process your result properly.",
  },
  results: {
    eyebrow: "Your Result",
    levelPrefix: "Your estimated level:",
    heroKidsCongrats: "Great job!",
    heroKidsSub: "You finished the test. Here is your level.",
    heroSub: "Your CEFR estimate from today’s answers.",
    heroCta: "View Recommended Course",
    heroScroll: "See full breakdown",
    sub: "A clearer read on where you are now and what the next sensible step looks like.",
    body: "An estimate from your answers. Built to reduce guesswork and point you toward a course path that fits.",
    meaningLead: "What this level",
    meaningAccent: "usually means.",
    meaningSub: "A CEFR result tells you more than beginner or intermediate.",
    meaningClose: "The label matters less than starting in the right place from here.",
    recLead: "Your recommended",
    recAccent: "next step.",
    recSub: "Based on your result, this is the strongest route to start with.",
    nextLead: "What to do",
    accentNext: "next.",
    nextSub: "You do not need to overthink the next move.",
    nextBody:
      "If the recommendation feels right, continue into the guided route or move directly toward the course that fits best.",
    whyLead: "Why Bridgeway fits",
    whyAccent: "this level.",
    whySub: "The right level only helps when the course around it is built properly.",
    whyBullets: [
      "CEFR-based placement",
      "Transition levels where relevant",
      "Small groups where they matter",
      "Live classes",
      "Guided enrollment",
      "A clearer route from one stage to the next",
    ],
    whyClose:
      "Your result moves you toward a fit, not just a label.",
    finalLead: "Ready to",
    finalAccent: "move forward?",
    finalSub: "Use your result as your starting point, not as a label you leave sitting there.",
    getStarted: "Get Started",
    viewCourse: "View Recommended Course",
    retake: "Retake the Test",
    support: "A clearer level · a stronger fit · less wasted time",
    cardLabels: {
      path: "Best-fit path",
      level: "Recommended level",
      why: "Why this fits you",
      helps: "What this route helps with",
      action: "Best next action",
    },
  },
  kidsDetail: {
    meaningLead: "So what does",
    meaningAccent: "that mean?",
    meaningFooter: "Every astronaut started with small steps. You are on your way.",
    recLead: "Your",
    recAccent: "next adventure",
    recSub: "We picked the coolest path for you.",
    viewCourse: "Let's go!",
    exploreMore: "See all courses",
    tiles: {
      path: { emoji: "🚀", label: "Your course" },
      level: { emoji: "⭐", label: "Your level" },
      why: { emoji: "💫", label: "Why you'll love it" },
      helps: { emoji: "🎯", label: "What you'll practice" },
      action: { emoji: "👇", label: "Do this next" },
    },
  },
  kidsWhy: {
    lead: "Why kids love",
    accent: "Bridgeway",
    sub: "Learning that feels like play, not homework.",
    bullets: [
      { emoji: "🎮", text: "Fun live classes" },
      { emoji: "👫", text: "Small groups" },
      { emoji: "🗣️", text: "Lots of speaking" },
      { emoji: "🧭", text: "Clear levels" },
    ],
  },
  kidsFinal: {
    lead: "Ready for",
    accent: "takeoff?",
    sub: "Your level is set. Time to start the fun part.",
    viewCourse: "Start my adventure",
    retake: "Try the test again",
  },
} as const;

export const LT_LEVEL_MEANINGS: Record<CEFRLevel, string> = {
  A1: "You are building the earliest base in English and need stronger fundamentals, confidence, and routine.",
  A2: "You already have some base and can handle simple communication, but still need more confidence and active use.",
  B1: "You can manage everyday communication more independently, but still need stronger fluency, listening range, and confidence under pressure.",
  B2: "You can communicate with much more confidence and independence, but still need more precision, range, and control in demanding situations.",
  C1: "You are already using English at an advanced level and may need refinement, stronger nuance, and specialised control.",
  C2: "You are operating at a very high level and may need specialised refinement rather than general progression.",
};

/** One-line hero snippets for the results screen. */
export const LT_LEVEL_SNIPPETS: Record<CEFRLevel, string> = {
  A1: "Building your first foundations.",
  A2: "Comfortable with everyday basics.",
  B1: "Handling real conversations independently.",
  B2: "Strong communicator with room to refine.",
  C1: "Advanced user aiming for nuance.",
  C2: "Near-native control and specialisation.",
};

/** Playful level copy for the kids results breakdown. */
export const LT_LEVEL_KIDS_MEANINGS: Record<CEFRLevel, string> = {
  A1: "You are at the start of your English journey. Small steps every day turn into big leaps.",
  A2: "You already know some English. Now it is time to use it more and grow your confidence.",
  B1: "You can handle real conversations. Keep going and you will get even stronger.",
  B2: "You speak with real confidence. A little polish will take you even further.",
  C1: "You are already advanced. You can fine-tune the details and go deeper.",
  C2: "You are near the top. Special practice can help you shine even brighter.",
};

function q(
  id: string,
  band: CEFRLevel,
  prompt: string,
  options: string[],
  correctIndex: number,
): LtQuestion {
  return { id, band, prompt, options, correctIndex };
}

/** Scaffold bank — swap for real items later. Three per CEFR band. */
export const LT_QUESTIONS: LtQuestion[] = [
  q("a1-1", "A1", "Hello, my name ___ Maria.", ["is", "are", "am", "be"], 2),
  q("a1-2", "A1", "This is ___ book.", ["a", "an", "the", "some"], 0),
  q("a1-3", "A1", "I ___ from Moldova.", ["is", "am", "are", "be"], 1),
  q("a2-1", "A2", "She ___ to work every day.", ["go", "goes", "going", "gone"], 1),
  q("a2-2", "A2", "There ___ two chairs in the room.", ["is", "are", "be", "was"], 1),
  q("a2-3", "A2", "I ___ TV when you called.", ["watch", "watched", "was watching", "have watched"], 2),
  q("b1-1", "B1", "If I ___ more time, I would travel more.", ["have", "had", "will have", "would have"], 1),
  q("b1-2", "B1", "The report ___ by Friday.", ["must finish", "must be finished", "must finishing", "must to finish"], 1),
  q("b1-3", "B1", "He said he ___ the email already.", ["send", "sends", "had sent", "has send"], 2),
  q("b2-1", "B2", "Hardly ___ the meeting started when the power went out.", ["had", "has", "was", "did"], 0),
  q("b2-2", "B2", "The proposal is worth ___.", ["consider", "considering", "consideration", "considered"], 1),
  q("b2-3", "B2", "Not only ___ late, but he also forgot the documents.", ["he was", "was he", "he is", "is he"], 1),
  q("c1-1", "C1", "The policy was implemented, ___ widespread opposition.", ["despite", "although of", "in spite", "even"], 0),
  q("c1-2", "C1", "Had we known earlier, we ___ differently.", ["act", "acted", "would act", "would have acted"], 3),
  q("c1-3", "C1", "Her argument was ___ convincing.", ["barely", "hardly", "scarcely", "all of the above in this context"], 3),
  q("c2-1", "C2", "The findings are ___ at best.", ["tenuous", "tenuously", "tenuity", "tenuos"], 0),
  q("c2-2", "C2", "Rarely ___ such a balanced analysis.", ["have I seen", "I have seen", "did I saw", "I saw"], 0),
  q("c2-3", "C2", "The nuance was lost in ___.", ["translate", "translation", "translating", "translated"], 1),
];

type RecKey = `${LtAudience}-${"A" | "B" | "C"}`;

export const LT_RECOMMENDATIONS: Record<RecKey, LtRecommendation> = {
  "kids-A": {
    path: "Kids English Course",
    href: "/kids/english-course",
    recommendedLevel: "Starter to A2 track",
    why: "This route matches an early base and builds confidence through structured live classes.",
    helps: "Fundamentals, routine, and active use in a group that fits young learners.",
    action: "View the kids course and confirm placement with the team.",
  },
  "kids-B": {
    path: "Kids Speaking Club",
    href: "/kids/speaking-club",
    recommendedLevel: "A2 to B1 track",
    why: "You already have a base. More guided speaking practice will strengthen active use.",
    helps: "Confidence, fluency, and regular speaking in level-appropriate groups.",
    action: "Explore the kids speaking club format.",
  },
  "kids-C": {
    path: "Kids Private Lessons",
    href: "/kids/individual",
    recommendedLevel: "B2+ refinement",
    why: "At this stage, a personal route can target precision and specialised goals faster.",
    helps: "Focused feedback, flexible pace, and tailored progression.",
    action: "See private lessons for kids.",
  },
  "teens-A": {
    path: "Teens English Course",
    href: "/teens/levels-groups",
    recommendedLevel: "A1 to A2 track",
    why: "Structured groups give teens a stronger base without passive-only study habits.",
    helps: "Fundamentals, weekly rhythm, and clearer progression.",
    action: "View the teens course.",
  },
  "teens-B": {
    path: "Teens English Course",
    href: "/teens/levels-groups",
    recommendedLevel: "B1 track",
    why: "This level fits structured group progression with more live speaking and clearer levels.",
    helps: "Fluency, confidence, and a route that feels more grown-up.",
    action: "View the teens course.",
  },
  "teens-C": {
    path: "Intensive English Course for Teens",
    href: "/teens/intensive-english-course",
    recommendedLevel: "B2 to C1 track",
    why: "You are ready for a stronger weekly rhythm and more demanding practice.",
    helps: "Faster progression, precision, and advanced control.",
    action: "Explore the teens intensive route.",
  },
  "adults-A": {
    path: "Adults English Course",
    href: "/adults/levels-groups",
    recommendedLevel: "A1 to A2 track",
    why: "A structured course rebuilds fundamentals with live practice from the start.",
    helps: "Confidence, routine, and practical communication.",
    action: "View the adults course.",
  },
  "adults-B": {
    path: "Adults Speaking Club",
    href: "/adults/speaking-club",
    recommendedLevel: "B1 to B2 track",
    why: "You can communicate, but need more active speaking in the right level band.",
    helps: "Fluency, confidence, and regular live practice.",
    action: "Explore the adults speaking club.",
  },
  "adults-C": {
    path: "Intensive English Course",
    href: "/adults/intensive-english-course-for-adults",
    recommendedLevel: "B2 to C1 track",
    why: "You are ready for a faster, more demanding route with stronger weekly structure.",
    helps: "Precision, range, and control in demanding situations.",
    action: "View the intensive course.",
  },
};
