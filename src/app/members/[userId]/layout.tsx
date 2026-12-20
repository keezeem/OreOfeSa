import { getMemberByUserId } from '@/app/actions/memberActions'
import React, { ReactNode } from 'react'
import MemberSidebar from '../MemberSidebar';
import { notFound } from 'next/navigation';

export default async function Layout({ children, params }:
    { children: ReactNode, params: { userId: string } }) {

    const member = await getMemberByUserId(params.userId);
    if (!member) return notFound();

    const basePath = `/members/${member.userId}`

    const navLinks = [
        {name: 'Profile', href: `${basePath}`},
        {name: 'Photos', href: `${basePath}/photos`},
        {name: 'Chat', href: `${basePath}/chat`}
    ]

    return (
        <div className='nm-profile'>
            <MemberSidebar member={member} navLinks={navLinks} />
            <div className='nm-profile__content'>
                {children}
            </div>
        </div>
    )
}
