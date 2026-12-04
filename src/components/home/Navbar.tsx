'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import SignInModal from '@/components/auth/SignInModal';
import { isAuthenticated, getUser, logout } from '@/lib/auth';
import { TechnicalFrameButton } from '@/components/ui/TechnicalFrameButton';
import AccountMenu from '@/components/home/AccountMenu';
import glass from '@/components/home/AccountMenu.module.css';
import { ALL_LOCALES, LOCALE_LABELS, localeHref } from '@/lib/localeAlternates';
import {
  PRODUCT_CATEGORIES,
  NAVBAR_OVERVIEW_SUITES,
  NAVBAR_STANDALONE_PRODUCTS,
} from '@/lib/product-catalog';

/* ─── Arrow Icon ─── */
function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 7v10H7" />
      <path d="M7 7l10 10" />
    </svg>
  );
}

/**
 * `inPlace` skips the post-mount portal. The portal moves the server-rendered
 * nav into <body>, which unmounts and remounts the whole bar ~1.5s after load
 * (a visible flash). Pages whose nav already sits in a top stacking context,
 * like the home page, can keep it where it was rendered.
 */
export default function Navbar({ inPlace = false }: { inPlace?: boolean } = {}) {
  const pathname = usePathname();
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const [isMobileCompanyOpen, setIsMobileCompanyOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isMobileProductOpen, setIsMobileProductOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [accountType, setAccountType] = useState('free');
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Fixed nav needs to escape whatever stacking context the host page wraps
  // it in — several pages nest it inside a `relative z-10` hero wrapper that
  // sits before an equally-`z-10` sibling further down the page, which wins
  // paint order by DOM position and buries the nav under later sections once
  // scrolled past the hero. Portaling to <body> after mount sidesteps that
  // entirely; the pre-mount render (SSR + first paint) stays in place so the
  // logo still lands in the initial HTML for LCP.
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const check = () => {
      const a = isAuthenticated();
      setAuthed(a);
      if (a) {
        const u = getUser();
        setUserName(u?.email?.split('@')[0] || u?.email || '');
        setUserEmail(u?.email || '');
        setAccountType(u?.account_type || 'free');
      } else {
        setUserName('');
        setUserEmail('');
        setAccountType('free');
      }
    };
    check();
    window.addEventListener('authManager:login', check);
    window.addEventListener('authManager:logout', check);
    return () => {
      window.removeEventListener('authManager:login', check);
      window.removeEventListener('authManager:logout', check);
    };
  }, []);

  // Navigate only — auth cookies are written exclusively at login time
  // (setAuthCookies in lib/auth.ts). Re-stamping them here from localStorage
  // resurrected stale tokens as domain-wide duplicates and poisoned the
  // dashboards' sessions; if the cookie is missing/expired the dashboard
  // redirects to login, which is the correct behavior.
  const handleDashboard = (target: 'user' | 'admin' = 'user') => {
    if (!authed) { setIsSignInModalOpen(true); return; }
    const dashUrl = target === 'admin'
      ? (process.env.NEXT_PUBLIC_ADMIN_DASHBOARD_URL || '/admin')
      : (process.env.NEXT_PUBLIC_DASHBOARD_URL || '/dashboard');
    window.location.href = dashUrl;
  };

  const lightFromTop =
    pathname === '/ai-workflow-automation' || pathname.startsWith('/templates/');

  // The home hero is a light card whose top strip is the nav's own ground —
  // the nav sits *inside* that strip rather than as a bar floating above it.
  // So at rest on `/` the bar drops its dark wash, aligns its content to the
  // card's 1200px column, and switches to black type. Scrolling past the hero
  // hands it back to the standard dark treatment, which is what keeps the
  // links readable over the dark sections below.
  // Ignyte-style bar: logo left, plain sentence-case links centred, outlined
  // "Sign in" + solid "Dashboard" on the right. Light pages (home, templates)
  // get dark type and, once scrolled, a frosted white bar; dark pages keep
  // white type over a dark wash.
  const lightPage = pathname === '/' || pathname === '/enterprise' || pathname === '/pricing' || lightFromTop;
  const onCard = lightPage; // dark type (kept for the mobile hamburger below)
  const ink = lightPage ? 'text-[#0f1f26]' : 'text-white';
  const navLinkClass = `${ink} px-2.5 py-2 text-[14px] font-normal no-underline opacity-90 hover:opacity-100 transition-opacity duration-200`;
  const outlineBtn = `${lightPage ? 'border-[#0f1f26] text-[#0f1f26] hover:bg-[#0f1f26]/[0.06]' : 'border-white/80 text-white hover:bg-white/10'} inline-flex items-center h-9 rounded-full border px-[18px] text-[14px] font-medium transition-colors duration-200 cursor-pointer bg-transparent`;
  const manrope = { fontFamily: "var(--font-manrope), 'Manrope', sans-serif" };

  const NAV_LINKS = [
    { href: '/product', label: 'Product' },
    { href: '/enterprise', label: 'Enterprise' },
    { href: '/company', label: 'Company' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/blog', label: 'Blog' },
    { href: '/careers', label: 'Careers' },
  ];

  const nav = (
    <nav className="fixed top-0 inset-x-0 z-[1000]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-20 transition-[background-color,backdrop-filter] duration-300 ease-out ${
          !isScrolled && !lightFromTop
            ? 'bg-transparent'
            : lightPage
              ? 'bg-white/80 backdrop-blur-md'
              : 'bg-[rgba(5,5,5,0.78)] backdrop-blur-sm'
        }`}
      />
      <div
        className="relative z-10 h-20 w-full flex justify-between items-center"
        style={{ padding: '0 clamp(1rem, 4.4vw, 4rem)' }}
      >
        {/* Left: Aivory logo */}
        <Link href="/" className="flex items-center shrink-0">
          {/* Measured as the page's LCP element, so it keeps explicit priority.
              Black on the plain light hero and on the frosted bar. */}
          <img
            src="/aivory-wordmark.svg"
            alt="Aivory Logo"
            width={205}
            height={30}
            fetchPriority="high"
            decoding="sync"
            className={`h-[20px] w-auto object-contain transition-[filter] duration-300 ${lightPage && (isScrolled || pathname === '/' || pathname === '/enterprise' || pathname === '/pricing') ? 'brightness-0' : ''}`}
          />
        </Link>

        {/* Centre: links */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-1 px-6" style={manrope}>
          {NAV_LINKS.map((l) =>
            l.href === '/product' ? (
              <div
                key={l.href}
                className="relative"
                onMouseEnter={() => setIsProductOpen(true)}
                onMouseLeave={() => setIsProductOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setIsProductOpen(false);
                }}
              >
                <div className="inline-flex items-center">
                  <Link
                    href="/product"
                    onClick={() => setIsProductOpen(false)}
                    className={navLinkClass}
                  >
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Product menu"
                    aria-expanded={isProductOpen}
                    onClick={() => setIsProductOpen((v) => !v)}
                    className={`${ink} -ml-1.5 inline-flex items-center justify-center p-1 opacity-75 hover:opacity-100 transition-opacity bg-transparent border-none cursor-pointer`}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      className={`h-3 w-3 transition-transform duration-200 ${isProductOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                {isProductOpen && (
                  <div className="absolute left-0 top-full z-50 pt-2.5 -translate-x-16">
                    <div
                      className={`w-[860px] max-w-[90vw] rounded-[24px] p-5 ${
                        lightPage ? 'text-[#0f1f26]' : 'text-white'
                      }`}
                      style={
                        lightPage
                          ? {
                              background:
                                'linear-gradient(135deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.45) 45%), rgba(255, 255, 255, 0.72)',
                              WebkitBackdropFilter: 'blur(28px) saturate(190%)',
                              backdropFilter: 'blur(28px) saturate(190%)',
                              boxShadow:
                                'inset 0 1px 0.5px rgba(255, 255, 255, 0.95), 0 0 0 1px rgba(15, 31, 38, 0.08), 0 28px 56px -20px rgba(15, 31, 38, 0.28)',
                            }
                          : {
                              background:
                                'linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0) 45%), rgba(11, 20, 26, 0.82)',
                              WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                              backdropFilter: 'blur(28px) saturate(180%)',
                              boxShadow:
                                'inset 0 1px 0.5px rgba(255, 255, 255, 0.28), inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 28px 56px -20px rgba(0, 0, 0, 0.65)',
                            }
                      }
                    >
                      <div className="grid grid-cols-12 gap-6">
                        {/* Left Overview Column */}
                        <div
                          className={`col-span-4 flex flex-col justify-between pr-5 border-r ${
                            lightPage ? 'border-black/10' : 'border-white/10'
                          }`}
                        >
                          <div>
                            <p className="text-[11px] font-medium uppercase tracking-[0.14em] opacity-50 mb-2.5 px-2">
                              Overview
                            </p>
                            <div className="flex flex-col gap-0.5">
                              {NAVBAR_OVERVIEW_SUITES.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setIsProductOpen(false)}
                                  className={`rounded-[10px] px-2.5 py-1.5 text-[13.5px] font-medium no-underline transition-colors ${
                                    lightPage ? 'hover:bg-black/[0.06]' : 'hover:bg-white/10'
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>

                            <div
                              className={`my-3 border-t ${
                                lightPage ? 'border-black/10' : 'border-white/10'
                              }`}
                            />

                            <div className="flex flex-col gap-0.5">
                              {NAVBAR_STANDALONE_PRODUCTS.map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => setIsProductOpen(false)}
                                  className={`rounded-[10px] px-2.5 py-1.5 text-[13px] no-underline transition-colors opacity-85 hover:opacity-100 ${
                                    lightPage ? 'hover:bg-black/[0.06]' : 'hover:bg-white/10'
                                  }`}
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </div>
                          </div>

                          {/* Featured Promo Card */}
                          <Link
                            href="/product/workspace"
                            onClick={() => setIsProductOpen(false)}
                            className={`mt-4 flex items-start gap-3 rounded-[14px] p-2.5 no-underline transition-colors ${
                              lightPage
                                ? 'bg-black/[0.04] hover:bg-black/[0.08]'
                                : 'bg-white/[0.06] hover:bg-white/[0.12]'
                            }`}
                          >
                            <img
                              src="/landing/cervo-icon.svg"
                              alt=""
                              width={28}
                              height={28}
                              className="h-7 w-7 shrink-0 rounded-lg object-contain mt-0.5"
                            />
                            <div className="min-w-0">
                              <div className="text-[12.5px] font-medium leading-snug">
                                Aivory Workspace
                              </div>
                              <div className="text-[11.5px] opacity-65 leading-snug mt-0.5">
                                People &amp; AI agents in one thread.
                              </div>
                            </div>
                          </Link>
                        </div>

                        {/* Right Categorized Grid */}
                        <div className="col-span-8 grid grid-cols-2 gap-x-6 gap-y-5 content-start py-1">
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <div key={cat.id}>
                              <Link
                                href={cat.href}
                                onClick={() => setIsProductOpen(false)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] opacity-55 hover:opacity-100 no-underline mb-2 transition-opacity"
                              >
                                <span>{cat.title}</span>
                                <span aria-hidden="true">→</span>
                              </Link>
                              <ul className="flex flex-col gap-1 list-none m-0 p-0">
                                {cat.items.map((sub) => (
                                  <li key={sub.href}>
                                    <Link
                                      href={sub.href}
                                      onClick={() => setIsProductOpen(false)}
                                      className={`block rounded-[8px] px-2 py-1 -mx-2 text-[13px] no-underline transition-colors ${
                                        lightPage
                                          ? 'text-[#0f1f26]/85 hover:text-[#0f1f26] hover:bg-black/[0.05]'
                                          : 'text-white/80 hover:text-white hover:bg-white/10'
                                      }`}
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : l.href === '/company' ? (
              <div
                key={l.href}
                className="relative"
                onMouseEnter={() => setIsCompanyOpen(true)}
                onMouseLeave={() => setIsCompanyOpen(false)}
              >
                <div className="inline-flex items-center">
                  <Link href="/company" className={navLinkClass}>
                    {l.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Company languages"
                    aria-expanded={isCompanyOpen}
                    onClick={() => setIsCompanyOpen((v) => !v)}
                    className={`${ink} -ml-1.5 inline-flex items-center justify-center p-1 opacity-75 hover:opacity-100 transition-opacity bg-transparent border-none cursor-pointer`}
                  >
                    <svg
                      viewBox="0 0 12 12"
                      className={`h-3 w-3 transition-transform duration-200 ${isCompanyOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                {isCompanyOpen && (
                  <div
                    className="absolute left-1/2 top-full z-50 pt-2.5 -translate-x-1/2"
                  >
                    <div
                      className={`w-[252px] rounded-[20px] p-1.5 ${
                        lightPage ? 'text-[#0f1f26]' : 'text-white'
                      }`}
                      style={
                        lightPage
                          ? {
                              background:
                                'linear-gradient(135deg, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0) 42%), linear-gradient(315deg, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0) 38%), rgba(255, 255, 255, 0.42)',
                              WebkitBackdropFilter: 'blur(26px) saturate(190%)',
                              backdropFilter: 'blur(26px) saturate(190%)',
                              boxShadow:
                                'inset 0 1px 0.5px rgba(255, 255, 255, 0.95), inset 0 -1px 1px rgba(255, 255, 255, 0.4), inset 1px 0 1px rgba(255, 255, 255, 0.35), inset -1px 0 1px rgba(255, 255, 255, 0.35), 0 0 0 1px rgba(15, 31, 38, 0.07), 0 24px 48px -20px rgba(15, 31, 38, 0.32), 0 8px 16px -10px rgba(15, 31, 38, 0.18)',
                            }
                          : {
                              background:
                                'linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0) 45%), rgba(11, 20, 26, 0.58)',
                              WebkitBackdropFilter: 'blur(26px) saturate(180%)',
                              backdropFilter: 'blur(26px) saturate(180%)',
                              boxShadow:
                                'inset 0 1px 0.5px rgba(255, 255, 255, 0.28), inset 0 0 0 1px rgba(255, 255, 255, 0.12), 0 24px 48px -20px rgba(0, 0, 0, 0.55)',
                            }
                      }
                    >
                      {ALL_LOCALES.map((loc) => (
                        <Link
                          key={loc}
                          href={localeHref(loc, 'company')}
                          onClick={() => setIsCompanyOpen(false)}
                          className={`flex items-center justify-between gap-4 whitespace-nowrap rounded-[12px] px-3 py-1.5 text-[13px] no-underline transition-colors ${
                            lightPage ? 'hover:bg-black/[0.06]' : 'hover:bg-white/10'
                          }`}
                        >
                          <span>{LOCALE_LABELS[loc]}</span>
                          <span className="text-[11px] uppercase opacity-55">{loc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={l.href} href={l.href} className={navLinkClass}>
                {l.label}
              </Link>
            ),
          )}
        </div>

        {/* Right: sign in / out, dashboard (language toggle hidden until ID copy ships) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0" style={manrope}>
          {!authed && (
            <button onClick={() => setIsSignInModalOpen(true)} className={outlineBtn}>
              Sign in
            </button>
          )}
          <button onClick={() => handleDashboard('user')} className={lightPage ? glass.glassBtn : `${glass.glassBtn} ${glass.dark}`} style={manrope}>
            Dashboard
          </button>
          {/* Signed in: who you are, Admin and Sign out live in the avatar menu. */}
          {authed && (
            <AccountMenu
              email={userEmail}
              isAdmin={accountType === 'superadmin' || accountType === 'admin'}
              light={lightPage}
              onDashboard={handleDashboard}
              onSignOut={() => logout()}
            />
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden flex flex-col items-center justify-center w-10 h-10 bg-transparent border-none cursor-pointer gap-[5px]"
          aria-label="Open menu"
        >
          <span className={`block w-5 h-[1px] ${onCard ? 'bg-black' : 'bg-white'}`} />
          <span className={`block w-5 h-[1px] ${onCard ? 'bg-black' : 'bg-white'}`} />
        </button>
      </div>

      {/* Mobile Fullscreen Overlay Menu */}
      <div
        className={`fixed inset-0 z-[9999] bg-background flex flex-col transition-all duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top bar: Logo + Close */}
        <div className="h-16 flex justify-between items-center px-4">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
            <img
              src="/aivory-wordmark.svg"
              alt="Aivory Logo"
              width={205}
              height={30}
              className="h-[18px] w-auto object-contain"
            />
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center justify-center w-10 h-10 bg-transparent border-none cursor-pointer text-white"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col justify-center px-8 gap-6 overflow-y-auto py-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Link
                href="/product"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors"
                style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
              >
                Product
              </Link>
              <button
                type="button"
                aria-label="Toggle Product categories"
                aria-expanded={isMobileProductOpen}
                onClick={() => setIsMobileProductOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 bg-transparent cursor-pointer"
              >
                <svg
                  viewBox="0 0 12 12"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${isMobileProductOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            {isMobileProductOpen && (
              <div className="grid grid-cols-1 gap-y-2.5 pl-3 pt-1 border-l border-white/15">
                <Link
                  href="/product"
                  onClick={() => {
                    setIsMobileProductOpen(false);
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-sm text-white/80 no-underline hover:text-white transition-colors"
                  style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
                >
                  All Products Overview
                </Link>
                {PRODUCT_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    onClick={() => {
                      setIsMobileProductOpen(false);
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-sm text-white/75 no-underline hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
                  >
                    {cat.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/enterprise"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors"
            style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
          >
            Enterprise
          </Link>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Link
                href="/company"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors"
                style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
              >
                Company
              </Link>
              <button
                type="button"
                aria-label="Toggle Company languages"
                aria-expanded={isMobileCompanyOpen}
                onClick={() => setIsMobileCompanyOpen((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 bg-transparent cursor-pointer"
              >
                <svg
                  viewBox="0 0 12 12"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${isMobileCompanyOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            {isMobileCompanyOpen && (
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pl-2 pt-1">
                {ALL_LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={localeHref(loc, 'company')}
                    onClick={() => {
                      setIsMobileCompanyOpen(false);
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-sm text-white/75 no-underline hover:text-white transition-colors"
                    style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link
            href="/pricing"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors"
            style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
          >
            Pricing
          </Link>
          <Link
            href="/blog"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors"
            style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
          >
            Blog
          </Link>
          <Link
            href="/careers"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors"
            style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
          >
            Careers
          </Link>
          {authed ? (
            <button
              onClick={() => { setIsMobileMenuOpen(false); logout(); }}
              className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors bg-transparent border-none cursor-pointer text-left"
              style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsSignInModalOpen(true); }}
              className="text-white text-3xl font-light tracking-tight no-underline hover:text-white/70 transition-colors bg-transparent border-none cursor-pointer text-left"
              style={{ fontFamily: "var(--font-manrope), 'Manrope', sans-serif" }}
            >
              Sign In
            </button>
          )}
          <TechnicalFrameButton
            onClick={() => { setIsMobileMenuOpen(false); handleDashboard('user'); }}
            size="compact"
          >
            Dashboard
          </TechnicalFrameButton>
          {authed && (accountType === 'superadmin' || accountType === 'admin') && (
            <TechnicalFrameButton
              onClick={() => { setIsMobileMenuOpen(false); handleDashboard('admin'); }}
              size="compact"
            >
              Admin
            </TechnicalFrameButton>
          )}
        </div>
      </div>

      {/* Sign In Modal */}
      <SignInModal
        isOpen={isSignInModalOpen}
        onClose={() => setIsSignInModalOpen(false)}
      />
    </nav>
  );

  return mounted && !inPlace ? createPortal(nav, document.body) : nav;
}
