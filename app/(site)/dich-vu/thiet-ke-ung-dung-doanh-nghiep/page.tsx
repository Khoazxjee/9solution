import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ServiceLanding } from '@/components/service-landing'
import { getServiceBySlug, getShowcases } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Thiết kế ứng dụng doanh nghiệp',
  description:
    'Thiết kế ứng dụng nội bộ may đo theo quy trình riêng của doanh nghiệp để giảm file rời và nhập liệu thủ công.',
}

export default async function CustomAppServicePage() {
  const [service, showcases] = await Promise.all([
    getServiceBySlug('thiet-ke-ung-dung-doanh-nghiep'),
    getShowcases(),
  ])

  if (!service) notFound()

  return <ServiceLanding relatedShowcases={showcases} service={service} />
}
