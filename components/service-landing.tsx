import { CheckCircle2 } from 'lucide-react'

import type { Service, Showcase } from '@/lib/content'

import { ArrowLink } from './arrow-link'
import { CTASection } from './cta-section'
import { SectionHeading } from './section-heading'
import { ShowcaseCard } from './content-cards'

type ServiceLandingProps = {
  service: Service
  relatedShowcases: Showcase[]
}

export function ServiceLanding({ service, relatedShowcases }: ServiceLandingProps) {
  return (
    <>
      <section className={`page-hero service-hero accent-bg-${service.color}`}>
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">{service.eyebrow}</p>
            <h1>{service.title}</h1>
            <p>{service.summary}</p>
            <div className="hero-actions">
              <ArrowLink href={`/lien-he?source=${service.slug}`}>Đặt lịch tư vấn</ArrowLink>
              <ArrowLink href="/showcase" variant="secondary">
                Xem showcase
              </ArrowLink>
            </div>
          </div>
          <div className="hero-proof">
            <span>Vấn đề thường gặp</span>
            <p>{service.problem}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-column">
          <SectionHeading eyebrow="Khi nào cần làm" title="Dấu hiệu bài toán đã đủ rõ">
            Nếu bạn thấy các dấu hiệu này lặp lại mỗi tuần, hệ thống hiện tại đang làm đội ngũ chậm hơn cần thiết.
          </SectionHeading>
          <div className="check-list">
            {service.signs.map((sign) => (
              <div key={sign}>
                <CheckCircle2 aria-hidden="true" size={18} />
                <span>{sign}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container two-column">
          <SectionHeading eyebrow="Kết quả cần đạt" title="Không chỉ có phần mềm, mà có cách vận hành gọn hơn">
            9Solution thiết kế để đội ngũ dùng được trong công việc hằng ngày, không phải chỉ đẹp ở buổi demo.
          </SectionHeading>
          <div className="outcome-grid">
            {service.outcomes.map((outcome) => (
              <div className="metric-card" key={outcome}>
                <strong>✓</strong>
                <span>{outcome}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Cách triển khai" title="4 bước để đi từ rối đến rõ" />
          <div className="process-grid">
            {service.process.map((step, index) => (
              <article className="process-card" key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container two-column">
          <SectionHeading eyebrow="Bàn giao" title="Những gì doanh nghiệp nhận được" />
          <div className="deliverable-list">
            {service.deliverables.map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Showcase liên quan" title="Câu chuyện tương tự" />
          <div className="showcase-grid">
            {relatedShowcases.slice(0, 2).map((showcase) => (
              <ShowcaseCard key={showcase.slug} showcase={showcase} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container narrow">
          <SectionHeading eyebrow="FAQ" title="Câu hỏi thường gặp" align="center" />
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection source={service.slug} />
    </>
  )
}
