import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CaseStudyPost, getAdjacentCaseStudies } from '@/app/lib/content/case-studies';
import CaseStudyToc from './CaseStudyToc';
import styles from './CaseStudyView.module.css';

interface CaseStudyViewProps {
  study: CaseStudyPost;
}

export default function CaseStudyView({ study }: CaseStudyViewProps) {
  const tocItems = [
    { id: 'problem', label: '问题' },
    { id: 'architecture', label: '架构全景' },
    { id: 'constraints', label: '约束' },
    { id: 'decisions', label: '关键决策' },
    { id: 'reflections', label: study.reflections.tocLabel },
    { id: 'implementation', label: '实现要点' },
    { id: 'verification', label: '怎么验证' },
    { id: 'status', label: '现状与边界' },
    { id: 'links', label: '相关链接' },
  ] as const;

  const { previous, next } = getAdjacentCaseStudies(study.slug);
  const pageStyle = {
    '--project-color': study.accentColor,
    '--project-color-light': study.accentColorLight,
  } as CSSProperties;

  return (
    <article className={styles.page} data-case-study="" style={pageStyle}>
      <div className={styles.readingProgress} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.shell}>
          <div className={styles.heroTopBar}>
            <div className={styles.breadcrumbGroup}>
              <Link href="/blog" className={styles.backLink}>
                <span aria-hidden="true">←</span>
                <span>~/blog</span>
              </Link>
              <Link href="/#projects" className={styles.backLinkSecondary}>
                ~/projects
              </Link>
            </div>
            <div className={styles.heroQuickLinks}>
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.heroQuickLink}
              >
                GitHub ↗
              </a>
              {study.docsUrl ? (
                <a
                  href={study.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.heroQuickLink}
                >
                  在线文档 ↗
                </a>
              ) : null}
              <Link href={study.playHref} className={styles.heroQuickLinkAccent}>
                实验场试玩 →
              </Link>
            </div>
          </div>

          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{study.eyebrow}</p>
            <span className={styles.publishMeta}>
              <time dateTime={study.publishedAt}>{study.publishedAt}</time>
              <span aria-hidden="true">·</span>
              <span>{study.readingTime}</span>
              <span aria-hidden="true">·</span>
              <span>{study.category}</span>
            </span>
          </div>

          <h1 className={styles.title}>{study.title}</h1>
          <p className={styles.lede}>{study.lede}</p>

          <figure className={styles.cover}>
            <div className={styles.coverFrame}>
              <Image
                src={study.cover.src}
                alt={study.cover.alt}
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className={styles.coverImage}
              />
            </div>
            <figcaption className={styles.coverCaption}>
              <span>{study.cover.caption}</span>
            </figcaption>
          </figure>

          <dl className={styles.metaStrip}>
            {study.metaItems.map(item => (
              <div className={styles.metaItem} key={item.label}>
                <dt className={styles.metaLabel}>{item.label}</dt>
                <dd className={styles.metaValue}>{item.value}</dd>
              </div>
            ))}
          </dl>

          <ul className={styles.stackList}>
            {study.stackItems.map(item => (
              <li className={styles.stackTag} key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className={styles.shell}>
        <div className={styles.layout}>
          <div className={styles.content}>
            <section className={styles.section} id="problem">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>01</span>
                <h2 className={styles.sectionTitle}>问题</h2>
              </header>
              <div className={styles.prose} data-reveal>
                {study.problem.paragraphs.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className={styles.contrastGrid} data-reveal-group>
                {study.problem.contrasts.map(card => (
                  <div className={styles.contrastCard} data-kind={card.kind} key={card.kind}>
                    <span className={styles.contrastEyebrow}>{card.eyebrow}</span>
                    <h3 className={styles.contrastTitle}>{card.title}</h3>
                    <ul className={styles.contrastList}>
                      {card.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section} id="architecture">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>02</span>
                <h2 className={styles.sectionTitle}>架构全景</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>{study.architecture.intro}</p>
              </div>

              <div
                className={styles.diagramCard}
                data-reveal
                role="img"
                aria-label={study.architecture.ariaLabel}
              >
                <div className={styles.diagram}>
                  <div className={styles.diagramNode} data-kind={study.architecture.ingress.kind}>
                    <span className={styles.diagramKind}>{study.architecture.ingress.eyebrow}</span>
                    <strong className={styles.diagramName}>{study.architecture.ingress.name}</strong>
                    <ul className={styles.diagramPoints}>
                      {study.architecture.ingress.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.diagramConnector} aria-hidden="true">
                    <svg viewBox="0 0 36 16" fill="none" className={styles.connectorSvg}>
                      <line x1="0" y1="8" x2="29" y2="8" stroke="currentColor" strokeWidth="1.25" />
                      <path d="M25 3.5L32 8L25 12.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <div className={styles.diagramNode} data-kind={study.architecture.core.kind}>
                    <span className={styles.diagramKind}>{study.architecture.core.eyebrow}</span>
                    <strong className={styles.diagramName}>{study.architecture.core.name}</strong>
                    <ul className={styles.diagramPoints}>
                      {study.architecture.core.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.diagramConnector} aria-hidden="true">
                    <svg viewBox="0 0 36 16" fill="none" className={styles.connectorSvg}>
                      <line x1="0" y1="8" x2="29" y2="8" stroke="currentColor" strokeWidth="1.25" />
                      <path d="M25 3.5L32 8L25 12.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <div className={styles.diagramStack}>
                    {study.architecture.outputs.map(node => (
                      <div className={styles.diagramNode} data-kind={node.kind} key={node.name}>
                        <span className={styles.diagramKind}>{node.eyebrow}</span>
                        <strong className={styles.diagramName}>{node.name}</strong>
                        <ul className={styles.diagramPoints}>
                          {node.points.map(point => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <p className={styles.diagramNote}>{study.architecture.note}</p>
              </div>
            </section>

            <section className={styles.section} id="constraints">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>03</span>
                <h2 className={styles.sectionTitle}>约束</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>
                  {study.constraints.intro}
                  {study.constraints.sourceLink ? (
                    <>
                      {' '}详见{' '}
                      <a href={study.constraints.sourceLink.href} target="_blank" rel="noopener noreferrer">
                        {study.constraints.sourceLink.label}
                      </a>
                      。
                    </>
                  ) : null}
                </p>
              </div>
              <ol className={styles.constraintList} data-reveal-group>
                {study.constraints.items.map(item => (
                  <li className={styles.constraintItem} key={item.title}>
                    <span className={styles.constraintIndex}>{item.index}</span>
                    <div className={styles.constraintMain}>
                      <h3 className={styles.constraintTitle}>{item.title}</h3>
                      <p className={styles.constraintBody}>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.section} id="decisions">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>04</span>
                <h2 className={styles.sectionTitle}>关键决策</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>{study.decisions.intro}</p>
              </div>
              <div className={styles.decisionGrid} data-reveal-group>
                {study.decisions.items.map(decision => (
                  <article className={styles.decisionCard} key={decision.index}>
                    <header className={styles.decisionHead}>
                      <span className={styles.decisionIndex}>{decision.index}</span>
                      <h3 className={styles.decisionTitle}>{decision.title}</h3>
                    </header>
                    <dl className={styles.decisionRows}>
                      <div className={styles.decisionRow}>
                        <dt className={styles.decisionLabel} data-tone="choice">选择</dt>
                        <dd className={styles.decisionValue}>{decision.choice}</dd>
                      </div>
                      <div className={styles.decisionRow}>
                        <dt className={styles.decisionLabel} data-tone="gaveup">放弃了</dt>
                        <dd className={styles.decisionValue}>{decision.gaveUp}</dd>
                      </div>
                      <div className={styles.decisionRow}>
                        <dt className={styles.decisionLabel} data-tone="why">为什么</dt>
                        <dd className={styles.decisionValue}>{decision.why}</dd>
                      </div>
                    </dl>
                    <p className={styles.decisionSource}>
                      {decision.sources.map((source, index) => (
                        <span key={source.href}>
                          {index > 0 ? ' · ' : ''}
                          <a href={source.href} target="_blank" rel="noopener noreferrer">
                            {source.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section className={styles.section} id="reflections">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>05</span>
                <h2 className={styles.sectionTitle}>{study.reflections.sectionTitle}</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>{study.reflections.intro}</p>
              </div>

              <div className={styles.reflectionList} data-reveal-group>
                {study.reflections.items.map(item => (
                  <article className={styles.reflectionCard} key={item.index}>
                    <header className={styles.reflectionHead}>
                      <div className={styles.reflectionMeta}>
                        <span className={styles.reflectionIndex}>{item.index}</span>
                        <span className={styles.reflectionDomain}>{item.domain}</span>
                      </div>
                      <h3 className={styles.reflectionTitle}>{item.title}</h3>
                    </header>

                    <div className={styles.reflectionBody}>
                      <div className={styles.reflectionBlock}>
                        <span className={styles.reflectionLabel}>为什么现在做</span>
                        <p>{item.whyNow}</p>
                      </div>
                      <div className={styles.reflectionBlock}>
                        <span className={styles.reflectionLabel}>真正棘手的边界</span>
                        <p>{item.hardEdge}</p>
                      </div>
                    </div>

                    <div className={styles.reflectionPrinciple}>
                      <span className={styles.reflectionPrincipleTag}>留下的原则</span>
                      <p>{item.principle}</p>
                    </div>

                    <footer className={styles.reflectionSources}>
                      {item.sources.map(source => (
                        <a key={source.label} href={source.href} target="_blank" rel="noopener noreferrer">
                          {source.label} ↗
                        </a>
                      ))}
                    </footer>
                  </article>
                ))}
              </div>
            </section>

            <section className={styles.section} id="implementation">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>06</span>
                <h2 className={styles.sectionTitle}>实现要点</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>{study.implementations.intro}</p>
              </div>
              <ol className={styles.implList} data-reveal-group>
                {study.implementations.items.map(item => (
                  <li className={styles.implItem} key={item.index}>
                    <div className={styles.implHead}>
                      <span className={styles.implIndex}>{item.index}</span>
                      <h3 className={styles.implTitle}>{item.title}</h3>
                    </div>
                    <p className={styles.implRow}>
                      <span className={styles.implLabel}>问题</span>
                      <span className={styles.implValue}>{item.problem}</span>
                    </p>
                    <p className={styles.implRow}>
                      <span className={styles.implLabel}>做法</span>
                      <span className={styles.implValue}>{item.approach}</span>
                    </p>
                    <p className={styles.implRow}>
                      <span className={styles.implLabel}>代价</span>
                      <span className={styles.implValue}>{item.cost}</span>
                    </p>
                    <p className={styles.implSources}>
                      {item.sources.map(source => (
                        <a key={source.label} href={source.href} target="_blank" rel="noopener noreferrer">
                          {source.label} ↗
                        </a>
                      ))}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section className={styles.section} id="verification">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>07</span>
                <h2 className={styles.sectionTitle}>怎么验证</h2>
              </header>
              <div className={styles.prose} data-reveal>
                <p>{study.verification.intro}</p>
              </div>
              <div className={styles.metricGrid} data-reveal-group>
                {study.verification.metrics.map(metric => (
                  <div className={styles.metric} key={metric.label}>
                    <span className={styles.metricLabel}>{metric.label}</span>
                    <strong className={styles.metricValue}>{metric.value}</strong>
                    <span className={styles.metricNote}>{metric.note}</span>
                  </div>
                ))}
              </div>
              <div className={styles.prose} data-reveal>
                {study.verification.highlights.map(text => (
                  <p key={text}>{text}</p>
                ))}
                <p>{study.verification.gatesIntro}</p>
              </div>
              <ul className={styles.gateList} data-reveal-group>
                {study.verification.gates.map(gate => (
                  <li className={styles.gateItem} key={gate.label}>
                    <code className={styles.gateCommand}>{gate.label}</code>
                    <span className={styles.gateBody}>{gate.body}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.prose} data-reveal>
                <p>{study.verification.closingNote}</p>
              </div>
            </section>

            <section className={styles.section} id="status">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>08</span>
                <h2 className={styles.sectionTitle}>现在的状态与边界</h2>
              </header>
              <ul className={styles.boundaryList} data-reveal-group>
                {study.status.boundaries.map(item => (
                  <li className={styles.boundaryItem} key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.prose} data-reveal>
                <p>
                  {study.status.closingNote}
                  {study.status.closingLink ? (
                    <>
                      {' '}
                      <a href={study.status.closingLink.href} target="_blank" rel="noopener noreferrer">
                        {study.status.closingLink.label} ↗
                      </a>
                    </>
                  ) : null}
                </p>
              </div>
            </section>

            <section className={styles.section} id="links">
              <header className={styles.sectionHead} data-reveal>
                <span className={styles.sectionIndex}>09</span>
                <h2 className={styles.sectionTitle}>相关链接</h2>
              </header>
              <div className={styles.linkGrid} data-reveal-group>
                {study.linkGroups.map(group => (
                  <section className={styles.linkGroup} key={group.title}>
                    <h3 className={styles.linkGroupTitle}>{group.title}</h3>
                    <ul className={styles.linkList}>
                      {group.links.map(link => (
                        <li key={link.href}>
                          {link.external ? (
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                              {link.label} ↗
                            </a>
                          ) : (
                            <Link href={link.href}>{link.label}</Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>

              <nav className={styles.adjacentNav} aria-label="继续阅读其他案例博客">
                {previous ? (
                  <Link href={previous.href} className={styles.adjacentCard}>
                    <span className={styles.adjacentLabel}>← 较新的案例</span>
                    <strong className={styles.adjacentTitle}>{previous.projectName} · {previous.title}</strong>
                    <span className={styles.adjacentMeta}>{previous.publishedAt} · {previous.category}</span>
                  </Link>
                ) : (
                  <Link href="/blog" className={styles.adjacentCard}>
                    <span className={styles.adjacentLabel}>← 返回博客目录</span>
                    <strong className={styles.adjacentTitle}>浏览全部完整工程案例</strong>
                    <span className={styles.adjacentMeta}>按最近发布时间排列</span>
                  </Link>
                )}

                {next ? (
                  <Link href={next.href} className={styles.adjacentCard} data-align="right">
                    <span className={styles.adjacentLabel}>下一篇案例 →</span>
                    <strong className={styles.adjacentTitle}>{next.projectName} · {next.title}</strong>
                    <span className={styles.adjacentMeta}>{next.publishedAt} · {next.category}</span>
                  </Link>
                ) : (
                  <Link href="/archive" className={styles.adjacentCard} data-align="right">
                    <span className={styles.adjacentLabel}>动手体验 →</span>
                    <strong className={styles.adjacentTitle}>进入个人实验场直接试玩</strong>
                    <span className={styles.adjacentMeta}>四个开源作品的交互式演示</span>
                  </Link>
                )}
              </nav>
            </section>
          </div>

          <CaseStudyToc
            items={tocItems}
            note={study.tocNote}
            playHref={study.playHref}
            repoUrl={study.repoUrl}
            docsUrl={study.docsUrl}
          />
        </div>
      </div>
    </article>
  );
}
