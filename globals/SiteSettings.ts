import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '@/collections/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Cau hinh website',
  access: {
    read: anyone,
    update: authenticated,
  },
  fields: [
    { name: 'companyName', type: 'text', defaultValue: '9Solution' },
    {
      name: 'headline',
      type: 'textarea',
      defaultValue: 'SaaS tools va ung dung may do giup doanh nghiep van hanh gon hon',
    },
    { name: 'ctaLabel', type: 'text', defaultValue: 'Dat lich tu van' },
    { name: 'calendarUrl', type: 'text' },
    { name: 'email', type: 'email', defaultValue: 'hello@9solution.vn' },
    { name: 'phone', type: 'text', defaultValue: '0900 000 000' },
    { name: 'zalo', type: 'text' },
    { name: 'address', type: 'text', defaultValue: 'Vietnam' },
  ],
}
