'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dich-vu', label: 'Dịch vụ' },
  { href: '/giai-phap', label: 'Giải pháp' },
  { href: '/showcase', label: 'Showcase' },
  { href: '/blog', label: 'Blog' },
  { href: '/ve-9solution', label: 'Về 9Solution' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="promo-banner">
        <span>Đặt lịch 30 phút để tìm điểm nghẽn đang làm đội ngũ chậm lại.</span>
        <Link href="/lien-he">Bắt đầu</Link>
      </div>
      <div className="nav-shell">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">9</span>
          <span>9Solution</span>
        </Link>

        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <Link
              className={cn(pathname.startsWith(item.href) && 'active')}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <Link className="button button-tertiary nav-login" href="/admin">
            CMS
          </Link>
          <Link className="button button-primary" href="/lien-he">
            Đặt lịch tư vấn
          </Link>
          <button
            aria-expanded={open}
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            className="menu-button"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="mobile-nav" aria-label="Điều hướng di động">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="button button-primary" href="/lien-he" onClick={() => setOpen(false)}>
            Đặt lịch tư vấn
          </Link>
        </nav>
      ) : null}
    </header>
  )
}
