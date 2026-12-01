/**
 * Site-wide navigation and identity data.
 * Route paths are declared once here and consumed by the header, footer and
 * sitemap, so navigation never drifts from the pages that exist.
 */

export interface NavLink {
  label: string;
  href: string;
}

export const PRIMARY_NAV: NavLink[] = [
  { label: 'Programme', href: '/#architecture' },
  { label: 'Curriculum', href: '/#curriculum' },
  { label: 'Cohorts', href: '/#cohorts' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Courses', href: '/courses' },
  { label: 'Resources', href: '/resources' },
];

export const FOOTER_NAV: Array<{ title: string; links: NavLink[] }> = [
  {
    title: 'Programme',
    links: [
      { label: 'Architecture walkthrough', href: '/#architecture' },
      { label: 'Six-month curriculum', href: '/#curriculum' },
      { label: 'Upcoming cohorts', href: '/#cohorts' },
      { label: 'Pricing & plans', href: '/#pricing' },
    ],
  },
  {
    title: 'Courses',
    links: [
      { label: 'All courses', href: '/courses' },
      { label: 'Enterprise AI Engineering', href: '/courses/enterprise-ai-engineering' },
      { label: 'Production RAG intensive', href: '/courses/production-rag-hybrid-search' },
      { label: 'LangGraph agent systems', href: '/courses/langgraph-agent-systems' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'All resources', href: '/resources' },
      { label: 'Free 90-minute masterclass', href: '/#masterclass' },
      { label: 'Frequently asked questions', href: '/#faq' },
      { label: 'Talk to the instructor', href: '/#contact' },
    ],
  },
];
