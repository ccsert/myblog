'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './CaseStudyView.module.css';

export interface TocItem {
  id: string;
  label: string;
}

interface CaseStudyTocProps {
  items: readonly TocItem[];
  note: string;
  playHref: string;
  repoUrl: string;
  docsUrl?: string;
}

export default function CaseStudyToc({ items, note, playHref, repoUrl, docsUrl }: CaseStudyTocProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const ids = items.map(item => item.id);
    const elements = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    let frame = 0;

    const syncScroll = () => {
      frame = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setProgress(Math.round(ratio * 100));

      const threshold = 132;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= threshold) {
          current = el.id;
        } else {
          break;
        }
      }

      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        current = elements[elements.length - 1].id;
      }

      setActiveId(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);

  return (
    <aside className={styles.toc} aria-label="本文目录与快捷入口">
      <div className={styles.tocHeader}>
        <p className={styles.tocTitle}>目录</p>
        <span className={styles.tocProgressText} aria-live="off">
          {progress}%
        </span>
      </div>
      <div className={styles.tocTrack} aria-hidden="true">
        <span className={styles.tocTrackFill} style={{ width: `${progress}%` }} />
      </div>

      <nav aria-label="本文目录">
        <ol className={styles.tocList}>
          {items.map((item, index) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={isActive ? styles.tocLinkActive : styles.tocLink}
                  aria-current={isActive ? 'location' : undefined}
                >
                  <span className={styles.tocIndex}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.tocLabel}>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className={styles.tocActions}>
        <Link href={playHref} className={styles.tocActionPrimary}>
          实验场动手试
          <span aria-hidden="true">→</span>
        </Link>
        <div className={styles.tocActionRow}>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.tocActionGhost}
          >
            GitHub ↗
          </a>
          {docsUrl ? (
            <a
              href={docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.tocActionGhost}
            >
              中文文档 ↗
            </a>
          ) : (
            <Link href="/blog" className={styles.tocActionGhost}>
              全部博客
            </Link>
          )}
        </div>
      </div>

      <p className={styles.tocNote}>{note}</p>
    </aside>
  );
}
