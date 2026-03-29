const STORAGE_KEY = 'termlease_sublets';

const seedListings = [
  {
    id: 'seed-1',
    title: 'Sunny 1 Bedroom near UW',
    address: '275 Lester St, Waterloo, ON',
    city: 'Waterloo, ON',
    price: 850,
    term: 'Spring 2026',
    start_date: '2026-05-01',
    end_date: '2026-08-31',
    description: 'Fully furnished room in a clean student apartment. 10 minute walk to campus.',
    images: ['https://placehold.co/900x600/e31837/ffffff?text=TermLease+Listing'],
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    utilities_included: true,
    contact_email: 'alex@example.com',
    contact_name: 'Alex',
    status: 'active',
    created_at: '2026-03-20T10:00:00.000Z'
  },
  {
    id: 'seed-2',
    title: '2 Bed Apartment Close to Laurier',
    address: '168 Albert St, Waterloo, ON',
    city: 'Waterloo, ON',
    price: 780,
    term: 'Fall 2026',
    start_date: '2026-09-01',
    end_date: '2026-12-31',
    description: 'Great for friends looking to split a place. Laundry in building and bus stop outside.',
    images: ['https://placehold.co/900x600/111827/ffffff?text=Student+Sublet'],
    bedrooms: 2,
    bathrooms: 1,
    furnished: false,
    utilities_included: false,
    contact_email: 'maria@example.com',
    contact_name: 'Maria',
    status: 'active',
    created_at: '2026-03-22T14:30:00.000Z'
  },
  {
    id: 'seed-3',
    title: 'Budget Friendly Room for Winter Term',
    address: '308 King St N, Waterloo, ON',
    city: 'Waterloo, ON',
    price: 650,
    term: 'Winter 2026',
    start_date: '2026-01-01',
    end_date: '2026-04-30',
    description: 'Affordable sublet with utilities included. Ideal for co-op or one academic term.',
    images: ['https://placehold.co/900x600/f59e0b/ffffff?text=Waterloo+Sublet'],
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    utilities_included: true,
    contact_email: 'sam@example.com',
    contact_name: 'Sam',
    status: 'active',
    created_at: '2026-03-24T18:00:00.000Z'
  }
];

function read() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedListings));
    return seedListings;
  }

  try {
    return JSON.parse(stored);
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedListings));
    return seedListings;
  }
}

function write(listings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

export function getAllListings() {
  return read().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export function getActiveListings() {
  return getAllListings().filter((listing) => listing.status !== 'rented');
}

export function createListing(listing) {
  const listings = read();
  const newListing = {
    ...listing,
    id: crypto.randomUUID(),
    status: 'active',
    created_at: new Date().toISOString(),
  };
  listings.unshift(newListing);
  write(listings);
  return newListing;
}

export function deleteListing(id) {
  const listings = read().filter((listing) => listing.id !== id);
  write(listings);
}

export function updateListing(id, updates) {
  const listings = read().map((listing) => (
    listing.id === id ? { ...listing, ...updates } : listing
  ));
  write(listings);
  return listings.find((listing) => listing.id === id);
}
