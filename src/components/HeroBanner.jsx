import { useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from 'framer-motion';

const terms = ['ALL', 'Spring 2026', 'Winter 2026', 'Fall 2026'];

export default function HeroBanner({ onSearch }) {
  const [activeTerm, setActiveTerm] = useState('ALL');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    onSearch?.({
      term: activeTerm,
      minPrice: minPrice ? Number(minPrice) : null,
      maxPrice: maxPrice ? Number(maxPrice) : null,
      query: searchQuery,
      location: 'Waterloo, ON',
    });
  };

  return (
    <div className="relative bg-primary overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-10 sm:pt-28 sm:pb-14">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white text-center tracking-tight"
        >
          Welcome to TermLease!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white/80 text-center mt-3 text-base sm:text-lg font-light tracking-wide"
        >
          Discover sublets near you
        </motion.p>

        {/* Term Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mt-8"
        >
          {terms.map((term) => (
            <button
              key={term}
              onClick={() => setActiveTerm(term)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTerm === term
                  ? 'bg-white text-primary shadow-lg'
                  : 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
              }`}
            >
              {term}
            </button>
          ))}
        </motion.div>

        {/* Search Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 flex flex-col sm:flex-row items-center gap-3 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Input
              type="number"
              placeholder="Min $"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-24 bg-white/15 border-white/20 text-white placeholder:text-white/50 focus:bg-white/25"
            />
            <span className="text-white/60 text-sm">to</span>
            <Input
              type="number"
              placeholder="Max $"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-24 bg-white/15 border-white/20 text-white placeholder:text-white/50 focus:bg-white/25"
            />
          </div>

          <div className="flex items-center gap-2 flex-1 w-full">
            <div className="relative flex-1">
              <Input
                placeholder="Search by address, keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10 bg-white/15 border-white/20 text-white placeholder:text-white/50 focus:bg-white/25 h-10"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/50" />
            </div>
            <Button
              onClick={handleSearch}
              className="bg-white text-primary hover:bg-white/90 font-semibold px-6 h-10 shadow-lg"
            >
              Search
            </Button>
          </div>
        </motion.div>

        {/* Location tag */}
        <p className="text-center text-white/50 text-xs mt-4 tracking-widest uppercase">
          📍 Waterloo, ON
        </p>
      </div>
    </div>
  );
}