'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, BookOpen } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Courses', href: '/courses' },
  { name: 'Results', href: '/results' },
  { name: 'Faculty', href: '/faculty' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  const isOpen = openPath === pathname;

  // Sync scroll lock with menu state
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

  // Hide Navbar in Admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo / Brand Name */}
          <Link href="/" className="flex items-center space-x-3 group min-h-[48px] py-1 focus-visible:outline-2 focus-visible:outline-secondary rounded-lg">
            <div className="bg-secondary p-2 rounded-lg text-white shadow-md group-hover:scale-105 transition-transform shrink-0">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-heading text-brand-text leading-none tracking-tight">
                Gyan Kunj
              </span>
              <span className="text-xs text-secondary font-medium tracking-widest uppercase mt-0.5">
                Evening Classes
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors font-body focus-visible:outline-2 focus-visible:outline-secondary ${
                    isActive
                      ? 'text-secondary bg-blue-50/50'
                      : 'text-brand-text/80 hover:text-secondary hover:bg-surface'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <Link
              href="/contact?admission=true"
              className="ml-4 px-5 py-2.5 rounded-lg text-sm font-semibold font-body bg-secondary text-white hover:bg-secondary/90 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-secondary min-h-[44px] flex items-center justify-center cursor-pointer"
            >
              Enroll Now
            </Link>
          </nav>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Hamburger Button */}
            <button
              onClick={() => setOpenPath(current => current === pathname ? null : pathname)}
              className="p-2.5 rounded-lg text-brand-text hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-secondary min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation drawer"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Drawer Navigation */}
      {/* Backdrop overlay */}
      {isOpen && (
        <div 
          onClick={() => setOpenPath(null)}
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-md transition-opacity duration-300 md:hidden"
        />
      )}
      
      {/* Drawer slide-out panel */}
      <div className={`fixed top-0 right-0 z-50 h-full w-4/5 max-w-sm bg-card border-l border-border shadow-2xl transition-transform duration-300 ease-out transform md:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 flex flex-col justify-between h-full">
          <div>
            {/* Header */}
            <div className="flex justify-between items-center pb-6 border-b border-border mb-6">
              <Link href="/" className="flex items-center space-x-2" onClick={() => setOpenPath(null)}>
                <BookOpen className="h-5 w-5 text-secondary" />
                <span className="font-bold font-heading text-brand-text text-sm">Gyan Kunj Classes</span>
              </Link>
              <button
                onClick={() => setOpenPath(null)}
                className="p-2 rounded-lg text-brand-text hover:bg-surface transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
                aria-label="Close navigation drawer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Links List */}
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpenPath(null)}
                    className={`px-4 py-3.5 rounded-lg text-base font-semibold font-body transition-colors focus-visible:outline-2 focus-visible:outline-secondary min-h-[48px] flex items-center ${
                      isActive
                        ? 'text-secondary bg-blue-50/50'
                        : 'text-brand-text/85 hover:text-secondary hover:bg-surface'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* CTA in Drawer Footer */}
          <div className="pt-6 border-t border-border">
            <Link
              href="/contact?admission=true"
              onClick={() => setOpenPath(null)}
              className="block w-full text-center px-5 py-3.5 rounded-xl text-base font-bold font-body bg-secondary text-white hover:bg-secondary/90 shadow-md transition-all min-h-[48px] flex items-center justify-center cursor-pointer"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
