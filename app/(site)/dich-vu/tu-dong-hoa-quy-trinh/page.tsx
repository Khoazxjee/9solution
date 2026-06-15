import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ServiceLanding } from '@/components/service-landing'
import { getServiceBySlug, getShowcases } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Tự động hóa quy trình',
  description:
    'Tự động hóa phê duyệt, nhắc việc, đồng bộ dữ liệu và cảnh báo để đội ngũ bớt xử lý thủ công.',
}

export default async function AutomationServicePage() {
  const [service, showcases] = await Promise.all([
    getServiceBySlug('tu-dong-hoa-quy-trinh'),
    getShowcases(),
  ])

  if (!service) notFound()

  return <ServiceLanding relatedShowcases={showcases} service={service} />
}
