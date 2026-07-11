import type { IconType } from "react-icons";
import {
  LuBaby,
  LuBackpack,
  LuBookOpen,
  LuBriefcase,
  LuGraduationCap,
  LuLayers,
  LuMic,
  LuMonitor,
  LuRoute,
} from "react-icons/lu";

export type BlogCategoryId =
  | "cefr"
  | "speaking"
  | "kids"
  | "teens"
  | "adults"
  | "online"
  | "choosing";

export type BlogArticle = {
  id: string;
  title: string;
  excerpt: string;
  categories: readonly BlogCategoryId[];
  featured?: boolean;
  readTime: string;
  mediaLabel: string;
  topic: string;
};

export type BlogCategory = {
  id: BlogCategoryId;
  label: string;
  sub: string;
  icon: IconType;
  mediaLabel: string;
};

export const BLOG_HERO = {
  badge: "BLOG · BRIDGEWAY",
  lead: "Clear guidance",
  accent: "for learners and families.",
  sub: "Practical articles on levels, speaking, course choice, and what actually helps people move forward in English.",
  ctas: ["Explore Articles", "Take Free Level Test"] as const,
  support: "Useful reads first · clear next steps second",
  mediaLabel: "Blog hero: learner reading guidance on a laptop",
};

export const BLOG_SNAPSHOT = [
  { icon: LuBookOpen, value: "12", label: "articles" },
  { icon: LuLayers, value: "7", label: "topics" },
  { icon: LuGraduationCap, value: "CEFR", label: "guides" },
] as const;

export const BLOG_FEATURED = {
  lead: "Start with the",
  accent: "most useful reads.",
  sub: "Articles that help you choose the right next step with more confidence.",
};

export const BLOG_GRID = {
  lead: "Latest",
  accent: "articles.",
  sub: "Browse by topic, goal, or stage.",
  cta: "Read Article",
  empty: "No articles match this topic yet. Try another filter or browse all.",
};

export const BLOG_FILTERS = {
  lead: "Browse by",
  accent: "topic.",
  sub: "Pick a lane. Find the guidance that matches your question fastest.",
  allLabel: "All topics",
};

export const BLOG_NEWSLETTER = {
  lead: "Useful guidance",
  accent: "in your inbox.",
  sub: "Short updates on levels, speaking, course choice, and learning more effectively.",
  body: "No generic spam. Just practical guidance for clearer next steps.",
  firstName: "First name",
  email: "Email address",
  checkbox:
    "I would like to receive practical English tips, new resources, and course updates.",
  cta: "Subscribe",
  micro: "You can unsubscribe at any time.",
  mediaLabel: "Newsletter: practical English tips on a phone",
};

export const BLOG_FINAL_CTA = {
  lead: "Ready for more",
  accent: "than reading?",
  sub: "Bridgeway helps you move into the right course path with more clarity.",
  ctas: ["Get Started", "Take Free Level Test"] as const,
  support: "Useful articles first · clearer decisions next",
};

export const BLOG_CATEGORIES: readonly BlogCategory[] = [
  {
    id: "cefr",
    label: "CEFR Levels & Placement",
    sub: "Levels, tests, and course fit",
    icon: LuGraduationCap,
    mediaLabel: "CEFR levels and placement",
  },
  {
    id: "speaking",
    label: "Speaking & Confidence",
    sub: "Fluency, comfort, and real-time use",
    icon: LuMic,
    mediaLabel: "Speaking and confidence",
  },
  {
    id: "kids",
    label: "Kids & Parents",
    sub: "Choosing and managing children's English",
    icon: LuBaby,
    mediaLabel: "Kids and parents guidance",
  },
  {
    id: "teens",
    label: "Teens",
    sub: "Progress, motivation, and speaking support",
    icon: LuBackpack,
    mediaLabel: "Teen English learning",
  },
  {
    id: "adults",
    label: "Adults",
    sub: "English for work, life, travel, and confidence",
    icon: LuBriefcase,
    mediaLabel: "Adult English learning",
  },
  {
    id: "online",
    label: "Online Learning",
    sub: "What makes online English work better",
    icon: LuMonitor,
    mediaLabel: "Online English learning",
  },
  {
    id: "choosing",
    label: "Choosing the Right Course",
    sub: "Group, private, intensive, and next steps",
    icon: LuRoute,
    mediaLabel: "Choosing the right course",
  },
];

export const BLOG_ARTICLES: readonly BlogArticle[] = [
  {
    id: "find-english-level-cefr",
    title: "How to Find Your English Level: A Practical CEFR Guide",
    excerpt:
      "What A1 to C2 really mean, how to recognise your level, and how to avoid starting in the wrong course.",
    categories: ["cefr", "choosing"],
    featured: true,
    readTime: "8 min read",
    mediaLabel: "CEFR level guide",
    topic: "CEFR Levels",
  },
  {
    id: "choose-english-course-child",
    title: "How to Choose the Right English Course for Your Child",
    excerpt:
      "What parents should look at before enrolling: level fit, group size, structure, and progress visibility.",
    categories: ["kids", "choosing"],
    featured: true,
    readTime: "7 min read",
    mediaLabel: "Choosing a kids English course",
    topic: "Kids & Parents",
  },
  {
    id: "speaking-confidence-stays-low",
    title: "Why Speaking Confidence Stays Low, Even After Years of Study",
    excerpt:
      "Passive knowledge is not enough. Here is what usually helps learners use English more naturally.",
    categories: ["speaking", "adults"],
    featured: true,
    readTime: "6 min read",
    mediaLabel: "Speaking confidence",
    topic: "Speaking",
  },
  {
    id: "beginner-intermediate-advanced-labels",
    title: "Beginner, Intermediate, Advanced: What These Labels Usually Mean",
    excerpt: "A clearer read on broad level labels and how they map to CEFR.",
    categories: ["cefr"],
    readTime: "5 min read",
    mediaLabel: "English level labels",
    topic: "CEFR Levels",
  },
  {
    id: "online-classes-vs-private-lessons",
    title: "Online English Classes vs Private Lessons: Which Is Better for Adults?",
    excerpt:
      "A practical comparison of structure, flexibility, cost, and pace for adult learners.",
    categories: ["adults", "online", "choosing"],
    readTime: "7 min read",
    mediaLabel: "Online classes vs private lessons",
    topic: "Adults",
  },
  {
    id: "good-teen-english-course",
    title: "What Makes a Good Teen English Course?",
    excerpt:
      "Why speaking, level fit, and weekly rhythm matter more than fun content or generic promises.",
    categories: ["teens", "choosing"],
    readTime: "6 min read",
    mediaLabel: "Teen English course",
    topic: "Teens",
  },
  {
    id: "study-english-frequency",
    title: "How Often Should You Study English to Make Real Progress?",
    excerpt:
      "What consistency actually looks like across beginner, intermediate, and advanced learners.",
    categories: ["adults", "online"],
    readTime: "5 min read",
    mediaLabel: "English study frequency",
    topic: "Online Learning",
  },
  {
    id: "online-english-for-kids-parents",
    title: "What Parents Should Know Before Choosing Online English for Kids",
    excerpt:
      "The questions that matter before enrollment, and the warning signs to avoid.",
    categories: ["kids", "online"],
    readTime: "6 min read",
    mediaLabel: "Online English for kids",
    topic: "Kids & Parents",
  },
  {
    id: "speaking-club-enough",
    title: "Is Speaking Club Enough on Its Own?",
    excerpt:
      "When speaking practice helps most, and when a structured course is the better first move.",
    categories: ["speaking", "choosing"],
    readTime: "5 min read",
    mediaLabel: "Speaking Club format",
    topic: "Speaking",
  },
  {
    id: "need-intensive-english-course",
    title: "How to Know If You Need an Intensive English Course",
    excerpt: "Who intensive learning suits, and when a steadier pace is smarter.",
    categories: ["adults", "teens", "choosing"],
    readTime: "6 min read",
    mediaLabel: "Intensive English course",
    topic: "Course Choice",
  },
  {
    id: "group-fit-matters",
    title: "Why Group Fit Matters More Than Most Learners Think",
    excerpt: "Wrong level, pace, or group: how weak placement quietly slows progress.",
    categories: ["cefr", "choosing"],
    readTime: "5 min read",
    mediaLabel: "Group fit and placement",
    topic: "CEFR Levels",
  },
  {
    id: "english-study-plan",
    title: "How to Build an English Study Plan That Actually Holds",
    excerpt:
      "A simple structure for learners who want more than motivation spikes and random study bursts.",
    categories: ["adults", "online"],
    readTime: "7 min read",
    mediaLabel: "English study plan",
    topic: "Online Learning",
  },
];

export function getFeaturedArticles(): readonly BlogArticle[] {
  return BLOG_ARTICLES.filter((article) => article.featured);
}

export function getCategoryById(id: BlogCategoryId): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((category) => category.id === id);
}

export function countArticlesForCategory(id: BlogCategoryId): number {
  return BLOG_ARTICLES.filter(
    (article) => !article.featured && article.categories.includes(id),
  ).length;
}
