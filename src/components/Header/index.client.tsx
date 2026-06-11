'use client'
import { Cart } from '@/components/Cart'
import { OpenCartButton } from '@/components/Cart/OpenCart'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { Suspense, useEffect, useRef, useState } from 'react'
import type { Header } from 'src/payload-types'
import { MobileMenu } from './MobileMenu'

import { LogoIcon } from '@/components/icons/logo'
import { useAuth } from '@/providers/Auth'
import { cn } from '@/utilities/cn'
import { usePathname } from 'next/navigation'

type Props = {
  header: Header
}

export function HeaderClient({ header }: Props) {
  // 1. KHÔI PHỤC LẠI MENU ĐỘNG TỪ PAYLOAD ADMIN
  const menu = header.navItems || []
  const pathname = usePathname()
  // const { user } = useAuth()
  const { user, logout } = useAuth()

  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const staticMenu = [
    {
      id: 'static-shop',
      link: { type: 'custom', url: '/shop', label: 'PRODUCT' }
    },
    {
      id: 'static-about',
      link: { type: 'custom', url: '/about', label: 'ABOUT US' }
    }
  ] as any[]

  return (
    <div className="relative z-20 border-b">
      <nav className="flex items-center md:items-end justify-between container pt-2">
        <div className="block flex-none md:hidden">
          <Suspense fallback={null}>
            {/* Mobile cũng tự động nhận menu động */}
            <MobileMenu menu={menu} />
          </Suspense>
        </div>

        <div className="flex w-full items-end justify-between">
          <div className="flex w-full items-end gap-6 md:w-1/3">
            <Link className="flex w-full items-center justify-center pt-4 pb-4 md:w-auto" href="/">
              <LogoIcon className="w-6 h-auto" />
            </Link>

            {/* 2. KHÔI PHỤC VÒNG LẶP MAP() ĐỂ TỰ ĐỘNG HIỂN THỊ NAV ITEMS */}
            {menu.length ? (
              <ul className="hidden gap-4 text-sm md:flex md:items-center">
                {menu.map((item) => (
                  <li key={item.id}>
                    <CMSLink
                      {...item.link}
                      size={'clear'}
                      className={cn('relative navLink', {
                        active:
                          item.link.url && item.link.url !== '/'
                            ? pathname.includes(item.link.url)
                            : pathname === item.link.url,
                      })}
                      appearance="nav"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* KHU VỰC TÊN USER VÀ GIỎ HÀNG (GIỮ NGUYÊN CSS PHẲNG NẰM NGANG) */}
          <div className="flex justify-end md:w-1/3 gap-6 items-baseline select-none">
            {user ? (
              <div className="relative inline-block text-left" ref={dropdownRef}>
                {/* Nút bấm kích hoạt mở bộ chọn selector */}
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="text-xs tracking-widest uppercase text-neutral-400 hover:text-white transition-colors whitespace-nowrap flex items-center gap-1 focus:outline-none cursor-pointer"
                >
                  Hi, <span className="font-semibold text-neutral-200">{user.name || user.email?.split('@')[0]}</span>
                  {/* Mũi tên nhỏ chỉ hướng mở menu */}
                  <svg
                    className={cn("w-3 h-3 transition-transform text-neutral-400", dropdownOpen && "rotate-180")}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Khung chứa các lựa chọn khi mở ra */}
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-36 bg-neutral-950 border border-neutral-800 rounded shadow-2xl py-1 z-30 origin-top-right">
                    <Link
                      href="/account"
                      onClick={() => setDropdownOpen(false)}
                      className="block w-full text-left px-4 py-2 text-xs tracking-wider uppercase text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
                    >
                      Account
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setDropdownOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-xs tracking-wider uppercase text-red-400 hover:bg-neutral-900 hover:text-red-300 transition-colors focus:outline-none cursor-pointer border-t border-neutral-900/50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="text-xs tracking-widest uppercase text-neutral-400 hover:text-white transition-colors"
              >
                Log In
              </Link>
            )}

            {/* GIỎ HÀNG */}
            <Suspense fallback={<OpenCartButton />}>
              <Cart />
            </Suspense>
          </div>

        </div>
      </nav>
    </div>
  )
}