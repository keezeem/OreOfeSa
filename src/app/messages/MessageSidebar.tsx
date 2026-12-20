'use client';

import useMessageStore from '@/hooks/useMessageStore';
import clsx from 'clsx';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react'
import { HiOutlineInbox, HiOutlinePaperAirplane } from 'react-icons/hi2';

export default function MessageSidebar() {
    const {unreadCount} = useMessageStore(state => ({
        unreadCount: state.unreadCount
    }))
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();
    const [selected, setSelected] = useState<string>(searchParams.get('container') || 'inbox');

    const items = [
        {key: 'inbox', label: 'Inbox', icon: HiOutlineInbox, chip: true},
        {key: 'outbox', label: 'Sent', icon: HiOutlinePaperAirplane, chip: false},
    ]

    const handleSelect = (key: string) => {
        setSelected(key);
        const params = new URLSearchParams();
        params.set('container', key);
        router.replace(`${pathname}?${params}`)
    }

    return (
        <div className='nm-seg' role='tablist' aria-label='Message folders'>
            {items.map(({key, icon: Icon, label, chip}) => (
                <button
                    key={key}
                    type='button'
                    role='tab'
                    aria-selected={selected === key}
                    className={clsx('nm-seg__item', { 'is-selected': selected === key })}
                    onClick={() => handleSelect(key)}
                > 
                    <Icon size={20} aria-hidden='true' />
                    <span>{label}</span>
                    {chip && unreadCount > 0 && (
                        <span className='nm-seg__count'>
                            {unreadCount > 99 ? '99+' : unreadCount}
                            <span className='sr-only'> unread</span>
                        </span>
                    )}
                </button>
            ))}
        </div>
    )
}
