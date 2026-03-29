import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Home, PlusCircle, List, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { label: 'Home', icon: Home, path: '/' },
  { label: 'Add a Sublet', icon: PlusCircle, path: '/post' },
  { label: 'My Sublets', icon: List, path: '/my-sublets' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.div>
            <span className="text-sm font-semibold tracking-wide hidden sm:inline">MENU</span>
          </button>

          <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 transform translate-x-0.5 translate-y-0.5">
                <svg viewBox="0 0 32 32" fill="hsl(351, 82%, 49%)" opacity="0.4"><path d="M16 4L4 14V28H12V20H20V28H28V14L16 4Z" /></svg>
              </div>
              <div className="absolute inset-0">
                <svg viewBox="0 0 32 32" fill="hsl(351, 82%, 49%)"><path d="M16 4L4 14V28H12V20H20V28H28V14L16 4Z" /></svg>
              </div>
            </div>
            <span className="font-bold text-lg tracking-tight text-foreground">TermLease<span className="text-muted-foreground font-normal">.com</span></span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-sm font-medium text-muted-foreground hidden sm:inline">Hackathon Demo</span>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs sm:text-sm px-3 sm:px-4 h-9 shadow-md hover:shadow-lg transition-all" onClick={() => { setMenuOpen(false); navigate('/post'); }}>
              Add a Sublet
            </Button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-40 bg-primary">
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {menuItems.map((item, index) => (
                <motion.div key={item.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
                  <Link to={item.path} onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-white hover:opacity-80 transition-opacity">
                    <item.icon className="h-6 w-6" />
                    <span className="text-3xl sm:text-5xl font-light tracking-wide">{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
