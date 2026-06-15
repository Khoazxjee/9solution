import config from '@payload-config'
import { getPayload } from 'payload'

import {
  blogPosts as fallbackBlogPosts,
  faqs as fallbackFaqs,
  services as fallbackServices,
  showcases as fallbackShowcases,
  solutions as fallbackSolutions,
  testimonials as fallbackTestimonials,
  type BlogPost,
  type FAQ,
  type Service,
  type Showcase,
  type Solution,
} from './content'

type TextItem = {
  text?: string
}

type ProcessItem = {
  title?: string
  description?: string
}

type FAQItem = {
  question?: string
  answer?: string
}

type ResultItem = {
  label?: string
  value?: string
}

const categoryLabel: Record<string, Solution['category']> = {
  operations: 'Vận hành',
  sales: 'Bán hàng',
  data: 'Dữ liệu',
  people: 'Nhân sự',
}

function collectText(items?: TextItem[] | null) {
  return (items || []).map((item) => item.text).filter(Boolean) as string[]
}

function collectProcess(items?: ProcessItem[] | null) {
  return (items || [])
    .map((item) => ({
      title: item.title || '',
      description: item.description || '',
    }))
    .filter((item) => item.title && item.description)
}

function collectFaqs(items?: FAQItem[] | null) {
  return (items || [])
    .map((item) => ({
      question: item.question || '',
      answer: item.answer || '',
    }))
    .filter((item) => item.question && item.answer)
}

function collectResults(items?: ResultItem[] | null) {
  return (items || [])
    .map((item) => ({
      label: item.label || '',
      value: item.value || '',
    }))
    .filter((item) => item.label && item.value)
}

async function payloadClient() {
  return getPayload({ config })
}

export async function getServices(): Promise<Service[]> {
  try {
    const payload = await payloadClient()
    const result = await payload.find({
      collection: 'services',
      limit: 50,
      sort: 'order',
    })

    if (!result.docs.length) return fallbackServices

    return result.docs.map((doc, index) => ({
      slug: doc.slug,
      title: doc.title,
      eyebrow: doc.eyebrow || 'Dịch vụ',
      summary: doc.summary,
      problem: doc.problem || '',
      signs: collectText(doc.signs),
      outcomes: collectText(doc.outcomes),
      deliverables: collectText(doc.deliverables),
      process: collectProcess(doc.process),
      faqs: collectFaqs(doc.faqs),
      color: fallbackServices[index % fallbackServices.length]?.color || 'blue',
    }))
  } catch {
    return fallbackServices
  }
}

export async function getServiceBySlug(slug: string) {
  const all = await getServices()
  return all.find((service) => service.slug === slug)
}

export async function getSolutions(): Promise<Solution[]> {
  try {
    const payload = await payloadClient()
    const result = await payload.find({
      collection: 'solutions',
      limit: 50,
      sort: 'order',
    })

    if (!result.docs.length) return fallbackSolutions

    return result.docs.map((doc, index) => ({
      slug: doc.slug,
      title: doc.title,
      category: categoryLabel[doc.category] || 'Vận hành',
      summary: doc.summary,
      pain: doc.pain || '',
      features: collectText(doc.features),
      bestFor: doc.bestFor || '',
      outcome: doc.outcome || '',
      color: fallbackSolutions[index % fallbackSolutions.length]?.color || 'blue',
    }))
  } catch {
    return fallbackSolutions
  }
}

export async function getShowcases(): Promise<Showcase[]> {
  try {
    const payload = await payloadClient()
    const result = await payload.find({
      collection: 'showcases',
      limit: 50,
      sort: 'order',
    })

    if (!result.docs.length) return fallbackShowcases

    return result.docs.map((doc) => ({
      slug: doc.slug,
      title: doc.title,
      industry: doc.industry,
      companyProfile: doc.companyProfile,
      before: doc.before,
      solution: doc.solution,
      results: collectResults(doc.results),
      lesson: doc.lesson || '',
    }))
  } catch {
    return fallbackShowcases
  }
}

export async function getShowcaseBySlug(slug: string) {
  const all = await getShowcases()
  return all.find((showcase) => showcase.slug === slug)
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const payload = await payloadClient()
    const result = await payload.find({
      collection: 'blog-posts',
      limit: 50,
      sort: '-publishedAt',
    })

    if (!result.docs.length) return fallbackBlogPosts

    return result.docs.map((doc) => ({
      slug: doc.slug,
      title: doc.title,
      excerpt: doc.excerpt,
      category: doc.category,
      readTime: doc.readTime || '5 phút đọc',
      publishedAt: doc.publishedAt || new Date().toISOString(),
      content: doc.content.split('\n').filter(Boolean),
    }))
  } catch {
    return fallbackBlogPosts
  }
}

export async function getBlogPostBySlug(slug: string) {
  const all = await getBlogPosts()
  return all.find((post) => post.slug === slug)
}

export async function getFaqs(): Promise<FAQ[]> {
  try {
    const payload = await payloadClient()
    const result = await payload.find({
      collection: 'faqs',
      limit: 50,
      sort: 'order',
    })

    if (!result.docs.length) return fallbackFaqs

    return result.docs.map((doc) => ({
      question: doc.question,
      answer: doc.answer,
    }))
  } catch {
    return fallbackFaqs
  }
}

export async function getTestimonials() {
  try {
    const payload = await payloadClient()
    const result = await payload.find({
      collection: 'testimonials',
      limit: 10,
      sort: 'order',
      where: {
        featured: {
          equals: true,
        },
      },
    })

    if (!result.docs.length) return fallbackTestimonials

    return result.docs.map((doc) => ({
      quote: doc.quote,
      role: doc.role,
      companyLabel: doc.companyLabel,
    }))
  } catch {
    return fallbackTestimonials
  }
}
