/**
 * Everything the portfolio says lives here. Edit this file to change names,
 * projects, skills, articles and links.
 */

import resumePreview from "@/assets/resume-preview.webp.asset.json";
import resumePdf from "@/assets/resume.pdf.asset.json";

export const profile = {
  firstName: "Vishnupriya",
  lastName: "Lakshmanan",
  fullName: "Vishnupriya Lakshmanan",
  role: "Data Analyst",
  location: "Bengaluru, Karnataka",
  tagline: "I turn raw data into insights people can act on.",
  intro:
    "I'm an Information Technology graduate and data analyst in Bengaluru, currently sharpening my skills at ExcelR. I clean and explore data with Python and SQL, then shape it into Power BI and Tableau dashboards that make the next step clear.",
  resumeFile: resumePdf.url,
  resumeName: "Vishnupriya-Lakshmanan-Resume.pdf",
  resumePreview: resumePreview.url,
  github: "https://github.com/vishnupriya0488",
};

export const achievements = [
  {
    value: 96,
    unit: "marks",
    title: "NASSCOM Data Analyst, Gold level",
    text: "Successfully completed the NASSCOM Data Analyst examination with 96 marks.",
  },
  {
    value: 3,
    unit: "months",
    title: "Data Analytics Internship, Orvionar",
    text: "Completed January to March 2026, gaining industry exposure and applying analytical skills to real-world tasks.",
  },
  {
    value: 6,
    unit: "month course",
    title: "Data Analytics Training, ExcelR",
    text: "Currently pursuing: Excel, SQL, Python, Power BI and Tableau through hands-on projects.",
  },
  {
    value: 1,
    unit: "final-year project",
    title: "Medicare Fraud Detection",
    text: "Enhancing Medicare Fraud Detection Through Machine Learning with SMOTE-ENN: finding fraudulent claims in imbalanced data.",
  },
];

export const journey = [
  {
    when: "Now",
    title: "Data Analyst course, ExcelR",
    text: "Six months of hands-on work in Excel, SQL, Python, Power BI and Tableau.",
  },
  {
    when: "Jan - Mar 2026",
    title: "Data Analytics Intern, Orvionar",
    text: "Explored healthcare data in Python and built a Medicare fraud detection model using SMOTE-ENN.",
  },
  {
    when: "2026",
    title: "Published research",
    text: "Medicare fraud detection with SMOTE-ENN, in a Scopus-indexed journal.",
  },
  {
    when: "2022 - 2026",
    title: "B.Tech, Information Technology",
    text: "Vivekananda College of Technology for Women. CGPA 8.40.",
  },
];

export const certifications = [
  "Creating Attractive Dashboards in Power BI",
  "Basics of Data Analysis in Excel",
  "AI Dashboard Workshop",
];

export const services = [
  {
    title: "Dashboards and KPIs",
    text: "Interactive Power BI and Tableau views for sales, stock, pipeline and retention.",
  },
  {
    title: "SQL analysis",
    text: "Joins, subqueries, aggregates and reusable views that answer the business question.",
  },
  {
    title: "Data cleaning and EDA",
    text: "Python with Pandas and NumPy to prepare messy data and find the patterns in it.",
  },
];

export type PagePath =
  | "/"
  | "/hire"
  | "/resume"
  | "/projects"
  | "/skills"
  | "/contact"
  | "/articles"
  | "/coding"
  | "/connect";

export type TransitionStyle =
  | "iris"
  | "slash"
  | "blinds"
  | "mosaic"
  | "equalizer"
  | "ripple"
  | "pageturn"
  | "scan"
  | "burst";

export type Accent = "rose" | "amber" | "aqua" | "lime";

export type PageMeta = {
  path: PagePath;
  label: string;
  style: TransitionStyle;
  accent: Accent;
};

export const pages: readonly PageMeta[] = [
  { path: "/", label: "Home", style: "iris", accent: "rose" },
  { path: "/hire", label: "Hire Me", style: "slash", accent: "amber" },
  { path: "/resume", label: "Resume", style: "blinds", accent: "aqua" },
  { path: "/projects", label: "Projects", style: "mosaic", accent: "rose" },
  { path: "/skills", label: "Skills", style: "equalizer", accent: "lime" },
  { path: "/contact", label: "Contact", style: "ripple", accent: "amber" },
  { path: "/articles", label: "Articles", style: "pageturn", accent: "aqua" },
  { path: "/coding", label: "Coding Profiles", style: "scan", accent: "lime" },
  { path: "/connect", label: "Social", style: "burst", accent: "rose" },
];

export function pageIndex(pathname: string): number {
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (clean.startsWith("/articles")) return pages.findIndex((p) => p.path === "/articles");
  return pages.findIndex((p) => p.path === clean);
}

export function pageFor(pathname: string): PageMeta {
  return pages[pageIndex(pathname)] ?? (pages[0] as PageMeta);
}

export type Viz = "bars" | "scatter" | "donut" | "network";

export type Project = {
  id: string;
  title: string;
  category: "Dashboard" | "Analysis" | "Machine learning";
  viz: Viz;
  summary: string;
  question: string;
  approach: string[];
  tools: string[];
};

export const projects: Project[] = [
  {
    id: "supply-chain",
    title: "Supply Chain Analytics",
    category: "Dashboard",
    viz: "network",
    summary: "Sales trends, inventory movement, procurement costs and logistics performance in one view.",
    question: "Where is stock, cost and delivery performance heading?",
    approach: [
      "Analyzed supply chain data for sales trends, inventory movement, procurement costs and logistics performance",
      "Built interactive dashboards and KPIs for sales, stock availability, order fulfillment and supplier reliability",
      "Turned raw data into insights through cleaning, analysis and visualization",
    ],
    tools: ["Excel", "SQL", "Tableau", "Power BI"],
  },
  {
    id: "telco-churn",
    title: "Telco Customer Churn Analysis",
    category: "Analysis",
    viz: "donut",
    summary: "Finds churn patterns and the factors that affect whether telecom customers stay.",
    question: "Which customers leave, and what affects retention?",
    approach: [
      "Analyzed telecom customer data to identify churn patterns and behavior",
      "Wrote reusable SQL views with CASE, GROUP BY, HAVING, JOINs and aggregates",
      "Delivered insights and visuals to support retention strategies",
    ],
    tools: ["Excel", "SQL", "Tableau", "Power BI"],
  },
  {
    id: "crm",
    title: "CRM Analytics",
    category: "Dashboard",
    viz: "bars",
    summary: "Lead distribution, opportunity stages and win/loss trends from raw CRM records.",
    question: "How do leads move from first contact to a won deal?",
    approach: [
      "Analyzed lead distribution, opportunity stages and sales outcomes",
      "Designed dashboards for customer segments, lead qualification, revenue and win/loss trends",
      "Organized complex CRM data, calculated KPIs and reported findings visually",
    ],
    tools: ["Excel", "SQL", "Power BI", "Tableau"],
  },
  {
    id: "medicare-fraud",
    title: "Medicare Fraud Detection",
    category: "Machine learning",
    viz: "scatter",
    summary: "A machine learning model that flags potentially fraudulent healthcare patterns.",
    question: "Can fraud be spotted when fraudulent cases are rare in the data?",
    approach: [
      "Cleaned, transformed and prepared healthcare data for machine learning",
      "Handled the imbalanced classes with the SMOTE-ENN technique",
      "Visualized results to highlight potentially fraudulent patterns",
    ],
    tools: ["Python", "Pandas", "SMOTE-ENN"],
  },
];

export const publication = {
  title: "Enhancing Medicare Fraud Detection Through Machine Learning with SMOTE-ENN",
  year: "2026",
  venue: "Scopus-indexed journal",
  summary:
    "Applies machine learning with SMOTE-ENN to imbalanced healthcare data for fraud detection and predictive analysis.",
};

export type SkillIcon =
  | "sql"
  | "python"
  | "mysql"
  | "powerbi"
  | "tableau"
  | "excel"
  | "pandas"
  | "numpy"
  | "matplotlib"
  | "clean"
  | "eda"
  | "interpret";

/** Levels are self-ratings: change the numbers to match how you see yourself. */
export const skillGroups: {
  title: string;
  skills: { name: string; level: number; icon: SkillIcon }[];
}[] = [
  {
    title: "Query and code",
    skills: [
      { name: "SQL", level: 85, icon: "sql" },
      { name: "Python", level: 75, icon: "python" },
      { name: "MySQL", level: 80, icon: "mysql" },
    ],
  },
  {
    title: "BI and visualisation",
    skills: [
      { name: "Power BI", level: 80, icon: "powerbi" },
      { name: "Tableau", level: 75, icon: "tableau" },
      { name: "Microsoft Excel", level: 85, icon: "excel" },
    ],
  },
  {
    title: "Python libraries",
    skills: [
      { name: "Pandas", level: 75, icon: "pandas" },
      { name: "NumPy", level: 70, icon: "numpy" },
      { name: "Matplotlib", level: 70, icon: "matplotlib" },
    ],
  },
  {
    title: "Analysis",
    skills: [
      { name: "Data cleaning", level: 85, icon: "clean" },
      { name: "Exploratory analysis", level: 80, icon: "eda" },
      { name: "Data interpretation", level: 80, icon: "interpret" },
    ],
  },
];

export const sqlConcepts = [
  "DDL",
  "DML",
  "DQL",
  "TCL",
  "DCL",
  "Joins",
  "Subqueries",
  "Aggregate functions",
];

export const spokenLanguages = ["English", "Tamil"];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  minutes: number;
  sections: { heading: string; body: string; code?: string }[];
};

export const articles: Article[] = [
  {
    slug: "cleaning-checklist",
    title: "A cleaning checklist before you chart anything",
    excerpt: "Five checks that stop a good-looking dashboard from telling the wrong story.",
    tag: "Data cleaning",
    minutes: 3,
    sections: [
      {
        heading: "Count the rows twice",
        body: "Note the row count when data arrives and again after every join. A join that silently multiplies rows will inflate every total that follows, and nothing on the chart will look broken.",
      },
      {
        heading: "Look for the same thing spelled three ways",
        body: "Chennai, chennai and CHENNAI are one city to you and three to your tool. Trim spaces, standardise case, then list the distinct values and read them.",
      },
      {
        heading: "Decide what a blank means",
        body: "Missing can mean zero, unknown or not applicable. Each leads to a different average. Write your choice down so the next person does not have to guess.",
      },
      {
        heading: "Check dates and units",
        body: "Mixed day-month formats and mixed currencies are the two errors that survive longest, because the values still look reasonable one row at a time.",
      },
      {
        heading: "Reconcile one number by hand",
        body: "Pick a single month or region and verify its total against the source. If that one matches, you have earned some confidence in the rest.",
      },
    ],
  },
  {
    slug: "window-functions",
    title: "SQL window functions, with a sales table",
    excerpt: "Running totals and rankings without collapsing your rows.",
    tag: "SQL",
    minutes: 4,
    sections: [
      {
        heading: "Why not GROUP BY?",
        body: "GROUP BY folds many rows into one. A window function looks across related rows and keeps every row, so you can show each sale next to its running total.",
      },
      {
        heading: "Running total",
        body: "PARTITION BY restarts the calculation for each region. ORDER BY decides the direction the total grows.",
        code: "SELECT region, sale_date, amount,\n       SUM(amount) OVER (\n         PARTITION BY region\n         ORDER BY sale_date\n       ) AS running_total\nFROM sales;",
      },
      {
        heading: "Top three per group",
        body: "Rank inside each region, then filter in an outer query. RANK leaves gaps after ties; DENSE_RANK does not.",
        code: "SELECT * FROM (\n  SELECT region, product, revenue,\n         RANK() OVER (\n           PARTITION BY region\n           ORDER BY revenue DESC\n         ) AS position\n  FROM product_revenue\n) ranked\nWHERE position <= 3;",
      },
    ],
  },
  {
    slug: "choose-a-chart",
    title: "Choosing the right chart in thirty seconds",
    excerpt: "Start with the question, and the chart mostly picks itself.",
    tag: "Visualisation",
    minutes: 2,
    sections: [
      {
        heading: "Comparing categories",
        body: "Use bars, sorted from largest to smallest. Horizontal bars give long names room to breathe.",
      },
      {
        heading: "Showing change over time",
        body: "Use a line. Keep it to a handful of series; beyond that, small multiples are easier to read than a tangle.",
      },
      {
        heading: "Looking for a relationship",
        body: "Use a scatter plot. It shows clusters and outliers that a single correlation number hides.",
      },
      {
        heading: "Parts of a whole",
        body: "A donut works for two or three parts. With more, a sorted bar chart is kinder to the reader.",
      },
    ],
  },
  {
    slug: "average-lies",
    title: "When the average misleads",
    excerpt: "One large value can move the mean a long way. Here is what to report with it.",
    tag: "Statistics",
    minutes: 2,
    sections: [
      {
        heading: "A small example",
        body: "Five orders of 200, 220, 240, 260 and 5,000 rupees average 1,184 rupees, although four of the five are under 300. The median, 240, describes a typical order far better.",
      },
      {
        heading: "Report a pair",
        body: "Show the median with the mean. When they are far apart, that gap is itself a finding: something in the tail deserves a closer look.",
      },
      {
        heading: "Then show the spread",
        body: "A histogram or box plot takes a few seconds to build and often changes the conversation from one number to two groups of customers.",
      },
    ],
  },
];

export type CodingId = "leetcode" | "github" | "skillrack" | "hackerrank" | "kaggle" | "codechef";

/** Add your full profile address to `url`. Empty means "link coming soon". */
export const codingProfiles: {
  id: CodingId;
  name: string;
  url: string;
  handle: string;
  blurb: string;
}[] = [
  {
    id: "github",
    name: "GitHub",
    url: profile.github,
    handle: "vishnupriya0488",
    blurb: "Code, queries and project files.",
  },
  { id: "leetcode", name: "LeetCode", url: "", handle: "", blurb: "SQL and algorithm problems." },
  { id: "skillrack", name: "SkillRack", url: "", handle: "", blurb: "Programming challenges and code tracks." },
  { id: "hackerrank", name: "HackerRank", url: "", handle: "", blurb: "SQL and Python practice." },
  { id: "kaggle", name: "Kaggle", url: "", handle: "", blurb: "Datasets and exploratory notebooks." },
  { id: "codechef", name: "CodeChef", url: "", handle: "", blurb: "Contest problems that keep logic sharp." },
];

export type SocialId = "linkedin" | "instagram" | "github" | "youtube" | "twitter";

/** Add your profile address to `url`. Empty means "link coming soon". */
export const socials: { id: SocialId; name: string; url: string }[] = [
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/in/vishnupriya-l-6544442a1" },
  { id: "instagram", name: "Instagram", url: "" },
  { id: "github", name: "GitHub", url: profile.github },
  { id: "youtube", name: "YouTube", url: "" },
  { id: "twitter", name: "Twitter / X", url: "" },
];

export function pageHead(title: string, description: string) {
  const full = `${title} | ${profile.fullName}, ${profile.role}`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
