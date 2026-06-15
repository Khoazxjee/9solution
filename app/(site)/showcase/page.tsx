import type { Metadata } from 'next'

import { CTASection } from '@/components/cta-section'
import { ShowcaseCard } from '@/components/content-cards'
import { SectionHeading } from '@/components/section-heading'
import { getShowcases } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Showcase',
  description:
    'Showcase ẩn danh về cách 9Solution giúp doanh nghiệp giảm báo cáo thủ công, tự động hóa quy trình và gom dữ liệu.',
}

export default async function ShowcasePage() {
  const showcases = await getShowcases()

  return (
    <>
      <section className="page-hero accent-bg-coral">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">Showcase ẩn danh</p>
            <h1>Câu chuyện thật, trình bày vừa đủ để bạn thấy cách làm.</h1>
            <p>
              Mỗi showcase giữ kín tên khách hàng nhưng công khai bối cảnh, vấn đề, hướng triển
              khai và kết quả có thể kiểm chứng.
            </p>
          </div>
          <div className="hero-proof">
            <span>Tạo lòng tin</span>
            <p>
              Thay vì nói “chúng tôi làm được”, showcase cho thấy bài toán đã được gỡ theo cách
              nào và vì sao cách đó phù hợp.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Các case nổi bật" title="Bài toán quen thuộc của SME/scale-up" />
          <div className="showcase-grid">
            {showcases.map((showcase) => (
              <ShowcaseCard key={showcase.slug} showcase={showcase} />
            ))}
          </div>
        </div>
      </section>

      <CTASection source="showcase-list" />
    </>
  )
}
