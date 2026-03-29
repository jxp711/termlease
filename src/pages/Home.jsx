import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import HeroBanner from '../components/HeroBanner';
import SubletCard from '../components/SubletCard';
import MissionSection from '../components/MissionSection';
import { getActiveListings } from '@/lib/localListings';

const INITIAL_COUNT = 4;
const LOAD_MORE_COUNT = 4;

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [filters, setFilters] = useState({});
  const listings = useMemo(() => getActiveListings(), []);

  const filteredListings = listings.filter((listing) => {
    if (filters.term && filters.term !== 'ALL' && listing.term !== filters.term) return false;
    if (filters.minPrice && listing.price < filters.minPrice) return false;
    if (filters.maxPrice && listing.price > filters.maxPrice) return false;
    if (filters.query) {
      const query = filters.query.toLowerCase();
      const searchableText = `${listing.title} ${listing.address} ${listing.description || ''}`.toLowerCase();
      if (!searchableText.includes(query)) return false;
    }
    return true;
  });

  const visibleListings = filteredListings.slice(0, visibleCount);
  const hasMore = visibleCount < filteredListings.length;

  return (
    <div>
      <HeroBanner onSearch={(nextFilters) => {
        setFilters(nextFilters);
        setVisibleCount(INITIAL_COUNT);
      }} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-center tracking-tight">
          Explore sublets in <span className="text-primary">Waterloo, ON</span>
        </h2>

        {filteredListings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No sublets found matching your search.</p>
            <p className="text-sm text-muted-foreground mt-2">Try a different term, price, or keyword.</p>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {visibleListings.map((listing, index) => (
              <SubletCard key={listing.id} listing={listing} index={index} />
            ))}
          </div>
        )}

        {hasMore && (
          <div className="text-center mt-10">
            <Button
              onClick={() => setVisibleCount((current) => current + LOAD_MORE_COUNT)}
              className="bg-primary text-white hover:bg-primary/90 font-semibold px-8 py-3 h-12 text-base shadow-lg hover:shadow-xl transition-all"
            >
              View More Listings
            </Button>
          </div>
        )}
      </section>

      <MissionSection
        missionImage1="https://placehold.co/800x500/e31837/ffffff?text=Waterloo+Students"
        missionImage2="https://placehold.co/800x500/111827/ffffff?text=Student+Housing"
      />
    </div>
  );
}
