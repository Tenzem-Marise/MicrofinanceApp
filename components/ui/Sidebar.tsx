'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { sidebarLinks } from '@/constants'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'

const Sidebar = ({ user }: SiderbarProps) => {
    const pathname = usePathname();
  return (
    <section className='sidebar'>
      <nav className='flex flex-col gap-4'>
        <Link href="/" className='mb-12 flex
        cursor-pointer  
        items-center gap-2'>
          <Image 
            src="/icons/logo.svg"
            width={32}
            height={32}
            alt="Pocketgrow logo"
            className="size-[24px]
             max-xl:size-14"
          />
          <h1 className='sidebar-logo'>POCKETGROW</h1>
        </Link>

       {sidebarLinks.map((item) => {
  const isActive = pathname === item.route || 
                   pathname.startsWith(`${item.route}/`);

  return (
    <Link
      href={item.route}
      key={item.label}
      className={cn('sidebar-link', {
        'bg-bank-gradient text-white': isActive,
        'text-gray-600 hover:bg-gray-100': !isActive
      })}
    >
      {/* Icon - Remove the div wrapper, just use Image directly */}
      <Image 
        src={item.imgURL}
        width={24}
        height={24}
        alt={item.label}
        className={cn({
          'brightness-0 invert': isActive // This makes icon white when active
        })}
      />
      
      <span className={cn('sidebar-label', {
        'text-white': isActive,
        'text-gray-700': !isActive
      })}>
        {item.label}
      </span>
    </Link>
  );
})}
    USER
      </nav>

      FOOTER
    </section>
  )
}

export default Sidebar