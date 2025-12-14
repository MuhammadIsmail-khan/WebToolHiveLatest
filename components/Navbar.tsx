import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'PDF Tools', href: 'tools' },
  { label: 'AI Tools', href: 'tools' },
  { label: 'Image Tools', href: 'tools' },
  { label: 'Text Tools', href: 'tools' },
  { label: 'Calculators', href: 'tools' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check local storage or system preference
    if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  const handleNavClick = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="h-[80px] sticky top-0 bg-white dark:bg-[#020202]/90 backdrop-blur-md z-50 w-full transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border-b border-gray-100 dark:border-emerald-900/50 flex items-center">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 w-full h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
            <img src="/logo.png" alt="WebToolHive" className="h-10 w-auto object-contain dark:brightness-0 dark:invert" />
            <span className="font-bold text-2xl text-[#0F172A] dark:text-white tracking-tight">WebToolHive</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={`#${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-[#475569] dark:text-gray-300 hover:text-[#059669] dark:hover:text-[#34D399] font-medium text-base transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
             {/* Dark Mode Toggle */}
             <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-emerald-900/30 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
            </button>

            <button 
              onClick={(e) => handleNavClick(e, 'tools')}
              className="bg-[#059669] hover:bg-[#047857] text-white px-6 py-3 rounded-xl text-base font-semibold transition-all shadow-sm hover:shadow-md"
            >
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
             <button
              onClick={toggleDarkMode}
              className="p-2 text-gray-500 dark:text-gray-300"
            >
              {isDark ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#475569] dark:text-white hover:text-[#059669] focus:outline-none"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-[#020202] border-t border-gray-100 dark:border-emerald-900 absolute top-[80px] w-full shadow-lg h-screen">
          <div className="px-6 pt-4 pb-8 space-y-2">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={`#${item.href}`}
                className="block px-4 py-3 rounded-xl text-lg font-medium text-[#0F172A] dark:text-white hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-[#059669]"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-6">
              <button 
                onClick={(e) => handleNavClick(e, 'tools')}
                className="w-full bg-[#059669] text-white px-5 py-4 rounded-xl text-lg font-semibold"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;