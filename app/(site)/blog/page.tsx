import type { Metadata } from 'next'
import Link from 'next/link'

import { CTASection } from '@/components/cta-section'
import { SectionHeading } from '@/components/section-heading'
import { getBlogPosts } from '@/lib/cms'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Bài viết giúp chủ doanh nghiệp hiểu chuyển đổi số, tự động hóa và dashboard dữ liệu bằng ngôn ngữ đơn giản.',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      <section className="page-hero accent-bg-blue">
        <div className="container page-hero-grid">
          <div>
            <p className="eyebrow light">Blog 9Solution</p>
            <h1>Chuyển đổi số bằng ngôn ngữ dễ hiểu.</h1>
            <p>
              Các bài viết ngắn giúp chủ doanh nghiệp nhìn rõ bài toán trước khi chọn công cụ hay
              đầu tư một dự án phần mềm.
            </p>
          </div>
          <div className="hero-proof">
            <span>Góc nhìn</span>
            <p>Ít thuật ngữ, nhiều tình huống vận hành thật và cách bắt đầu thực tế hơn.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Bài mới" title="Nội dung dành cho SME và scale-up" />
          <div className="blog-grid">
            {posts.map((post) => (
              <Link className="blog-card" href={`/blog/${post.slug}`} key={post.slug}>
                <div className="blog-meta">
                  <span>{post.category}</span>
                  <span>{formatDate(post.publishedAt)}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="card-link">Đọc bài viết</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection source="blog-list" />
    </>
  )
}
