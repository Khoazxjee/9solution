import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from './access'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: {
    singular: 'Nhan xet',
    plural: 'Nhan xet',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'companyLabel',
    defaultColumns: ['companyLabel', 'role', 'featured', 'order'],
  },
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    { name: 'role', type: 'text', required: true },
    { name: 'companyLabel', type: 'text', required: true },
    { name: 'featured', type: 'checkbox', defaultValue: false },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
