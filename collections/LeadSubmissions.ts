import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from './access'

export const LeadSubmissions: CollectionConfig = {
  slug: 'lead-submissions',
  labels: {
    singular: 'Lead',
    plural: 'Lead submissions',
  },
  access: {
    create: anyone,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'company',
    defaultColumns: ['name', 'company', 'phone', 'status', 'submittedAt'],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'company', type: 'text', required: true },
    { name: 'email', type: 'email' },
    { name: 'phone', type: 'text', required: true },
    { name: 'challenge', type: 'textarea', required: true },
    {
      name: 'companySize',
      type: 'select',
      options: [
        { label: 'Duoi 20 nguoi', value: 'under-20' },
        { label: '20-100 nguoi', value: '20-100' },
        { label: '100-300 nguoi', value: '100-300' },
        { label: 'Tren 300 nguoi', value: '300-plus' },
      ],
    },
    { name: 'note', type: 'textarea' },
    { name: 'sourcePage', type: 'text' },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      options: [
        { label: 'Moi', value: 'new' },
        { label: 'Dang lien he', value: 'contacting' },
        { label: 'Da hen lich', value: 'scheduled' },
        { label: 'Dong', value: 'closed' },
      ],
    },
    {
      name: 'submittedAt',
      type: 'date',
      admin: {
        readOnly: true,
      },
      defaultValue: () => new Date().toISOString(),
    },
  ],
}
