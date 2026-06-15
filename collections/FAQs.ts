import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from './access'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: {
    singular: 'FAQ',
    plural: 'FAQ',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'group', 'order'],
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
    {
      name: 'group',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: 'Chung', value: 'general' },
        { label: 'Dich vu', value: 'service' },
        { label: 'Giai phap SaaS', value: 'solution' },
        { label: 'Lien he', value: 'contact' },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
