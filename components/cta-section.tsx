import { ArrowLink } from './arrow-link'

type CTASectionProps = {
  title?: string
  description?: string
  source?: string
}

export function CTASection({
  title = 'Bắt đầu từ một điểm nghẽn rõ nhất.',
  description = 'Kể cho 9Solution biết quy trình nào đang làm đội ngũ mất thời gian. Chúng tôi sẽ cùng bạn chọn cách làm gọn, ít rủi ro và dễ đo hiệu quả.',
  source = 'cta',
}: CTASectionProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="promo-cta">
          <div>
            <p className="eyebrow light">Tư vấn 30 phút</p>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <ArrowLink href={`/lien-he?source=${encodeURIComponent(source)}`} variant="tertiary">
            Đặt lịch tư vấn
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}
