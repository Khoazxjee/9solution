import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from './access'

export const BlogPosts: CollectionConfig = {
  slug: 'blog-posts',
  labels: {
    singular: 'Bai viet',
    plural: 'Bai viet',
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', 'featured'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'excerpt', type: 'textarea', required: true },
    { name: 'category', type: 'text', required: true },
    { name: 'readTime', type: 'text', defaultValue: '5 phut doc' },
    { name: 'publishedAt', type: 'date' },
    { name: 'content', type: 'textarea', required: true },
    { name: 'featured', type: 'checkbox', defaultValue: false },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
