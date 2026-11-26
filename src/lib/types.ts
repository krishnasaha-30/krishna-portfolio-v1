export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  year: string;
  category: string;
  role: string;
  stack: string[];
  features: string[];
  live: string;
  client: string;
  // Optional separate backend repository, shown as a second GitHub button.
  server?: string;
  // Extra case-study screenshots shown below the overview.
  screens?: { src: string; alt: string; caption?: string }[];
  challenges: string[];
  improvements: string[];
};

export type TimelineItem = {
  period: string;
  title: string;
  description: string;
  meta?: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type CpPlatform = {
  name: string;
  // The headline number, e.g. "2★" or "150+".
  value: string;
  label: string;
  href?: string;
};

export type SkillGroup = {
  tag: string;
  label: string;
  accent: string;
  core: Skill[];
  topics: string[];
};
