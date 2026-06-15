import type { Metadata } from 'next'

import { CTASection } from '@/components/cta-section'
import { SectionHeading } from '@/components/section-heading'

export const metadata: Metadata = {
  title: 'Về 9Solution',
  description:
    '9Solution giúp doanh nghiệp SME/scale-up xây SaaS tools, ứng dụng may đo, automation và dashboard theo bài toán vận hành thật.',
}

const values = [
  {
    title: 'Hiểu quy trình trước',
    text: 'Nếu chưa hiểu cách đội ngũ đang làm việc, mọi dòng code đều có nguy cơ sai hướng.',
  },
  {
    title: 'Làm vừa đủ để dùng thật',
    text: 'Ưu tiên phần tạo giá trị sớm, không nhồi tính năng khiến người dùng nội bộ ngại dùng.',
  },
  {
    title: 'Đo được mới mở rộng',
    text: 'Một luồng nhỏ chạy tốt là nền tảng tốt hơn một hệ thống lớn nhưng không ai dùng đều.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="page-hero accent-bg-coral">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">Về 9Solution</p>
            <h1>Chúng tôi giúp doanh nghiệp biến quy trình rối thành hệ thống rõ.</h1>
            <p>
              9Solution kết hợp SaaS tools, tư duy sản phẩm và phát triển ứng dụng may đo để giải
              quyết bài toán vận hành cụ thể cho SME và scale-up.
            </p>
          </div>
          <div className="hero-proof">
            <span>Nguyên tắc</span>
            <p>
              Chuyển đổi số không phải là mua thêm phần mềm. Đó là làm cho công việc hằng ngày rõ
              hơn, nhẹ hơn và dễ đo hơn.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <SectionHeading eyebrow="Cách làm" title="Một đội kỹ thuật, nhưng nói bằng ngôn ngữ vận hành">
            9Solution làm việc với chủ doanh nghiệp, quản lý vận hành và người dùng nội bộ để đảm
            bảo hệ thống mới khớp với thực tế, không chỉ đúng trên tài liệu.
          </SectionHeading>
          <div className="deliverable-list">
            <div>Khảo sát quy trình bằng câu hỏi dễ hiểu.</div>
            <div>Vẽ lại luồng để thấy điểm kẹt và dữ liệu cần gom.</div>
            <div>Làm prototype trước khi phát triển sâu.</div>
            <div>Bàn giao kèm hướng dẫn để đội ngũ tự vận hành.</div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Giá trị làm việc" title="Những điều 9Solution giữ trong mỗi dự án" />
          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection source="about" />
    </>
  )
}
