'use client';

import PresenceDot from '@/components/PresenceDot';
import { calculateAge, transformImageUrl } from '@/lib/util'
import { Button } from '@nextui-org/react'
import { Member } from '@prisma/client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { HiOutlineArrowLeft, HiOutlineMapPin } from 'react-icons/hi2';

type Props = {
    member: Member
    navLinks: { name: string, href: string }[]
}

export default function MemberSidebar({ member, navLinks }: Props) {
    const pathname = usePathname();

    return (
        <aside className='nm-aside'>
            <div className='nm-aside__card'>
                <div className='nm-aside__photo'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={transformImageUrl(member.image) || '/images/user.png'}
                        alt={`${member.name}'s main photo`}
                        width={300}
                        height={300}
                    />
                    <div className='nm-aside__presence'>
                        <PresenceDot member={member} label='Online now' />
                    </div>
                </div>
                <div className='nm-aside__who'>
                    <h1 className='nm-aside__name'>
                        {member.name}, {calculateAge(member.dateOfBirth)}
                    </h1>
                    <p className='nm-aside__place'>
                        <HiOutlineMapPin size={16} aria-hidden='true' />
                        {member.city}, {member.country}
                    </p>
                </div>
            </div>

            <nav className='nm-subnav' aria-label='Profile sections'>
                {navLinks.map(link => (
                    <Link
                        href={link.href}
                        key={link.name}
                        className='nm-subnav__link'
                        aria-current={pathname === link.href ? 'page' : undefined}
                    >
                        {link.name}
                    </Link>
                ))}
            </nav>

            <Button
                as={Link}
                href='/members'
                variant='light'
                className='nm-aside__back'
                startContent={<HiOutlineArrowLeft size={18} aria-hidden='true' />}
            >
                Back to Discover
            </Button>
        </aside>
    )
}
