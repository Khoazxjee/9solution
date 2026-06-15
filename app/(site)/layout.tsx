import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'

import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

import './global.css'

const dmSans = DM_Sans({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: '9Solution - SaaS tools và ứng dụng may đo cho doanh nghiệp',
    template: '%s | 9Solution',
  },
  description:
    '9Solution giúp SME và scale-up xây SaaS tools, ứng dụng nội bộ, tự động hóa quy trình và dashboard dữ liệu để vận hành gọn hơn.',
  openGraph: {
    title: '9Solution - SaaS tools và ứng dụng may đo cho doanh nghiệp',
    description:
      'Giải pháp SaaS và ứng dụng may đo giúp doanh nghiệp giảm thao tác thủ công, tập trung dữ liệu và tối ưu quy trình.',
    images: ['/images/operations-hero.png'],
    locale: 'vi_VN',
    type: 'website',
  },
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={dmSans.variable} lang="vi">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}
