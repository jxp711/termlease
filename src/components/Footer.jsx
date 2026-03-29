import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-5xl sm:text-7xl lg:text-[120px] font-extralight tracking-tight leading-none text-white/10 select-none overflow-hidden">
          Subletting for Students
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-sm tracking-widest uppercase mb-4 text-white/60">TermLease</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              A simplified hackathon demo for browsing and posting student sublets in Waterloo.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-widest uppercase mb-4 text-white/60">Navigate</h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-white/40 hover:text-white transition-colors">Home</Link>
              <Link to="/post" className="text-sm text-white/40 hover:text-white transition-colors">Add a Sublet</Link>
              <Link to="/my-sublets" className="text-sm text-white/40 hover:text-white transition-colors">My Sublets</Link>
              <Link to="/settings" className="text-sm text-white/40 hover:text-white transition-colors">Settings</Link>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-widest uppercase mb-4 text-white/60">Notes</h3>
            <div className="flex flex-col gap-2 text-sm text-white/40">
              <span>No real authentication</span>
              <span>No backend database</span>
              <span>Listings saved in localStorage</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/30">© 2026 TermLease hackathon demo.</p>
        </div>
      </div>
    </footer>
  );
}
