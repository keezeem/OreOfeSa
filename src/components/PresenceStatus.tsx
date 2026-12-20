'use client';

import usePresenceStore from '@/hooks/usePresenceStore';
import React from 'react'

type Props = {
    userId: string;
}

// Plain-text "Online now" / "Offline" line, kept in sync with the presence channel.
export default function PresenceStatus({ userId }: Props) {
    const isOnline = usePresenceStore(state => state.members.indexOf(userId) !== -1);

    return (
        <span className='nm-status' data-online={isOnline}>
            <span className='nm-status__dot' aria-hidden='true' />
            {isOnline ? 'Online now' : 'Offline'}
        </span>
    )
}
