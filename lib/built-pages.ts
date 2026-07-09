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
    label: "Kids",
    pages: [
      {
        href: "/kids",
        title: "Kids English Course",
        description: "Main kids course landing page.",
      },
      {
        href: "/kids/speaking-club",
        title: "Kids Speaking Club",
        description: "Speaking practice format for children.",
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
    ],
  },
];

export const BUILT_PAGES = BUILT_PAGE_GROUPS.flatMap((group) => group.pages);
