import Link from 'next/link'

const columns = [
  {
    title: 'Dịch vụ',
    links: [
      { href: '/dich-vu/thiet-ke-ung-dung-doanh-nghiep', label: 'Ứng dụng doanh nghiệp' },
      { href: '/dich-vu/tu-dong-hoa-quy-trinh', label: 'Tự động hóa quy trình' },
      { href: '/dich-vu/dashboard-bao-cao-du-lieu', label: 'Dashboard dữ liệu' },
    ],
  },
  {
    title: 'Nội dung',
    links: [
      { href: '/giai-phap', label: 'Giải pháp SaaS' },
      { href: '/showcase', label: 'Showcase' },
      { href: '/blog', label: 'Blog' },
    ],
  },
  {
    title: 'Công ty',
    links: [
      { href: '/ve-9solution', label: 'Về 9Solution' },
      { href: '/lien-he', label: 'Liên hệ' },
      { href: '/admin', label: 'CMS admin' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div className="footer-brand">
          <Link className="brand footer-logo" href="/">
            <span className="brand-mark">9</span>
            <span>9Solution</span>
          </Link>
          <p>SaaS tools và ứng dụng may đo giúp doanh nghiệp vận hành gọn hơn.</p>
        </div>
        <div className="footer-grid">
          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 9Solution. Built with Next.js + Payload CMS.</span>
        <span>hello@9solution.vn</span>
      </div>
    </footer>
  )
}
