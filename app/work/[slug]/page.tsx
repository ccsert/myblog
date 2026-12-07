import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyView from '@/app/components/work/CaseStudyView';
import { CASE_STUDIES, getCaseStudy } from '@/app/lib/content/case-studies';
import { SITE_CONFIG } from '@/app/lib/content/portfolio';

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(study => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.pageTitle,
    description: study.pageDescription,
    alternates: { canonical: study.href },
    openGraph: {
      title: study.pageTitle,
      description: study.pageDescription,
      url: study.href,
      siteName: SITE_CONFIG.domain,
      locale: 'zh_CN',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: study.pageTitle,
      description: study.pageDescription,
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return <CaseStudyView study={study} />;
}
