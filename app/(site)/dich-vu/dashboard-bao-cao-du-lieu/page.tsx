import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ServiceLanding } from '@/components/service-landing'
import { getServiceBySlug, getShowcases } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Dashboard báo cáo dữ liệu',
  description:
    'Thiết kế dashboard báo cáo dữ liệu giúp doanh nghiệp gom số liệu rời rạc và ra quyết định nhanh hơn.',
}

export default async function DashboardServicePage() {
  const [service, showcases] = await Promise.all([
    getServiceBySlug('dashboard-bao-cao-du-lieu'),
    getShowcases(),
  ])

  if (!service) notFound()

  return <ServiceLanding relatedShowcases={showcases} service={service} />
}
