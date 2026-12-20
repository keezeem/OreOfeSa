'use client';

import { Spinner, Tab, Tabs } from '@nextui-org/react';
import { Member } from '@prisma/client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useTransition } from 'react'
import { Key } from 'react';
import MemberCard from '../members/MemberCard';
import EmptyState from '@/components/EmptyState';

type Props = {
    members: Member[];
    likeIds: string[];
}

const tabs = [
    { id: 'source', label: 'People I liked', empty: 'You have not liked anyone yet', emptyText: 'Head to Discover and tap the heart on anyone who catches your eye.' },
    { id: 'target', label: 'Liked me', empty: 'No one has liked you yet', emptyText: 'A complete profile with a clear main photo helps people find you.' },
    { id: 'mutual', label: 'Mutual', empty: 'No mutual likes yet', emptyText: 'When you and someone else like each other, they will show up here.' },
]

export default function ListsTab({ members, likeIds }: Props) {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    // With no ?type= in the URL the page shows "People I liked", so the tab and content agree.
    const currentType = tabs.some(tab => tab.id === searchParams.get('type'))
        ? (searchParams.get('type') as string)
        : 'source';
    const currentTab = tabs.find(tab => tab.id === currentType) ?? tabs[0];

    function handleTabChange(key: Key) {
        startTransition(() => {
            const params = new URLSearchParams(searchParams);
            params.set('type', key.toString());
            router.replace(`${pathname}?${params.toString()}`);
        })
    }

    return (
        <div className='nm-lists'>
            <div className='nm-lists__bar'>
                <h1 className='nm-page-title'>Likes</h1>
                <div className='nm-lists__tabs'>
                    <Tabs
                        aria-label='Like lists'
                        color='primary'
                        radius='full'
                        selectedKey={currentType}
                        onSelectionChange={(key) => handleTabChange(key)}
                    >
                        {tabs.map((item) => (
                            <Tab key={item.id} title={item.label} />
                        ))}
                    </Tabs>
                    {isPending && <Spinner color='primary' size='sm' aria-label='Loading' />}
                </div>
            </div>

            {members.length > 0 ? (
                <div className='nm-grid'>
                    {members.map(member => (
                        <MemberCard key={member.id} member={member} likeIds={likeIds} />
                    ))}
                </div>
            ) : (
                <EmptyState title={currentTab.empty} text={currentTab.emptyText} />
            )}
        </div>
    )
}
