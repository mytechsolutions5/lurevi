'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Link } from '@/src/compat/router';
import { useCurrency } from '@/src/contexts/CurrencyContext';
import { useAuth } from '@/src/contexts/AuthContext';

const EditorialNavbar: React.FC = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <header
      id="main-header"
      className="fixed top-0 inset-x-0 z-40 h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-colors duration-300"
      style={{
        background: 'rgba(246, 243, 236, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      {/* Left: Brand & Real Navigation Tabs */}
      <div className="flex items-center gap-5 lg:gap-7">
        <Link
          to="/categories"
          title="Categories"
          aria-label="Categories"
          className="p-1.5 rounded-full text-[#222538] hover:bg-[#2A2E47]/[0.07] transition-colors"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </Link>

        <Link
          to="/"
          className="text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#222538] hover:opacity-80 transition-opacity"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          LUREVI
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-[13px] font-medium text-[#6B655D]">
          <Link to="/categories/digital-art" className="hover:text-[#222538] transition-colors">
            Art
          </Link>
          <Link to="/shop" className="hover:text-[#222538] transition-colors">
            Shop
          </Link>
          <Link to="/collections" className="hover:text-[#222538] transition-colors">
            Collections
          </Link>
          <Link to="/about-us" className="hover:text-[#222538] transition-colors">
            About
          </Link>
          <Link to="/help-center" className="hover:text-[#222538] transition-colors">
            Help
          </Link>
        </nav>
      </div>

      {/* Right: Search, Currency, Account, Favorites, Bag */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <form onSubmit={handleSearchSubmit} className="relative hidden sm:flex items-center">
          <svg
            className="w-3.5 h-3.5 text-[#8A8277] absolute left-3 pointer-events-none"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            aria-label="Search artworks or products"
            className="w-36 lg:w-48 pl-8 pr-11 py-1.5 rounded-full bg-[#FAF8F3] border border-[#2A2E47]/15 text-xs text-[#222538] placeholder:text-[#8E867B] focus:outline-none focus:border-[#2A2E47]/45 transition-all"
          />
          <span className="pointer-events-none absolute right-2.5 px-1.5 py-0.5 rounded text-[10px] font-mono text-[#524E48] bg-[#EFECE5] border border-[#2A2E47]/15">
            ⌘K
          </span>
        </form>

        <Link
          to={user ? '/dashboard' : '/sign-in'}
          title={user ? 'Dashboard' : 'Sign In'}
          aria-label={user ? 'Dashboard' : 'Sign In'}
          className="p-2 rounded-full text-[#3D3A36] hover:bg-[#2A2E47]/[0.07] transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </Link>

        <Link
          to="/favorites"
          title="Saved Artworks"
          aria-label="Saved Artworks"
          className="relative p-2 rounded-full text-[#3D3A36] hover:bg-[#2A2E47]/[0.07] transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </Link>

        <Link
          to="/cart"
          title="Shopping Bag"
          aria-label="Shopping Bag"
          className="relative p-2 rounded-full text-[#3D3A36] hover:bg-[#2A2E47]/[0.07] transition-colors"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </Link>
      </div>
    </header>
  );
};

export default EditorialNavbar;
