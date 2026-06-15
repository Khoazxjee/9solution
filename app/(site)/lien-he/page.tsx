import type { Metadata } from 'next'

import { LeadForm } from '@/components/lead-form'

export const metadata: Metadata = {
  title: 'Liên hệ',
  description:
    'Đặt lịch tư vấn với 9Solution để tìm điểm nghẽn trong quy trình và chọn hướng triển khai SaaS, automation hoặc ứng dụng may đo.',
}

type ContactPageProps = {
  searchParams: Promise<{
    source?: string
  }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { source } = await searchParams
  const sourcePage = source || 'contact-page'

  return (
    <>
      <section className="page-hero accent-bg-blue">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">Liên hệ</p>
            <h1>Kể cho 9Solution nghe quy trình nào đang làm đội ngũ chậm lại.</h1>
            <p>
              Sau khi nhận thông tin, 9Solution sẽ liên hệ để hẹn lịch tư vấn và cùng bạn chọn bước
              đi đầu tiên.
            </p>
          </div>
          <div className="hero-proof">
            <span>CTA chính</span>
            <p>
              Đặt lịch tư vấn là bước đầu để làm rõ bài toán, phạm vi và hướng triển khai phù hợp.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-panel">
            <h2>Thông tin liên hệ</h2>
            <p>
              Bạn không cần chuẩn bị tài liệu dài. Chỉ cần mô tả ngắn vấn đề đang lặp lại, 9Solution
              sẽ giúp bóc tách trong buổi trao đổi.
            </p>
            <div className="contact-list">
              <div>
                <span>Email</span>
                <strong>hello@9solution.vn</strong>
              </div>
              <div>
                <span>Điện thoại</span>
                <strong>0900 000 000</strong>
              </div>
              <div>
                <span>Phạm vi</span>
                <strong>SME, scale-up, đội vận hành đang tăng trưởng</strong>
              </div>
            </div>
          </aside>

          <div className="lead-form-shell">
            <h2 className="lead-form-title">Đặt lịch tư vấn</h2>
            <LeadForm sourcePage={sourcePage} />
          </div>
        </div>
      </section>
    </>
  )
}
