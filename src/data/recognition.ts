type RecognitionEntry = {
  title: string;
  href: string;
  description?: string;
};

type RecognitionSection = {
  id: string;
  title: string;
  description?: string;
  entries: RecognitionEntry[];
};

// Add entries only when the details can be verified and are approved for public sharing.
export const recognitionSections: RecognitionSection[] = [
  {
    id: 'overview',
    title: 'Professional overview',
    description:
      'I have more than a decade of experience designing, building, and operating data platforms and analytics systems. My work focuses on cloud data architecture, distributed processing, change data capture, and data quality. I am also interested in how reliable data supports transportation and public-safety decisions.',
    entries: [{ title: 'More about my engineering background', href: '/about/' }],
  },
  {
    id: 'endorsements',
    title: 'Client testimonials and professional endorsements',
    entries: [],
  },
  {
    id: 'research',
    title: 'Research publications and Google Scholar',
    entries: [],
  },
  {
    id: 'awards',
    title: 'Awards and industry recognition',
    entries: [],
  },
  {
    id: 'memberships',
    title: 'Professional memberships',
    entries: [],
  },
  {
    id: 'certifications',
    title: 'Professional certifications',
    entries: [],
  },
  {
    id: 'open-source',
    title: 'Open-source contributions',
    entries: [
      {
        title: 'PyIceberg — nested field statistics (PR #3810)',
        href: 'https://github.com/apache/iceberg-python/pull/3810',
        description:
          'Proposed collecting statistics for nested primitive fields and aligning the behavior for inferred column metrics with Apache Iceberg’s Java implementation.',
      },
      {
        title: 'dlt verified-sources — PostgreSQL replication defaults (PR #705)',
        href: 'https://github.com/dlt-hub/verified-sources/pull/705',
        description:
          'Proposed correcting optional defaults in the PostgreSQL replication source and added a regression test for the reported failure.',
      },
    ],
  },
  {
    id: 'speaking-and-writing',
    title: 'Conference speaking and thought leadership',
    description:
      'My technical writing covers engineering practices for reliable pipelines and trustworthy data.',
    entries: [
      {
        title: 'Designing Reliable CDC Pipelines on AWS',
        href: '/writing/designing-reliable-cdc-pipelines-on-aws/',
      },
      {
        title: 'Why Row Counts Aren’t Enough for Data Quality',
        href: '/writing/why-row-counts-arent-enough/',
      },
    ],
  },
  {
    id: 'community-leadership',
    title: 'Community leadership at Spring Garden Estates',
    entries: [],
  },
  {
    id: 'ai-and-impact',
    title: 'AI innovation and business impact',
    entries: [],
  },
];
