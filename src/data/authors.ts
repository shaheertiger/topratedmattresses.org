export const SITE_URL = 'https://www.topratedmattresses.org';

export interface Author {
  slug: string;
  name: string;
  role: string;
  short: string;
  bio: string[];
  initials: string;
  beat: string[];
  education?: { degree: string; school: string }[];
  certifications?: { name: string; issuer: string; issuerUrl?: string }[];
  sameAs?: string[];
}

export const AUTHORS: Record<string, Author> = {
  'shaheer-ali-khan': {
    slug: 'shaheer-ali-khan',
    name: 'Shaheer Ali Khan',
    role: 'Sleep Products Editor',
    initials: 'SK',
    short:
      'Shaheer Ali Khan holds a PhD in Materials Science and Engineering from Georgia Tech and is an ASQ Certified Quality Engineer and Certified Reliability Engineer. He compares mattresses on their materials, construction, warranties and owner-reported durability.',
    bio: [
      'Shaheer Ali Khan writes and edits the mattress and sleep guides at Top Rated Mattresses.',
      'His background is in materials and reliability: he holds a PhD in Materials Science and Engineering from the Georgia Institute of Technology, an MS in Mechanical Engineering from the University of Michigan and a BS in Mechanical Engineering from Purdue University, and is certified by the American Society for Quality as a Quality Engineer and a Reliability Engineer. That is the lens he brings to mattresses: what the foams and coils are, how dense they are, what the warranty actually covers, and what owners report after the first year.',
      'The guides on this site are research-based. Picks come from manufacturer specifications, warranty and trial terms, published certifications and large samples of owner reviews, not from in-home testing, and every page says so.',
    ],
    beat: [
      'Mattresses: foam, hybrid, latex and innerspring',
      'Mattress materials and foam density',
      'Warranties and sleep trials',
      'Mattress toppers, protectors and pillows',
      'Mattress sizes and bedroom fit',
    ],
    education: [
      { degree: 'PhD, Materials Science and Engineering', school: 'Georgia Institute of Technology' },
      { degree: 'MS, Mechanical Engineering', school: 'University of Michigan' },
      { degree: 'BS, Mechanical Engineering', school: 'Purdue University' },
    ],
    certifications: [
      { name: 'Certified Quality Engineer (CQE)', issuer: 'American Society for Quality (ASQ)', issuerUrl: 'https://asq.org/' },
      { name: 'Certified Reliability Engineer (CRE)', issuer: 'American Society for Quality (ASQ)', issuerUrl: 'https://asq.org/' },
    ],
    sameAs: ['https://www.linkedin.com/in/shaheer-ali-khan-data'],
  },
};

export const DEFAULT_AUTHOR = 'shaheer-ali-khan';

// One author covers every page for now; add authors here and route by topic as the site grows.
export function authorForPath(_path = ''): string {
  return DEFAULT_AUTHOR;
}

const resolve = (slugOrPath: string) =>
  AUTHORS[slugOrPath.startsWith('/') ? authorForPath(slugOrPath) : slugOrPath] ?? AUTHORS[DEFAULT_AUTHOR];

export const authorName = (slugOrPath: string = DEFAULT_AUTHOR) => resolve(slugOrPath).name;

// Accepts an author slug or a page path ("/best-shop-vac/").
export function authorSchema(slugOrPath: string = DEFAULT_AUTHOR) {
  const a = resolve(slugOrPath);
  return {
    '@type': 'Person',
    name: a.name,
    url: `${SITE_URL}/authors/${a.slug}/`,
    jobTitle: a.role,
    worksFor: { '@type': 'Organization', name: 'Top Rated Mattresses', url: SITE_URL },
    knowsAbout: a.beat,
    ...(a.education?.length
      ? { alumniOf: [...new Set(a.education.map((e) => e.school))].map((name) => ({ '@type': 'CollegeOrUniversity', name })) }
      : {}),
    ...(a.certifications?.length
      ? {
          hasCredential: a.certifications.map((c) => ({
            '@type': 'EducationalOccupationalCredential',
            name: c.name,
            credentialCategory: 'certification',
            recognizedBy: { '@type': 'Organization', name: c.issuer, ...(c.issuerUrl ? { url: c.issuerUrl } : {}) },
          })),
        }
      : {}),
    ...(a.sameAs?.length ? { sameAs: a.sameAs } : {}),
  };
}
