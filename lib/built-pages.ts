export type BuiltPage = {
  href: string;
  title: string;
  description: string;
};

export type BuiltPageGroup = {
  label: string;
  pages: BuiltPage[];
};

/** Real routes that are built and ready to preview. Update when new pages ship. */
export const BUILT_PAGE_GROUPS: BuiltPageGroup[] = [
  {
    label: "Adults",
    pages: [
      {
        href: "/adults",
        title: "Adults Hub",
        description:
          "Online English courses built for adults with real lives. Clearer levels, better speaking, and a path that fits a full schedule.",
      },
      {
        href: "/adults/speaking-club",
        title: "Adults Speaking Club",
        description: "Monthly speaking format for adults with some base.",
      },
      {
        href: "/adults/levels-groups",
        title: "Adults English Course",
        description: "Levels and groups for the main adult course.",
      },
      {
        href: "/adults/intensive-english-course-for-adults",
        title: "Intensive English Course",
        description: "Five-week intensive route for adults.",
      },
    ],
  },
  {
    label: "Teens",
    pages: [
      {
        href: "/teens",
        title: "Teens Hub",
        description:
          "Online English for teenagers who need to actually use it. Structured groups, clearer progression, and stronger speaking.",
      },
      {
        href: "/teens/levels-groups",
        title: "Teens English Course",
        description:
          "Main structured group course for teenagers. 8 weeks, 3 classes per week, groups of 5–8.",
      },
      {
        href: "/teens/intensive-english-course",
        title: "Intensive English Course for Teens",
        description:
          "Five-week intensive route for teenagers ready for a stronger weekly rhythm.",
      },
    ],
  },
  {
    label: "Kids",
    pages: [
      {
        href: "/kids",
        title: "Kids Hub",
        description: "Kids landing hub with course overview and paths.",
      },
      {
        href: "/kids/english-course",
        title: "Kids English Course",
        description: "Main structured group course for children. 8 weeks, 3 classes per week.",
      },
      {
        href: "/kids/speaking-club",
        title: "Kids Speaking Club",
        description: "Speaking practice format for children.",
      },
      {
        href: "/kids/individual",
        title: "Kids Private Lessons",
        description: "One-to-one English lessons for children who need a more personal route.",
      },
    ],
  },
  {
    label: "Company",
    pages: [
      {
        href: "/why-bridgeway",
        title: "Why Bridgeway",
        description: "A better system. The connected path from entry to progression.",
      },
      {
        href: "/faq",
        title: "FAQ",
        description: "Clear answers before you start. The full index of questions.",
      },
      {
        href: "/level-test",
        title: "Free Level Test",
        description: "Estimate your CEFR level in 5–10 minutes and see a recommended next step.",
      },
    ],
  },
  {
    label: "Prototypes",
    pages: [
      {
        href: "/landing",
        title: "Bridge Landing",
        description: "Imported landing page prototype (AkramEzzaim/bridge-landing), copied as-is.",
      },
    ],
  },
];

export const BUILT_PAGES = BUILT_PAGE_GROUPS.flatMap((group) => group.pages);
