import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { deleteListing, getAllListings, updateListing } from '@/lib/localListings';

export default function MySublets() {
  const [refreshKey, setRefreshKey] = useState(0);
  const listings = useMemo(() => getAllListings(), [refreshKey]);

  const handleDelete = (id) => {
    deleteListing(id);
    toast.success('Listing deleted');
    setRefreshKey((value) => value + 1);
  };

  const toggleStatus = (listing) => {
    const nextStatus = listing.status === 'active' ? 'rented' : 'active';
    updateListing(listing.id, { status: nextStatus });
    toast.success(`Listing marked as ${nextStatus}`);
    setRefreshKey((value) => value + 1);
  };

  return (
    <div className="pt-14 min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold">My Sublets</h1>
          <Link to="/post">
            <Button className="bg-primary text-white hover:bg-primary/90 font-semibold">
              <PlusCircle className="h-4 w-4 mr-2" />
              New Listing
            </Button>
          </Link>
        </div>

        {listings.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-xl border border-border">
            <p className="text-muted-foreground text-lg">You have not added any demo sublets yet.</p>
            <Link to="/post">
              <Button className="mt-4 bg-primary text-white hover:bg-primary/90 font-semibold">
                Post Your First Sublet
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start"
              >
                <div className="w-full sm:w-32 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <img
                    src={listing.images?.[0] || 'https://placehold.co/500x300/e5e7eb/111827?text=No+Photo'}
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-foreground truncate">{listing.title}</h3>
                      <p className="text-sm text-muted-foreground">{listing.address}</p>
                    </div>
                    <Badge
                      variant={listing.status === 'active' ? 'default' : 'secondary'}
                      className={listing.status === 'active' ? 'bg-green-100 text-green-700' : ''}
                    >
                      {listing.status}
                    </Badge>
                  </div>
                  <p className="text-lg font-bold text-primary mt-1">${listing.price}/mo</p>
                  <p className="text-xs text-muted-foreground">{listing.term} · {listing.start_date} to {listing.end_date}</p>
                </div>

                <div className="flex sm:flex-col gap-2 flex-shrink-0">
                  <Button size="sm" variant="outline" onClick={() => toggleStatus(listing)} className="text-xs">
                    {listing.status === 'active' ? 'Mark Rented' : 'Reactivate'}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleDelete(listing.id)} className="text-xs text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
