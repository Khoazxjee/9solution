import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CTASection } from '@/components/cta-section'
import { SectionHeading } from '@/components/section-heading'
import { getShowcaseBySlug, getShowcases } from '@/lib/cms'

type PageProps = {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  const showcases = await getShowcases()
  return showcases.map((showcase) => ({ slug: showcase.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const showcase = await getShowcaseBySlug(slug)

  if (!showcase) return {}

  return {
    title: showcase.title,
    description: showcase.before,
  }
}

export default async function ShowcaseDetailPage({ params }: PageProps) {
  const { slug } = await params
  const showcase = await getShowcaseBySlug(slug)

  if (!showcase) notFound()

  return (
    <>
      <section className="page-hero accent-bg-blue">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">{showcase.industry}</p>
            <h1>{showcase.title}</h1>
            <p>{showcase.companyProfile}</p>
          </div>
          <div className="hero-proof">
            <span>Bài học chính</span>
            <p>{showcase.lesson}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <SectionHeading eyebrow="Trước đây" title="Điểm nghẽn trước khi triển khai">
            {showcase.before}
          </SectionHeading>
          <div className="story-panel">
            <p>{showcase.solution}</p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Kết quả" title="Những thay đổi nhìn thấy được" />
          <div className="stats-grid">
            {showcase.results.map((result) => (
              <div className="stat-cell" key={result.label}>
                <strong>{result.value}</strong>
                <span>{result.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection source={`showcase-${showcase.slug}`} />
    </>
  )
}
