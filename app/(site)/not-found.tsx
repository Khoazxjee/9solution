import { ArrowLink } from '@/components/arrow-link'

export default function NotFound() {
  return (
    <section className="section">
      <div className="container narrow">
        <p className="eyebrow">Không tìm thấy</p>
        <h1 className="article-title">Trang này không tồn tại hoặc đã được đổi đường dẫn.</h1>
        <p className="article-excerpt">
          Bạn có thể quay về homepage hoặc đặt lịch để 9Solution hỗ trợ đúng bài toán cần tìm.
        </p>
        <div className="hero-actions">
          <ArrowLink href="/">Về homepage</ArrowLink>
          <ArrowLink href="/lien-he" variant="secondary">
            Liên hệ
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}
