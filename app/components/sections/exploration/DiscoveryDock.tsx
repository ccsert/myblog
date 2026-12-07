import Link from 'next/link';
import { ArchiveLink } from '@/app/components/ArchiveLink';
import { ArrowDownRight, ArrowUpRight, CornerDownRight } from 'lucide-react';
import { LATEST_CASE_STUDY } from '@/app/lib/content/case-studies';
import { PORTFOLIO_PROJECTS } from '@/app/lib/content/portfolio';
import styles from './DiscoveryDock.module.css';

const terminalProject = PORTFOLIO_PROJECTS.find(project => project.slug === 'omz-pm')!;
const EXPERIMENTS = [
  { slug: 'omz-pm', name: 'omz-pm', action: '换个终端主题' },
  { slug: 'DocBabel', name: 'DocBabel', action: '对照两种语言' },
  { slug: 'arka', name: 'Arka', action: '跟随一次请求' },
  { slug: 'opencode-review-gitea', name: 'Review', action: '试一次代码审查' },
] as const;

export default function DiscoveryDock({ onOpenDocument }: { onOpenDocument: (path: string) => void }) {
  return (
    <div className={styles.dock} data-reveal-group>
      <section className={styles.trails} aria-labelledby="curiosity-heading">
        <div className={styles.kicker}><CornerDownRight size={13} aria-hidden="true" /> FOLLOW A THREAD</div>
        <h2 id="curiosity-heading">好奇心，总有下一站<span>。</span></h2>
        <p className={styles.intro}>从一个工程问题开始，看看它最后长成了什么。</p>
        <div className={styles.trailList} data-reveal-group>
          <button
            type="button"
            className={styles.trail}
            onClick={() => onOpenDocument(`/home/visitor/projects/${terminalProject.slug}.md`)}
          >
            <span className={styles.number}>01</span>
            <span className={styles.trailCopy}>
              <strong>命令行，也可以让人爱不释手吗？</strong>
              <span>PROJECT<i />{terminalProject.title}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>

          <Link href={LATEST_CASE_STUDY.href} className={styles.trail}>
            <span className={styles.number}>02</span>
            <span className={styles.trailCopy}>
              <strong>支持 26 种包协议，为什么内核里一行格式分支都不写？</strong>
              <span>LATEST BLOG<i />{LATEST_CASE_STUDY.projectName} · 完整案例</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <a className={styles.allProjects} href="#projects">或者，浏览全部作品 <ArrowDownRight size={14} aria-hidden="true" /></a>
      </section>
      <section className={styles.archive} aria-label="个人实验场预览">
        <ArchiveLink className={styles.archiveEntry} href="/archive" id="discovery-playground" aria-label="进入个人实验场">
          <span className={styles.archiveTop}>THE PLAYGROUND<span>04 个可玩的想法</span></span>
          <span className={styles.archiveContent}><strong>别只看，动手玩。</strong><ArrowUpRight size={28} aria-hidden="true" /></span>
          <span className={styles.archiveDescription}>同一件作品，换一个角度认识。选一个想法，直接开始。</span>
        </ArchiveLink>
        <div className={styles.experiments} data-reveal-group>{EXPERIMENTS.map((item, index) => <ArchiveLink key={item.slug} id={`discovery-${item.slug}`} href={`/archive#play=${item.slug}`} className={styles.experiment} data-project={item.slug}>
          <span><small>0{index + 1}</small><ArrowUpRight size={16} aria-hidden="true" /></span><strong>{item.name}</strong><span>{item.action}</span>
        </ArchiveLink>)}</div>
        <div className={styles.archiveBottom}>个人实验场<span>试玩 / 完整案例</span></div>
      </section>
    </div>
  );
}
