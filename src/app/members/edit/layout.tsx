import { getMemberByUserId } from '@/app/actions/memberActions'
import React, { ReactNode } from 'react'
import MemberSidebar from '../MemberSidebar';
import { notFound } from 'next/navigation';
import { getAuthUserId } from '@/app/actions/authActions';

export default async function Layout({ children }:{ children: ReactNode}) {
    const userId = await getAuthUserId();

    const member = await getMemberByUserId(userId);
    if (!member) return notFound();

    const basePath = `/members/edit`

    const navLinks = [
        {name: 'Edit profile', href: `${basePath}`},
        {name: 'My photos', href: `${basePath}/photos`}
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
