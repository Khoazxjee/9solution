import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from './access'

export const Solutions: CollectionConfig = {
  slug: 'solutions',
  labels: {
    singular: 'Giai phap SaaS',
    plural: 'Giai phap SaaS',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'featured', 'order'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Van hanh', value: 'operations' },
        { label: 'Ban hang', value: 'sales' },
        { label: 'Du lieu', value: 'data' },
        { label: 'Nhan su', value: 'people' },
      ],
    },
    { name: 'summary', type: 'textarea', required: true },
    { name: 'pain', type: 'textarea' },
    {
      name: 'features',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'bestFor', type: 'text' },
    { name: 'outcome', type: 'text' },
    { name: 'featured', type: 'checkbox', defaultValue: false },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
