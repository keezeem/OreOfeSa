'use client';

import useMessageStore from '@/hooks/useMessageStore';
import clsx from 'clsx';
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'
import {
    HiChatBubbleLeftRight, HiHeart, HiOutlineChatBubbleLeftRight, HiOutlineHeart,
    HiOutlineShieldCheck, HiOutlineSparkles, HiShieldCheck, HiSparkles
} from 'react-icons/hi2';
import { IconType } from 'react-icons/lib';

// Icons are chosen by key because a server component cannot pass component functions to a client component.
export type NavIcon = 'matches' | 'lists' | 'messages' | 'moderation';

type Props = {
    href: string;
    label: string;
    icon: NavIcon;
    variant?: 'top' | 'tab';
}

const icons: Record<NavIcon, { idle: IconType; active: IconType }> = {
    matches: { idle: HiOutlineSparkles, active: HiSparkles },
    lists: { idle: HiOutlineHeart, active: HiHeart },
    messages: { idle: HiOutlineChatBubbleLeftRight, active: HiChatBubbleLeftRight },
    moderation: { idle: HiOutlineShieldCheck, active: HiShieldCheck },
}

function isLinkActive(pathname: string, href: string) {
    const isChat = /^\/members\/[^/]+\/chat\/?$/.test(pathname);

    // A conversation belongs to Messages, not Discover.
    if (href === '/messages') return pathname.startsWith('/messages') || isChat;
    if (href === '/members') {
        return !isChat && (pathname === '/members'
            || (pathname.startsWith('/members/') && !pathname.startsWith('/members/edit')));
    }
    return pathname === href || pathname.startsWith(`${href}/`);
}

export default function NavLink({ href, label, icon, variant = 'top' }: Props) {
    const pathname = usePathname();
    const { unreadCount } = useMessageStore(state => ({
        unreadCount: state.unreadCount
    }))

    const active = isLinkActive(pathname, href);
    const Icon = active ? icons[icon].active : icons[icon].idle;
    const showBadge = icon === 'messages' && unreadCount > 0;

    return (
        <Link
            href={href}
            className={clsx('nm-nav__link', { 'nm-nav__link--tab': variant === 'tab' })}
            aria-current={active ? 'page' : undefined}
        >
            <span className='nm-nav__icon'>
                <Icon size={variant === 'tab' ? 24 : 20} aria-hidden='true' />
                {showBadge && (
                    <span className='nm-nav__badge'>
                        {unreadCount > 99 ? '99+' : unreadCount}
                        <span className='sr-only'> unread messages</span>
                    </span>
                )}
            </span>
            <span className='nm-nav__label'>{label}</span>
        </Link>
    )
}
