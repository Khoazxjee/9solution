import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type ArrowLinkProps = {
  children: ReactNode
  href: string
  variant?: 'primary' | 'secondary' | 'tertiary'
  className?: string
}

export function ArrowLink({ children, href, variant = 'primary', className }: ArrowLinkProps) {
  return (
    <Link className={cn('button', `button-${variant}`, className)} href={href}>
      <span>{children}</span>
      <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
    </Link>
  )
}
