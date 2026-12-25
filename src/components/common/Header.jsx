import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, Search, X } from 'lucide-react';
import { useLayout } from '../../context/LayoutContext';
import Button from './Button';
import Input from './Input';

export default function Header({
  logoText = 'AirVault',
  logoSubtitle = 'Advanced Air Parts Pty Ltd',
  navItems = [],
  ctaLabel = 'Request Quote',
  onCtaClick,
  phone = '',
  telHref = '',
  hours = '',
  location = 'Guildford, NSW 2161',
  dispatch = 'Australia Post & StarTrack',
}) {
  const {
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
    openCallbackModal,
  } = useLayout();
  const { pathname } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    openCallbackModal(trimmed);
    setSearchQuery('');
  };

  const getDesktopLinkClass = ({ isActive }) =>
    [
      'inline-flex h-11 items-center border-b-2 px-1 text-sm font-medium transition-colors',
      isActive
        ? 'border-[#D95D1E] text-white'
        : 'border-transparent text-slate-200 hover:text-white',
    ].join(' ');

  const getMobileLinkClass = ({ isActive }) =>
    [
      'block border-l-4 px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'border-[#D95D1E] bg-[#F1F5F9] text-[#0C2340]'
        : 'border-transparent text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0C2340]',
    ].join(' ');

  const handleMobileCta = () => {
    closeMobileMenu();
    if (onCtaClick) onCtaClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="hidden border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#475569] md:block">
        <div className="mx-auto flex h-8 max-w-6xl items-center justify-between px-4 sm:px-6">
          <span>
            {location}
            {hours ? `  |  ${hours}` : ''}
          </span>
          <div className="flex items-center gap-5">
            {dispatch && <span>{dispatch} Dispatch</span>}
            {phone && (
              <a
                href={telHref || undefined}
                className="inline-flex items-center gap-1.5 font-mono font-medium text-[#0C2340] hover:underline"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                {phone}
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2340]"
        >
          <span className="flex items-center gap-2">
            <span className="h-7 w-1.5 bg-[#D95D1E]" aria-hidden="true" />
            <span>
              <span className="block text-xl font-bold leading-none tracking-tight text-[#0C2340]">
                {logoText}
              </span>
              {logoSubtitle && (
                <span className="mt-0.5 block text-[11px] font-medium text-[#475569]">
                  {logoSubtitle}
                </span>
              )}
            </span>
          </span>
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="hidden max-w-md flex-1 items-center gap-2 md:flex"
          role="search"
        >
          <Input
            name="headerSearch"
            type="search"
            aria-label="Search part number or keyword"
            placeholder="Search part no., compressor, motor, filter..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <Button type="submit" variant="secondary" size="md" className="shrink-0">
            <Search className="h-4 w-4" aria-hidden="true" />
            Search
          </Button>
        </form>

        <div className="hidden items-center gap-3 md:flex">
          {ctaLabel && (
            <Button variant="primary" size="md" onClick={() => onCtaClick && onCtaClick()}>
              {ctaLabel}
            </Button>
          )}
        </div>

        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex items-center justify-center rounded-[3px] border border-[#CBD5E1] p-2 text-[#0C2340] transition-colors hover:bg-[#F1F5F9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C2340] md:hidden"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        aria-label="Primary navigation"
        className="hidden bg-[#0C2340] md:block"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={getDesktopLinkClass}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <span className="text-xs text-slate-300">
            Trade pricing &amp; counter pickup in Guildford
          </span>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E2E8F0] bg-white px-4 py-4 md:hidden"
        >
          <form onSubmit={handleSearchSubmit} className="mb-3 flex gap-2" role="search">
            <Input
              name="mobileSearch"
              type="search"
              aria-label="Search part number or keyword"
              placeholder="Part no. or keyword..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <Button type="submit" variant="secondary" size="md" className="shrink-0">
              Go
            </Button>
          </form>

          <ul className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={closeMobileMenu}
                  className={getMobileLinkClass}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {ctaLabel && (
            <div className="mt-3">
              <Button variant="primary" size="md" fullWidth onClick={handleMobileCta}>
                {ctaLabel}
              </Button>
            </div>
          )}

          {phone && telHref && (
            <p className="mt-3 text-center text-xs text-[#475569]">
              Trade desk:{' '}
              <a href={telHref} className="font-mono font-semibold text-[#0C2340] underline">
                {phone}
              </a>
            </p>
          )}
        </nav>
      )}
    </header>
  );
}
