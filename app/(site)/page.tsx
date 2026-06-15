import { CheckCircle2 } from 'lucide-react'

import { ArrowLink } from '@/components/arrow-link'
import { CTASection } from '@/components/cta-section'
import { ServiceCard, ShowcaseCard, SolutionCard } from '@/components/content-cards'
import { SectionHeading } from '@/components/section-heading'
import { getFaqs, getServices, getShowcases, getSolutions, getTestimonials } from '@/lib/cms'
import { stats } from '@/lib/content'

const problems = [
  {
    title: 'Dữ liệu rải rác',
    text: 'Mỗi phòng ban giữ một file, một nhóm chat hoặc một cách báo cáo khác nhau.',
  },
  {
    title: 'Việc lặp lại quá nhiều',
    text: 'Nhân sự copy dữ liệu, nhắc deadline và tổng hợp báo cáo bằng tay mỗi tuần.',
  },
  {
    title: 'Không thấy điểm kẹt',
    text: 'Chủ doanh nghiệp chỉ biết có vấn đề khi khách phàn nàn hoặc báo cáo đã trễ.',
  },
  {
    title: 'Phần mềm không khớp',
    text: 'Công cụ có sẵn giúp được một phần, nhưng vẫn phải làm vòng vì quy trình riêng.',
  },
]

const workingSteps = [
  'Bắt đầu từ một bài toán cụ thể, không bắt đầu từ danh sách tính năng dài.',
  'Dùng SaaS tools khi bài toán phổ biến và cần triển khai nhanh.',
  'Thiết kế ứng dụng may đo khi quy trình riêng tạo ra lợi thế vận hành.',
  'Đo hiệu quả bằng thời gian tiết kiệm, lỗi giảm và dữ liệu rõ hơn.',
]

export default async function HomePage() {
  const [services, solutions, showcases, faqs, testimonials] = await Promise.all([
    getServices(),
    getSolutions(),
    getShowcases(),
    getFaqs(),
    getTestimonials(),
  ])

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-content">
          <p className="eyebrow">SaaS tools + ứng dụng may đo</p>
          <h1>Giúp doanh nghiệp vận hành gọn hơn, ít việc thủ công hơn.</h1>
          <p>
            9Solution cùng SME và scale-up biến những quy trình đang rối thành hệ thống dễ
            dùng: có dữ liệu tập trung, có tự động hóa và có dashboard để quyết định nhanh hơn.
          </p>
          <div className="hero-actions">
            <ArrowLink href="/lien-he?source=homepage-hero">Đặt lịch tư vấn</ArrowLink>
            <ArrowLink href="/showcase" variant="secondary">
              Xem showcase
            </ArrowLink>
          </div>
          <div className="hero-pills" aria-label="Năng lực chính">
            <span>Ứng dụng nội bộ</span>
            <span>Automation</span>
            <span>Dashboard dữ liệu</span>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Điểm nhấn 9Solution">
        <div className="container stats-grid">
          {stats.map((stat) => (
            <div className="stat-cell" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Vấn đề quen thuộc"
            title="Doanh nghiệp không thiếu nỗ lực. Doanh nghiệp thiếu hệ thống đủ rõ."
          >
            Khi công ty lớn lên, cách làm bằng trí nhớ, file rời và nhóm chat bắt đầu làm đội ngũ
            chậm lại.
          </SectionHeading>
          <div className="problem-grid">
            {problems.map((problem, index) => (
              <article className="problem-card" key={problem.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container two-column">
          <SectionHeading
            eyebrow="Cách 9Solution gỡ"
            title="Chọn đúng bài toán trước, rồi mới chọn công nghệ."
          >
            Website, app hay automation chỉ là phương tiện. Điều quan trọng là hệ thống mới có làm
            đội ngũ nhẹ hơn mỗi ngày hay không.
          </SectionHeading>
          <div className="story-panel">
            <p>
              Một dự án tốt thường bắt đầu bằng một câu chuyện rất đời thường: “Tại sao tuần nào
              đội mình cũng mất hai ngày tổng hợp báo cáo?” Từ câu hỏi đó, 9Solution truy ngược
              dữ liệu, người phụ trách, bước phê duyệt và điểm chờ.
            </p>
            <div className="story-list">
              {workingSteps.map((step) => (
                <div key={step}>
                  <CheckCircle2 aria-hidden="true" size={18} />
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Dịch vụ" title="Ba nhóm việc chính để vận hành gọn hơn">
            Có thể bắt đầu bằng một công cụ sẵn, một workflow nhỏ hoặc một ứng dụng may đo theo
            đúng quy trình của bạn.
          </SectionHeading>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeading eyebrow="Catalog SaaS tools" title="Các công cụ theo bài toán vận hành">
            Catalog này giúp bạn hình dung điểm có thể triển khai nhanh trước khi cần giải pháp may
            đo sâu hơn.
          </SectionHeading>
          <div className="solution-grid">
            {solutions.slice(0, 6).map((solution) => (
              <SolutionCard key={solution.slug} solution={solution} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Showcase ẩn danh" title="Câu chuyện triển khai thực tế">
            Không cần nêu tên khách hàng để thấy bài toán, cách làm và kết quả có thể đo được.
          </SectionHeading>
          <div className="showcase-grid">
            {showcases.slice(0, 3).map((showcase) => (
              <ShowcaseCard key={showcase.slug} showcase={showcase} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container two-column">
          <SectionHeading eyebrow="Niềm tin" title="Điều khách hàng thường đánh giá cao">
            9Solution không cố bán một bộ tính năng cố định. Chúng tôi giúp làm rõ vấn đề, sau đó
            chọn hướng triển khai vừa sức.
          </SectionHeading>
          <div className="value-grid">
            {testimonials.map((testimonial) => (
              <article className="value-card" key={testimonial.quote}>
                <p>“{testimonial.quote}”</p>
                <h3>{testimonial.role}</h3>
                <p>{testimonial.companyLabel}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container narrow">
          <SectionHeading eyebrow="FAQ" title="Câu hỏi thường gặp" align="center" />
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection source="homepage-bottom" />
    </>
  )
}
