import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { name: 'Home', href: '/', type: 'internal' },
  { name: 'Work', href: '#work', type: 'anchor' },
  { name: 'Capabilities', href: '#capabilities', type: 'anchor' },
  { name: 'About', href: '#about', type: 'anchor' },
  { name: 'Contact', href: '#contact', type: 'anchor' },
  { name: 'About Thomaz', href: '/about-thomaz', type: 'internal' }
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (location.hash && /^#[\w-]+$/.test(location.hash)) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const [activeSection, setActiveSection] = useState('/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Keep one selected destination, including the gaps between sections.
      let current = '/';
      if (location.pathname === '/') {
        for (const item of navItems.filter(item => item.type === 'anchor')) {
          const element = document.getElementById(item.href.slice(1));
          if (element && element.getBoundingClientRect().top <= 100) {
            current = item.href;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  const activeHref = location.pathname === '/' ? activeSection : location.pathname;


  const handleNavClick = (href: string, type: string) => {
    if (type === 'anchor') {
      if (location.pathname !== '/') {
        navigate('/' + href);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    setIsOpen(false);
  };

  return (
    <>

      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed inset-x-0 top-0 z-50 backdrop-blur-xl bg-background/95 border-b transition-colors ${
          scrolled ? 'border-taupe/50' : 'border-taupe/25'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 group cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <img src="/w-logo.svg" alt="" className="w-11 rounded-lg bg-neutral-950 p-1.5 dark:bg-transparent" />
              <div className="flex flex-col">
                <motion.span
                  className="text-lg font-bold text-foreground"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  Wynn Solutions
                </motion.span>
                <span className="text-xs text-muted-foreground">Myanmar</span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => {
                const isActive = activeHref === item.href;

                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.type === 'internal' ? (
                      <Link
                        to={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`relative inline-flex items-center justify-center h-9 px-3.5 rounded-xl text-sm font-medium transition-all duration-300 group overflow-hidden ${
                          isActive
                            ? 'text-brand bg-card border border-brand/30'
                            : 'text-muted-foreground hover:text-foreground border border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span className="relative z-10 block h-[18px] overflow-hidden">
                          <span className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[18px]">
                            <span className="h-[18px] flex items-center">{item.name}</span>
                            <span className="h-[18px] flex items-center font-semibold">{item.name}</span>
                          </span>
                        </span>

                        {/* Active indicator */}
                        {isActive && (
                          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-leaf" />
                        )}
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleNavClick(item.href, item.type)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`relative inline-flex items-center justify-center h-9 px-3.5 rounded-xl text-sm font-medium transition-all duration-300 group overflow-hidden cursor-pointer ${
                          isActive
                            ? 'text-brand bg-card border border-brand/30'
                            : 'text-muted-foreground hover:text-foreground border border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <span className="relative z-10 block h-[18px] overflow-hidden">
                          <span className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[18px]">
                            <span className="h-[18px] flex items-center">{item.name}</span>
                            <span className="h-[18px] flex items-center font-semibold">{item.name}</span>
                          </span>
                        </span>

                        {/* Active indicator */}
                        {isActive && (
                          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-leaf" />
                        )}
                      </button>
                    )}
                  </motion.div>
                );
              })}

              {/* Theme Toggle Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="ml-3 p-2 rounded-xl text-muted-foreground hover:text-foreground relative overflow-hidden group transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-800 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-neutral-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
              </motion.button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden space-x-3">
              {/* Mobile Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-neutral-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground transition-colors duration-300 border border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t"
              style={{
                background: theme === 'dark'
                  ? 'linear-gradient(135deg, rgba(16, 16, 16,0.9) 0%, rgba(216,185,149,0.1) 50%, rgba(216,185,149,0.1) 100%)'
                  : 'rgba(255, 248, 231,0.95)',
                backdropFilter: 'blur(20px)',
                borderColor: theme === 'dark' ? 'rgba(216,185,149,0.2)' : 'rgba(16, 16, 16,0.05)'
              }}
            >
              <div className="px-4 py-6 space-y-3">
                {navItems.map((item, index) => {
                  const isActive = activeHref === item.href;

                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {item.type === 'internal' ? (
                        <Link
                          to={item.href}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => setIsOpen(false)}
                          className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                            isActive
                              ? 'text-muted-foreground dark:text-neutral-300'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                          style={{
                            background: isActive
                              ? theme === 'dark'
                                ? 'linear-gradient(135deg, rgba(216,185,149,0.2) 0%, rgba(216,185,149,0.2) 100%)'
                                : 'rgba(216,185,149,0.1)'
                              : 'transparent',
                            backdropFilter: isActive ? 'blur(10px)' : 'none',
                            border: isActive
                              ? theme === 'dark' ? '1px solid rgba(216,185,149,0.3)' : '1px solid rgba(216,185,149,0.2)'
                              : '1px solid transparent',
                          }}
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleNavClick(item.href, item.type)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 border ${
                            isActive
                              ? 'text-muted-foreground dark:text-neutral-300 bg-neutral-500/10 border-neutral-500/30'
                              : 'text-muted-foreground hover:text-foreground border-transparent'
                          }`}
                        >
                          {item.name}
                        </button>
                      )}
                    </motion.div>
                  );
                })}

                {/* Mobile AI Chat Button - Removed */}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navigation;
