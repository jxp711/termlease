# TermLease
🚀 Live Demo: https://termlease.vercel.app/

TermLease is a web app built for a hackathon for browsing and posting student sublets in Waterloo.

It focuses on the core flow:
- browse sublets on the home page
- search and filter listings
- add a new sublet
- view and manage your posted sublets

## Tech Stack
- React
- Vite
- Tailwind CSS
- shadcn/ui components
- Framer Motion

## Main Pages
- **Home**: hero section, search/filter controls, listing feed
- **Add a Sublet**: simple multi-step form for creating a listing
- **My Sublets**: manage demo listings, mark rented, delete
- **Settings / Login / Sign Up**: kept as UI-only demo pages

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the app:
   ```bash
   npm run dev
   ```
3. Open the local Vite URL in your browser.

## Demo Notes
- The app starts with a few seeded example listings.
- New listings are saved in your browser only.
- Clearing browser storage will reset the data.

## Future Improvements
If this were expanded beyond the hackathon, the next steps would be:
- real authentication
- cloud database
- image uploads
- messaging/contact flow
- better moderation and verification
