import { ArrowRight, BarChart3, Blocks, CheckCircle2, GitBranch, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'

import type { Service, Showcase, Solution } from '@/lib/content'
import { cn } from '@/lib/utils'

const icons = {
  'thiet-ke-ung-dung-doanh-nghiep': Blocks,
  'tu-dong-hoa-quy-trinh': GitBranch,
  'dashboard-bao-cao-du-lieu': LayoutDashboard,
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.slug as keyof typeof icons] || Blocks

  return (
    <Link className="service-card card-base" href={`/dich-vu/${service.slug}`}>
      <div className={cn('card-icon', `accent-${service.color}`)}>
        <Icon aria-hidden="true" size={22} />
      </div>
      <p className="eyebrow">{service.eyebrow}</p>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="card-link">
        Xem chi tiết <ArrowRight aria-hidden="true" size={15} />
      </span>
    </Link>
  )
}

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <article className={cn('solution-card', `product-card-${solution.color}`)}>
      <div className="solution-topline">
        <span>{solution.category}</span>
        <BarChart3 aria-hidden="true" size={18} />
      </div>
      <h3>{solution.title}</h3>
      <p>{solution.summary}</p>
      <ul>
        {solution.features.slice(0, 3).map((feature) => (
          <li key={feature}>
            <CheckCircle2 aria-hidden="true" size={16} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <small>{solution.outcome}</small>
    </article>
  )
}

export function ShowcaseCard({ showcase }: { showcase: Showcase }) {
  return (
    <Link className="showcase-card card-base" href={`/showcase/${showcase.slug}`}>
      <div>
        <span className="badge badge-beta">{showcase.industry}</span>
        <h3>{showcase.title}</h3>
        <p>{showcase.before}</p>
      </div>
      <div className="result-row">
        {showcase.results.slice(0, 2).map((result) => (
          <div key={result.label}>
            <strong>{result.value}</strong>
            <span>{result.label}</span>
          </div>
        ))}
      </div>
    </Link>
  )
}
