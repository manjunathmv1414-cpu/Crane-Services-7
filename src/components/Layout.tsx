import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO, SERVICES, INDUSTRIES } from '../data/siteData';

export interface NavProps {
  currentPath: string;
  onNavigate: (path: string, preselectService?: string) => void;
}

export function SiteHeader({ currentPath, onNavigate }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'company' | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const go = (path: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  const isDarkHeroRoute =
    currentPath === '/' ||
    currentPath === '/crane-rental' ||
    currentPath.startsWith('/services/');

  const solidHeader = scrolled || !isDarkHeroRoute || openMenu !== null || mobileOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        solidHeader
          ? 'bg-[#021202]/97 backdrop-blur-md border-b border-[#BCBD8B]/15'
          : 'bg-[#021202]/80 backdrop-blur-sm border-b border-[#BCBD8B]/10'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#EFF1ED] hover:text-[#BCBD8B] transition-colors whitespace-nowrap shrink-0"
        >
          {COMPANY_INFO.shortName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#EFF1ED]/85"
        >
          {/* Services Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              aria-expanded={openMenu === 'services'}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#EFF1ED] ${
                currentPath.startsWith('/services') || currentPath === '/crane-rental'
                  ? 'text-[#BCBD8B]'
                  : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'services' && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[740px]">
                <div className="bg-[#021202] border border-[#BCBD8B]/20 shadow-2xl p-6">
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#BCBD8B]/15">
                    <div className="flex items-center gap-6">
                      <a
                        href="/services"
                        onClick={(e) => {
                          e.preventDefault();
                          go('/services');
                        }}
                        className="text-sm font-semibold text-[#EFF1ED] hover:text-[#BCBD8B] transition-colors whitespace-nowrap"
                      >
                        All Lifting Services
                      </a>
                      <span className="text-[#717744]" aria-hidden="true">/</span>
                      <a
                        href="/crane-rental"
                        onClick={(e) => {
                          e.preventDefault();
                          go('/crane-rental');
                        }}
                        className="text-sm font-semibold text-[#EFF1ED] hover:text-[#BCBD8B] transition-colors whitespace-nowrap"
                      >
                        Crane Rental Solutions
                      </a>
                    </div>
                    <span className="text-xs font-mono text-[#BCBD8B]/70 tabular-nums">
                      08 Core Capabilities
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {SERVICES.map((service) => (
                      <a
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          go(`/services/${service.slug}`);
                        }}
                        className="group flex items-baseline gap-3 py-2 px-2.5 -mx-2.5 hover:bg-[#717744]/15 transition-colors"
                      >
                        <span className="text-xs font-mono text-[#BCBD8B] tabular-nums shrink-0">
                          {service.index}.
                        </span>
                        <span className="text-sm text-[#EFF1ED]/90 group-hover:text-[#EFF1ED] transition-colors">
                          {service.pageTitle}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/equipment"
            onClick={(e) => {
              e.preventDefault();
              go('/equipment');
            }}
            className={`py-2 border-b border-transparent hover:border-[#BCBD8B] hover:text-[#EFF1ED] transition-colors whitespace-nowrap shrink-0 ${
              currentPath === '/equipment' ? 'text-[#BCBD8B] border-[#BCBD8B]' : ''
            }`}
          >
            Equipment
          </a>

          <a
            href="/industries"
            onClick={(e) => {
              e.preventDefault();
              go('/industries');
            }}
            className={`py-2 border-b border-transparent hover:border-[#BCBD8B] hover:text-[#EFF1ED] transition-colors whitespace-nowrap shrink-0 ${
              currentPath === '/industries' ? 'text-[#BCBD8B] border-[#BCBD8B]' : ''
            }`}
          >
            Industries
          </a>

          <a
            href="/projects"
            onClick={(e) => {
              e.preventDefault();
              go('/projects');
            }}
            className={`py-2 border-b border-transparent hover:border-[#BCBD8B] hover:text-[#EFF1ED] transition-colors whitespace-nowrap shrink-0 ${
              currentPath.startsWith('/projects') ? 'text-[#BCBD8B] border-[#BCBD8B]' : ''
            }`}
          >
            Projects
          </a>

          {/* Company Dropdown Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('company')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'company' ? null : 'company')}
              aria-expanded={openMenu === 'company'}
              className={`inline-flex items-center gap-1.5 py-2 transition-colors whitespace-nowrap shrink-0 hover:text-[#EFF1ED] ${
                ['/about', '/safety', '/faqs', '/insights', '/contact'].some((p) =>
                  currentPath.startsWith(p)
                )
                  ? 'text-[#BCBD8B]'
                  : ''
              }`}
            >
              <span>Company</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'company' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openMenu === 'company' && (
              <div className="absolute right-0 top-full pt-2 w-64">
                <div className="bg-[#021202] border border-[#BCBD8B]/20 shadow-2xl p-4 flex flex-col gap-1">
                  {[
                    { label: 'About Us', path: '/about' },
                    { label: 'Safety & Operations', path: '/safety' },
                    { label: 'FAQs', path: '/faqs' },
                    { label: 'Industry Insights', path: '/insights' },
                    { label: 'Contact Us', path: '/contact' },
                  ].map((item) => (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.path);
                      }}
                      className="px-3 py-2 text-sm text-[#EFF1ED]/85 hover:text-[#EFF1ED] hover:bg-[#717744]/15 transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/request-quote"
            onClick={(e) => {
              e.preventDefault();
              go('/request-quote');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#EFF1ED] bg-[#99120B] hover:bg-[#7f0e08] transition-colors whitespace-nowrap shrink-0"
          >
            Request a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#EFF1ED] border border-[#BCBD8B]/25 hover:border-[#BCBD8B] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#021202] border-t border-[#BCBD8B]/15 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-5 py-6 space-y-6">
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Services', path: '/services' },
                { label: 'Crane Rental', path: '/crane-rental' },
                { label: 'Equipment', path: '/equipment' },
                { label: 'Industries', path: '/industries' },
                { label: 'Projects', path: '/projects' },
                { label: 'Safety', path: '/safety' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Insights', path: '/insights' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.path);
                  }}
                  className={`px-3 py-2.5 text-sm font-medium border border-[#BCBD8B]/15 ${
                    currentPath === link.path
                      ? 'bg-[#717744]/25 text-[#EFF1ED]'
                      : 'text-[#EFF1ED]/85 hover:text-[#EFF1ED]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-4 border-t border-[#BCBD8B]/15">
              <p className="text-xs font-mono text-[#BCBD8B] mb-3">Individual Lifting Services</p>
              <div className="space-y-1.5">
                {SERVICES.map((service) => (
                  <a
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(`/services/${service.slug}`);
                    }}
                    className="flex items-baseline gap-2.5 py-1.5 text-sm text-[#EFF1ED]/80 hover:text-[#EFF1ED]"
                  >
                    <span className="text-xs font-mono text-[#717744] tabular-nums">
                      {service.index}.
                    </span>
                    <span>{service.pageTitle}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#BCBD8B]/15 flex flex-col gap-3">
              <a
                href="/request-quote"
                onClick={(e) => {
                  e.preventDefault();
                  go('/request-quote');
                }}
                className="w-full py-3.5 text-center text-sm font-semibold text-[#EFF1ED] bg-[#99120B] hover:bg-[#7f0e08] transition-colors"
              >
                Request a Project Quote
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full py-3 text-center text-sm font-medium text-[#BCBD8B] border border-[#717744] hover:text-[#EFF1ED] transition-colors inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Dispatch: {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/**
 * Compact floating project enquiry control visible on desktop/tablet when off the quote page.
 * Kept hidden on tiny mobile screens to honor the 15% mobile sticky surface budget.
 */
export function FloatingEnquiryButton({
  currentPath,
  onNavigate,
}: NavProps) {
  if (currentPath === '/request-quote') return null;

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center">
      <a
        href="/request-quote"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/request-quote');
        }}
        className="group inline-flex items-center gap-3 px-5 py-3 bg-[#99120B] text-[#EFF1ED] shadow-xl hover:bg-[#7f0e08] transition-colors border border-[#EFF1ED]/15"
      >
        <span className="text-sm font-semibold whitespace-nowrap">Project Enquiry</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </div>
  );
}

/**
 * SECTION 13 – PREMIUM FOOTER (#021202 & #717744)
 */
export function SiteFooter({ onNavigate }: { onNavigate: (path: string) => void }) {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#021202] text-[#EFF1ED] border-t border-[#717744]/35">
      {/* Top Enquiry Band */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-12 lg:py-16 border-b border-[#717744]/25">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#BCBD8B] mb-3">
              Project Coordination &amp; Dispatch
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#EFF1ED]">
              Planning a construction hoist, machinery transfer, or infrastructure lift?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="/request-quote"
              onClick={(e) => go(e, '/request-quote')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#99120B] text-[#EFF1ED] text-sm font-semibold hover:bg-[#7f0e08] transition-colors whitespace-nowrap"
            >
              <span>Request a Project Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#717744] text-[#EFF1ED] text-sm font-medium hover:bg-[#717744]/20 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#BCBD8B]" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Directory Columns */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Introduction & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <a
                href="/"
                onClick={(e) => go(e, '/')}
                className="font-display text-2xl font-bold tracking-tight text-[#EFF1ED]"
              >
                {COMPANY_INFO.name}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-[#EFF1ED]/70 max-w-sm">
                {COMPANY_INFO.description}
              </p>
            </div>

            <div className="space-y-3 pt-2 text-sm text-[#EFF1ED]/80">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-start gap-3 hover:text-[#BCBD8B] transition-colors"
              >
                <Phone className="w-4 h-4 mt-0.5 text-[#717744] shrink-0" />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-3 hover:text-[#BCBD8B] transition-colors"
              >
                <Mail className="w-4 h-4 mt-0.5 text-[#717744] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <div className="flex items-start gap-3 text-[#EFF1ED]/70">
                <MapPin className="w-4 h-4 mt-0.5 text-[#717744] shrink-0" />
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-5 text-xs font-mono text-[#BCBD8B]/80">
              <a
                href="/contact"
                onClick={(e) => go(e, '/contact')}
                className="hover:text-[#EFF1ED] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/projects"
                onClick={(e) => go(e, '/projects')}
                className="hover:text-[#EFF1ED] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/insights"
                onClick={(e) => go(e, '/insights')}
                className="hover:text-[#EFF1ED] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono text-[#BCBD8B] mb-5">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#EFF1ED]/75">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Our Services', path: '/services' },
                { label: 'Crane Rental Solutions', path: '/crane-rental' },
                { label: 'Equipment & Capabilities', path: '/equipment' },
                { label: 'Project Portfolio', path: '/projects' },
                { label: 'Safety & Practices', path: '/safety' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'Industry Insights', path: '/insights' },
                { label: 'Contact Us', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => go(e, item.path)}
                    className="hover:text-[#EFF1ED] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Crane Rental Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono text-[#BCBD8B] mb-5">Crane Rental Services</h3>
            <ul className="space-y-2.5 text-sm text-[#EFF1ED]/75">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`/services/${service.slug}`}
                    onClick={(e) => go(e, `/services/${service.slug}`)}
                    className="hover:text-[#EFF1ED] transition-colors"
                  >
                    {service.pageTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-mono text-[#BCBD8B] mb-5">Industries We Serve</h3>
            <ul className="space-y-2.5 text-sm text-[#EFF1ED]/75">
              {INDUSTRIES.map((industry) => (
                <li key={industry.id}>
                  <a
                    href="/industries"
                    onClick={(e) => go(e, '/industries')}
                    className="hover:text-[#EFF1ED] transition-colors"
                  >
                    {industry.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#717744]/25">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFF1ED]/60">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              onClick={(e) => go(e, '/privacy')}
              className="hover:text-[#EFF1ED] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => go(e, '/terms')}
              className="hover:text-[#EFF1ED] transition-colors"
            >
              Terms and Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
