import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyView from '@/components/CaseStudy';
import { caseStudies, getCaseStudy } from '@/lib/case-studies';

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return { title: 'Project — Mohsin Kamran' };
  return {
    title: `${study.title} — Mohsin Kamran`,
    description: study.summary,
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
