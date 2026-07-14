import React, { createContext, useContext, useState, useEffect } from 'react';
import { SERVICES, BLOGS, FAQS } from '../constants';

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  category: 'Service' | 'Blog' | 'FAQ' | 'Calculator' | 'Page';
  url: string;
}

interface SearchContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  query: string;
  setQuery: (q: string) => void;
  results: SearchItem[];
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);

  // Create unified search index
  const searchIndex: SearchItem[] = [
    // Static Pages
    { id: 'page-home', title: 'Home Page', description: 'Myras Consulting strategic financial advisory home.', category: 'Page', url: '/' },
    { id: 'page-about', title: 'About Us', description: 'Our history, mission, core values, and executive leadership team.', category: 'Page', url: '/about' },
    { id: 'page-services', title: 'Our Services', description: 'Complete listing of accounting, Virtual CFO, tax, and IPO services.', category: 'Page', url: '/services' },
    { id: 'page-industries', title: 'Industries We Serve', description: 'Tailored solutions for tech, retail, real estate, manufacturing, and startups.', category: 'Page', url: '/industries' },
    { id: 'page-resources', title: 'Resources & Insights', description: 'Knowledge center containing blogs, updates, and research papers.', category: 'Page', url: '/resources' },
    { id: 'page-contact', title: 'Contact & Booking', description: 'Schedule a discovery consultation call or message our offices.', category: 'Page', url: '/contact' },
    { id: 'page-portal', title: 'Client Portal Dashboard', description: 'Placeholder for secure client document upload and scheduling.', category: 'Page', url: '/portal' },
    { id: 'page-calculators', title: 'Financial Calculators', description: 'Interactive calculators for GST, EMI, profit margins, and loan expenses.', category: 'Page', url: '/calculators' },
    
    // Services
    ...SERVICES.map(s => ({
      id: `service-${s.id}`,
      title: s.title,
      description: s.shortDesc,
      category: 'Service' as const,
      url: `/services/${s.slug}`
    })),

    // Blogs
    ...BLOGS.map(b => ({
      id: `blog-${b.id}`,
      title: b.title,
      description: b.summary,
      category: 'Blog' as const,
      url: `/resources`
    })),

    // FAQs
    ...FAQS.map((f, i) => ({
      id: `faq-${i}`,
      title: f.question,
      description: f.answer,
      category: 'FAQ' as const,
      url: `/contact`
    })),

    // Calculators
    { id: 'calc-gst', title: 'GST Calculator', description: 'Calculate tax inclusion and exclusion breakdowns easily.', category: 'Calculator', url: '/calculators?tab=gst' },
    { id: 'calc-emi', title: 'EMI Calculator', description: 'Compute monthly principal and interest payouts for loans.', category: 'Calculator', url: '/calculators?tab=emi' },
    { id: 'calc-loan', title: 'Business Loan Calculator', description: 'Calculate full borrowing costs including processing fees.', category: 'Calculator', url: '/calculators?tab=loan' },
    { id: 'calc-breakeven', title: 'Break-even Calculator', description: 'Determine sales volume and revenues required to balance operating costs.', category: 'Calculator', url: '/calculators?tab=breakeven' },
    { id: 'calc-profit', title: 'Profit Margin Calculator', description: 'Check operating, gross, and net profit margins instantly.', category: 'Calculator', url: '/calculators?tab=profit' },
    { id: 'calc-capital', title: 'Working Capital Calculator', description: 'Assess liquidity by evaluating current assets and liabilities.', category: 'Calculator', url: '/calculators?tab=capital' }
  ];

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const filtered = searchIndex.filter(
      item =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery)
    );
    setResults(filtered.slice(0, 8)); // Cap results
  }, [query]);

  // Handle keyboard shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <SearchContext.Provider value={{ isOpen, setIsOpen, query, setQuery, results }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};
