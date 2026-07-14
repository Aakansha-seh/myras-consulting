export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  stats: { label: string; value: string }[];
}

export interface ServiceDetail {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  icon: string; // Lucide icon name
  benefits: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[]; // Slug array
  caseStudies: CaseStudy[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}
