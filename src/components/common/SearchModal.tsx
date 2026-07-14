import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Search, ArrowRight, CornerDownLeft } from 'lucide-react';

export const SearchModal: React.FC = () => {
  const { isOpen, setIsOpen, query, setQuery, results } = useSearch();
  const navigate = useNavigate();

  const handleSelect = (url: string) => {
    navigate(url);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-xl p-0 gap-0 overflow-hidden bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Search Site</DialogTitle>
          <DialogDescription>Search for services, calculators, blogs, and pages.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center border-b border-slate-100 px-4 py-3">
          <Search className="h-5 w-5 text-slate-400 mr-3 shrink-0" />
          <input
            type="text"
            className="w-full text-slate-800 placeholder-slate-400 bg-transparent outline-none text-base border-none focus:ring-0"
            placeholder="Type to search services, calculators, blogs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-[10px] font-medium text-slate-400 shrink-0">
            ESC
          </kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {query.trim() === '' ? (
            <div className="p-6 text-center text-slate-400">
              <p className="text-sm">Search services, tools, or resources.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['GST Calculator', 'IPO Advisory', 'Virtual CFO', 'EMI Tool', 'Blogs'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      let url = '/';
                      if (tag.includes('GST')) url = '/calculators?tab=gst';
                      else if (tag.includes('IPO')) url = '/services/ipo-advisory';
                      else if (tag.includes('CFO')) url = '/services/virtual-cfo';
                      else if (tag.includes('EMI')) url = '/calculators?tab=emi';
                      else if (tag.includes('Blogs')) url = '/resources';
                      handleSelect(url);
                    }}
                    className="px-3 py-1 rounded-full text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No results found for &ldquo;<span className="text-slate-700 font-semibold">{query}</span>&rdquo;
            </div>
          ) : (
            <div className="space-y-1">
              <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Matching Results ({results.length})
              </div>
              {results.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.url)}
                  className="w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition group focus:bg-slate-50 focus:outline-none"
                >
                  <div className="mt-0.5 shrink-0 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 group-hover:bg-teal-50 group-hover:text-teal-600">
                    {item.category}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-800 flex items-center gap-1.5 group-hover:text-teal-900">
                      {item.title}
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 text-teal-600 transition transform translate-x-[-4px] group-hover:translate-x-0" />
                    </div>
                    <div className="text-xs text-slate-500 truncate mt-0.5">
                      {item.description}
                    </div>
                  </div>
                  <div className="hidden group-hover:flex items-center text-[10px] text-slate-400 gap-0.5 shrink-0">
                    <span>Select</span>
                    <CornerDownLeft className="h-3 w-3" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
