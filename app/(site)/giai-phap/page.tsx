import type { Metadata } from 'next'

import { CTASection } from '@/components/cta-section'
import { SolutionCard } from '@/components/content-cards'
import { SectionHeading } from '@/components/section-heading'
import { getSolutions } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Giải pháp SaaS',
  description:
    'Catalog các công cụ SaaS theo bài toán vận hành, bán hàng, dữ liệu và nhân sự cho doanh nghiệp.',
}

export default async function SolutionsPage() {
  const solutions = await getSolutions()
  const categories = Array.from(new Set(solutions.map((solution) => solution.category)))

  return (
    <>
      <section className="page-hero accent-bg-magenta">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">Catalog giải pháp</p>
            <h1>Các công cụ SaaS theo bài toán, không bắt đầu bằng bảng tính năng.</h1>
            <p>
              Mỗi công cụ được trình bày theo vấn đề, nhóm dùng phù hợp và kết quả cần đạt. Khi
              bài toán phức tạp hơn, 9Solution mở rộng thành giải pháp may đo.
            </p>
          </div>
          <div className="hero-proof">
            <span>Phase đầu</span>
            <p>
              Chưa dùng pricing cứng. 9Solution ưu tiên hiểu quy trình, xác định phạm vi và đề
              xuất hướng triển khai phù hợp.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Nhóm bài toán" title="Tìm công cụ theo việc đang làm bạn chậm" />
          <div className="hero-pills">
            {categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
          <div className="solution-grid">
            {solutions.map((solution) => (
              <SolutionCard key={solution.slug} solution={solution} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container two-column">
          <SectionHeading eyebrow="Cách chọn" title="Khi nào dùng SaaS tool, khi nào cần may đo?">
            Nếu bài toán phổ biến, SaaS tool giúp đi nhanh. Nếu quy trình riêng quyết định chất
            lượng vận hành, ứng dụng may đo giúp hệ thống khớp với cách công ty làm việc.
          </SectionHeading>
          <div className="deliverable-list">
            <div>Dùng SaaS tool khi muốn thử nhanh một luồng rõ.</div>
            <div>Dùng automation khi thao tác lặp lại đang chiếm nhiều thời gian.</div>
            <div>Dùng ứng dụng may đo khi phần mềm có sẵn buộc đội ngũ làm vòng.</div>
            <div>Dùng dashboard khi quyết định đang chậm vì số liệu rời rạc.</div>
          </div>
        </div>
      </section>

      <CTASection source="solutions" />
    </>
  )
}
