import { sqliteAdapter } from '@payloadcms/db-sqlite'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { BlogPosts } from './collections/BlogPosts'
import { FAQs } from './collections/FAQs'
import { LeadSubmissions } from './collections/LeadSubmissions'
import { Services } from './collections/Services'
import { Showcases } from './collections/Showcases'
import { Solutions } from './collections/Solutions'
import { Testimonials } from './collections/Testimonials'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' - 9Solution CMS',
    },
    importMap: {
      baseDir: path.resolve(dirname),
      importMapFile: path.resolve(dirname, 'app/(payload)/admin/importMap.js'),
    },
  },
  collections: [
    Users,
    Services,
    Solutions,
    Showcases,
    BlogPosts,
    FAQs,
    Testimonials,
    LeadSubmissions,
  ],
  globals: [SiteSettings],
  cors: [siteUrl].filter(Boolean),
  csrf: [siteUrl].filter(Boolean),
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || 'file:./payload.db',
      authToken: process.env.DATABASE_AUTH_TOKEN,
    },
  }),
  graphQL: {
    disable: true,
  },
  secret: process.env.PAYLOAD_SECRET || '9solution-local-development-secret-change-before-production',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
