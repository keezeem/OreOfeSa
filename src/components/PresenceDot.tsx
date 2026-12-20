'use client';

import usePresenceStore from '@/hooks/usePresenceStore';
import { Member } from '@prisma/client'
import React from 'react'

type Props = {
    member: Member;
    label?: string;
}

export default function PresenceDot({ member, label = 'Online' }: Props) {
    const {members} = usePresenceStore(state => ({
        members: state.members
    }))

    const isOnline = members.indexOf(member.userId) !== -1;

    if (!isOnline) return null;

    return (
        <span className='nm-presence'>
            <span className='nm-presence__dot' aria-hidden='true' />
            {label}
        </span>
    )
}
