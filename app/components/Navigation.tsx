'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, BookOpen, ChevronDown, Menu, X } from 'lucide-react';
import ThemeSignalFader from '@/app/components/theme/ThemeSignalFader';
import { CASE_STUDIES, LATEST_CASE_STUDY } from '@/app/lib/content/case-studies';
import { SITE_CONFIG } from '@/app/lib/content/portfolio';
import { ArchiveLink } from '@/app/components/ArchiveLink';
import { scrollToHomeSection } from '@/app/lib/home-navigation';
import HyperText from '@/app/components/ui/HyperText';
import navStyles from './Navigation.module.css';

const navItems = [
  { name: '个人实验场', href: '/archive', kind: 'archive' as const },
  { name: 'projects', href: '#projects', kind: 'section' as const },
  { name: 'blog', href: '/blog', kind: 'blog' as const },
  { name: 'about', href: '#about', kind: 'section' as const },
  { name: 'skills', href: '#skills', kind: 'section' as const },
  { name: 'contact', href: '#contact', kind: 'section' as const },
];

export default function Navigation() {
  const pathname = usePathname();
  // Chapter links only exist on the homepage; elsewhere they must navigate there.
  const isHome = pathname === '/';
  const isBlogRoute = pathname.startsWith('/blog') || pathname.startsWith('/work/');
  const [isOpen, setIsOpen] = useState(false);
  const [isRecentOpen, setIsRecentOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const navigation = useRef<HTMLElement>(null);
  const recentRef = useRef<HTMLDivElement>(null);
  const [brandPrefix, ...brandSuffix] = SITE_CONFIG.domain.split(/(?=\.)/);

  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, Math.min(window.scrollY, document.documentElement.scrollHeight - window.innerHeight));
      const delta = y - lastY;
      lastY = y;
      if (Math.abs(delta) >= .5) travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      const focused = navigation.current?.contains(document.activeElement) && document.activeElement?.matches(':focus-visible');
      const chapters = document.querySelector('[aria-label="首页章节"]');
      const compactReading = window.matchMedia('(max-width: 980px)').matches && chapters && chapters.getBoundingClientRect().top <= 74;
      if (y < 80 || isOpen || isRecentOpen || focused || compactReading || document.documentElement.dataset.homeInput === 'keyboard') setIsVisible(true);
      else if (travel > 56 && y > 160) setIsVisible(false);
      else if (travel < -24) setIsVisible(true);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); };
  }, [isOpen, isRecentOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setIsRecentOpen(false);
      }
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (recentRef.current && !recentRef.current.contains(event.target as Node)) {
        setIsRecentOpen(false);
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    document.addEventListener('mousedown', closeOnOutsideClick);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('mousedown', closeOnOutsideClick);
    };
  }, []);

  return (
    <nav
      ref={navigation}
      aria-label="主导航"
      onFocusCapture={() => setIsVisible(true)}
      onClick={event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const link = (event.target as Element).closest('a[href^="#"]');
        const hash = link?.getAttribute('href');
        if (!hash) return;
        // A missing target means the click belongs to another page.
        if (!document.getElementById(hash.slice(1))) return;
        event.preventDefault();
        setIsOpen(false);
        setIsRecentOpen(false);
        const keyboard = event.detail === 0;
        window.history.pushState(window.history.state, '', hash);
        requestAnimationFrame(() => scrollToHomeSection(hash.slice(1), keyboard));
      }}
      className={`
        home-navigation fixed top-0 left-0 right-0 z-50
        bg-bg/80 backdrop-blur-md border-b border-subtle
        transition-transform duration-200
        ${isVisible ? 'translate-y-0' : '-translate-y-full'}
      `}
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo + Recent Blog Signal */}
          <div className={navStyles.brandCluster}>
            <a href={isHome ? '#home' : '/'} aria-label="返回首页" className="font-mono text-lg font-bold text-text-primary hover:text-accent transition-colors shrink-0">
              {brandPrefix}<span className="text-accent">{brandSuffix.join('')}</span>
            </a>

            <div ref={recentRef} className={`${navStyles.recentWrap} hidden xl:block`}>
              <button
                type="button"
                className={navStyles.recentTrigger}
                aria-expanded={isRecentOpen}
                aria-controls="recent-blogs-popover"
                onClick={() => setIsRecentOpen(open => !open)}
              >
                <span className={navStyles.recentDot} aria-hidden="true" />
                <span className={navStyles.recentTag}>最新博客</span>
                <span className={navStyles.recentDivider} aria-hidden="true" />
                <span className={navStyles.recentTitle}>{LATEST_CASE_STUDY.shortTitle}</span>
                <ChevronDown size={13} className={navStyles.recentChevron} aria-hidden="true" />
              </button>

              {isRecentOpen && (
                <div id="recent-blogs-popover" className={navStyles.popover} role="region" aria-label="最近发布的博客">
                  <div className={navStyles.popoverHead}>
                    <span className={navStyles.popoverTitle}>
                      <BookOpen size={12} aria-hidden="true" />
                      最近发布的博客 · 完整案例
                    </span>
                    <Link
                      href="/blog"
                      className={navStyles.popoverAllLink}
                      onClick={() => setIsRecentOpen(false)}
                    >
                      查看全部 ({CASE_STUDIES.length})
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  </div>
                  <ul className={navStyles.popoverList}>
                    {CASE_STUDIES.map((post, index) => (
                      <li key={post.slug}>
                        <Link
                          href={post.href}
                          className={navStyles.popoverItemLink}
                          onClick={() => setIsRecentOpen(false)}
                        >
                          <div className={navStyles.popoverItemTop}>
                            <span className={navStyles.popoverItemMeta}>
                              {index === 0 ? <span className={navStyles.popoverBadge}>NEW</span> : null}
                              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                              <span>·</span>
                              <span>{post.category}</span>
                            </span>
                            <ArrowUpRight size={13} className="text-text-dim shrink-0" aria-hidden="true" />
                          </div>
                          <span className={navStyles.popoverItemTitle}>{post.shortTitle}</span>
                          <span className={navStyles.popoverItemDesc}>{post.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 shrink-0">
            {navItems.map((item) => {
              if (item.kind === 'archive') {
                return (
                  <ArchiveLink
                    key={item.name}
                    href={item.href}
                    className="font-mono text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    <span className="playground-colors" aria-hidden="true"><i /><i /><i /><i /></span>{item.name}
                  </ArchiveLink>
                );
              }
              if (item.kind === 'blog') {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={isBlogRoute ? 'page' : undefined}
                    className={`font-mono text-sm transition-colors ${isBlogRoute ? 'text-accent' : 'text-text-secondary hover:text-accent'}`}
                  >
                    <span className="text-accent">~/</span><HyperText text={item.name} />
                  </Link>
                );
              }
              return (
                <a
                  key={item.name}
                  href={isHome ? item.href : `/${item.href}`}
                  className="font-mono text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  <span className="text-accent">~/</span><HyperText text={item.name} />
                </a>
              );
            })}
            <ThemeSignalFader />
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeSignalFader compact />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-text-primary hover:text-accent transition-colors"
              aria-label={isOpen ? '关闭导航菜单' : '打开导航菜单'}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div id="mobile-navigation" className="lg:hidden mt-4 pb-4 space-y-2">
            {navItems.map((item) => {
              if (item.kind === 'archive') {
                return (
                  <ArchiveLink
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 font-mono text-sm text-text-secondary hover:text-accent hover:bg-surface rounded transition-colors"
                  >
                    <span className="text-accent">~/</span>{item.name}
                  </ArchiveLink>
                );
              }
              if (item.kind === 'blog') {
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 font-mono text-sm text-text-secondary hover:text-accent hover:bg-surface rounded transition-colors"
                  >
                    <span className="text-accent">~/</span>{item.name}
                  </Link>
                );
              }
              return (
                <a
                  key={item.name}
                  href={isHome ? item.href : `/${item.href}`}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2 font-mono text-sm text-text-secondary hover:text-accent hover:bg-surface rounded transition-colors"
                >
                  <span className="text-accent">~/</span>{item.name}
                </a>
              );
            })}

            <div className={navStyles.mobileRecentSection}>
              <div className={navStyles.mobileRecentLabel}>
                <span>最近发布的博客</span>
                <Link href="/blog" onClick={() => setIsOpen(false)} className="text-accent">
                  全部 →
                </Link>
              </div>
              {CASE_STUDIES.slice(0, 3).map(post => (
                <Link
                  key={post.slug}
                  href={post.href}
                  onClick={() => setIsOpen(false)}
                  className={navStyles.mobileRecentLink}
                >
                  <span className="truncate">{post.shortTitle}</span>
                  <span className={navStyles.mobileRecentDate}>{post.publishedAt}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
