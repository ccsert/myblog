import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, LATEST_CASE_STUDY } from '@/app/lib/content/case-studies';
import { SITE_CONFIG } from '@/app/lib/content/portfolio';
import styles from './page.module.css';

const pageTitle = `工程博客与完整案例｜${SITE_CONFIG.domain}`;
const pageDescription =
  '最近发布的工程博客与完整项目案例：围绕 Arka、DocBabel、OpenCode Gitea Review 与 omz-pm，记录问题边界、架构取舍、演进思考与可复现验证。';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/blog' },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: '/blog',
    siteName: SITE_CONFIG.domain,
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
  },
};

export default function BlogIndexPage() {
  const featured = LATEST_CASE_STUDY;
  const archivePosts = CASE_STUDIES.slice(1);

  return (
    <main className={styles.page} data-case-study="">
      <div className={styles.shell}>
        <header className={styles.header}>
          <div className={styles.topBar}>
            <Link href="/" className={styles.backLink}>
              <span aria-hidden="true">←</span>
              <span>返回首页</span>
            </Link>
            <div className={styles.quickLinks}>
              <Link href="/#projects" className={styles.quickLink}>
                ~/projects
              </Link>
              <Link href="/archive" className={styles.quickLinkAccent}>
                个人实验场 →
              </Link>
            </div>
          </div>

          <p className={styles.eyebrow}>{'// ENGINEERING BLOG · 完整案例'}</p>
          <h1 className={styles.title}>最近发布的工程博客</h1>
          <p className={styles.lede}>
            每一篇博客都对应一个真实在运行的开源作品，统一按「问题 → 架构全景 → 约束 → 关键决策 → 演进思考 → 验证与边界」整理，
            记录做工具过程中真正影响取舍的工程细节。
          </p>
        </header>

        <section className={styles.featuredSection} aria-labelledby="latest-blog-heading">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>LATEST RELEASE · 最新发布</span>
            <span className={styles.sectionCount}>{String(CASE_STUDIES.length).padStart(2, '0')} 篇完整案例</span>
          </div>

          <article className={styles.featuredCard}>
            <Link href={featured.href} className={styles.featuredCoverLink} aria-label={`阅读 ${featured.projectName} 完整案例`}>
              <div className={styles.featuredCoverFrame}>
                <Image
                  src={featured.cover.src}
                  alt={featured.cover.alt}
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 960px) 100vw, 560px"
                  className={styles.coverImage}
                />
              </div>
            </Link>

            <div className={styles.featuredBody}>
              <div className={styles.cardMetaRow}>
                <span className={styles.newBadge}>NEW · 最新更新</span>
                <time dateTime={featured.publishedAt}>{featured.publishedAt}</time>
                <span aria-hidden="true">·</span>
                <span>{featured.readingTime}</span>
              </div>

              <span className={styles.projectKicker}>{featured.projectName} · {featured.category}</span>
              <h2 id="latest-blog-heading" className={styles.featuredTitle}>
                <Link href={featured.href}>{featured.title}</Link>
              </h2>
              <p className={styles.featuredSummary}>{featured.summary}</p>

              <ul className={styles.tagList}>
                {featured.stackItems.slice(0, 5).map(tag => (
                  <li key={tag} className={styles.tag}>{tag}</li>
                ))}
              </ul>

              <div className={styles.cardActions}>
                <Link href={featured.href} className={styles.primaryCta}>
                  读完整案例
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <Link href={featured.playHref} className={styles.secondaryCta}>
                  实验场动手试
                </Link>
              </div>
            </div>
          </article>
        </section>

        <section className={styles.archiveSection} aria-labelledby="more-blogs-heading">
          <div className={styles.sectionHeader}>
            <h2 id="more-blogs-heading" className={styles.sectionLabel}>MORE CASE STUDIES · 更多完整案例</h2>
            <span className={styles.sectionCount}>按时间倒序</span>
          </div>

          <div className={styles.postGrid}>
            {archivePosts.map(post => (
              <article className={styles.postCard} key={post.slug}>
                <Link href={post.href} className={styles.postCoverLink} aria-label={`阅读 ${post.projectName} 完整案例`}>
                  <div className={styles.postCoverFrame}>
                    <Image
                      src={post.cover.src}
                      alt={post.cover.alt}
                      width={1600}
                      height={900}
                      sizes="(max-width: 960px) 100vw, 380px"
                      className={styles.coverImage}
                    />
                  </div>
                </Link>

                <div className={styles.postBody}>
                  <div className={styles.cardMetaRow}>
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <span className={styles.projectKicker}>{post.projectName} · {post.category}</span>
                  <h3 className={styles.postTitle}>
                    <Link href={post.href}>{post.title}</Link>
                  </h3>
                  <p className={styles.postSummary}>{post.summary}</p>

                  <ul className={styles.tagList}>
                    {post.stackItems.slice(0, 4).map(tag => (
                      <li key={tag} className={styles.tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className={styles.postFooter}>
                    <Link href={post.href} className={styles.inlineCta}>
                      读完整案例
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                    <Link href={post.playHref} className={styles.inlineGhost}>
                      试玩
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
