import type { Metadata } from 'next'

import { CTASection } from '@/components/cta-section'
import { ServiceCard } from '@/components/content-cards'
import { SectionHeading } from '@/components/section-heading'
import { getServices } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Dịch vụ',
  description:
    'Dịch vụ thiết kế ứng dụng doanh nghiệp, tự động hóa quy trình và dashboard dữ liệu cho SME/scale-up.',
}

const principles = [
  {
    title: 'Bắt đầu nhỏ',
    text: 'Chọn một quy trình rõ và triển khai đủ gọn để đội ngũ dùng thật.',
  },
  {
    title: 'Đo bằng kết quả',
    text: 'Theo dõi thời gian tiết kiệm, lỗi giảm và dữ liệu có rõ hơn hay không.',
  },
  {
    title: 'Mở rộng có kiểm soát',
    text: 'Khi luồng đầu tiên chạy tốt, mới nhân rộng sang phòng ban hoặc bài toán khác.',
  },
]

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <>
      <section className="page-hero accent-bg-blue">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">Dịch vụ 9Solution</p>
            <h1>Số hóa quy trình theo cách dễ hiểu, dễ bắt đầu.</h1>
            <p>
              Từ ứng dụng nội bộ, workflow automation đến dashboard dữ liệu, 9Solution giúp doanh
              nghiệp chọn đúng bước đi đầu tiên.
            </p>
          </div>
          <div className="hero-proof">
            <span>Cách tiếp cận</span>
            <p>
              Không làm phần mềm cho đẹp. Làm để đội ngũ bớt nhập liệu lặp lại, biết việc đang kẹt
              ở đâu và có số liệu để quyết định.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Nhóm dịch vụ" title="Chọn theo bài toán đang làm bạn chậm lại" />
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Nguyên tắc" title="Triển khai vừa sức để tạo niềm tin sớm" />
          <div className="value-grid">
            {principles.map((principle) => (
              <article className="value-card" key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection source="services-overview" />
    </>
  )
}
