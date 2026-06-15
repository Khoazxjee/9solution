import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from './access'

export const Showcases: CollectionConfig = {
  slug: 'showcases',
  labels: {
    singular: 'Showcase',
    plural: 'Showcase',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'industry', 'featured', 'order'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'industry', type: 'text', required: true },
    { name: 'companyProfile', type: 'textarea', required: true },
    { name: 'before', type: 'textarea', required: true },
    { name: 'solution', type: 'textarea', required: true },
    {
      name: 'results',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
    { name: 'lesson', type: 'textarea' },
    {
      name: 'relatedService',
      type: 'relationship',
      relationTo: 'services',
      required: false,
    },
    { name: 'featured', type: 'checkbox', defaultValue: false },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
