import { Button } from '@nextui-org/react'
import Link from 'next/link'
import React from 'react'
import NavLink, { NavIcon } from './NavLink'
import { auth } from '@/auth'
import UserMenu from './UserMenu'
import { getUserInfoForNav } from '@/app/actions/userActions'
import FiltersWrapper from './FiltersWrapper'
import Brand from '../Brand'
import ThemeToggle from '../ThemeToggle'

type NavItem = {
    href: string;
    label: string;
    icon: NavIcon;
}

export default async function TopNav() {
    const session = await auth();
    const userInfo = session?.user && await getUserInfoForNav();

    const memberLinks: NavItem[] = [
        { href: '/members', label: 'Discover', icon: 'matches' },
        { href: '/lists', label: 'Likes', icon: 'lists' },
        { href: '/messages', label: 'Messages', icon: 'messages' }
    ]

    const adminLinks: NavItem[] = [
        { href: '/admin/moderation', label: 'Photo moderation', icon: 'moderation' }
    ]

    const links = session?.user.role === 'ADMIN' ? adminLinks : memberLinks;

    return (
        <>
            <header className='nm-header'>
                <div className='nm-header__inner'>
                    <Link href='/' className='nm-brand' aria-label='OreOfeSa home'>
                        <Brand />
                    </Link>

                    {session && (
                        <nav className='nm-nav' aria-label='Main'>
                            {links.map(item => (
                                <NavLink key={item.href} {...item} />
                            ))}
                        </nav>
                    )}

                    <div className='nm-actions'>
                        <ThemeToggle />
                        {userInfo ? (
                            <UserMenu userInfo={userInfo} />
                        ) : (
                            <>
                                <Button as={Link} href='/login' variant='light' radius='full'>
                                    Log in
                                </Button>
                                <Button as={Link} href='/register' color='primary' radius='full'>
                                    Join free
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <FiltersWrapper />

            {session && (
                <nav className='nm-tabbar' aria-label='Main'>
                    {links.map(item => (
                        <NavLink key={item.href} {...item} variant='tab' />
                    ))}
                </nav>
            )}
        </>
    )
}
