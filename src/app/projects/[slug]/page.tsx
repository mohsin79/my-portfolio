import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyView from '@/components/CaseStudy';
import { caseStudies, getCaseStudy } from '@/lib/case-studies';
import { site } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return { title: 'Project — Mohsin Kamran' };

  const title = `${study.title} — Mohsin Kamran`;
  const url = `${site.url}/projects/${study.slug}`;

  return {
    title,
    description: study.summary,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: {
      title,
      description: study.summary,
      url,
      siteName: site.name,
      type: 'article',
      images: [
        {
          url: '/og.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: study.summary,
      images: ['/og.png'],
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  return (
    <div className="page">
      <Navbar />
      <main>
        <CaseStudyView study={study} />
      </main>
      <Footer />
    </div>
  );
}
