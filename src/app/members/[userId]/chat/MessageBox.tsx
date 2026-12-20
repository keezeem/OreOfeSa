'use client';

import { MessageDto } from '@/types'
import React from 'react'
import clsx from 'clsx';
import { transformImageUrl } from '@/lib/util';
import { safeTimeAgo, splitStamp } from '@/lib/chat';
import PresenceAvatar from '@/components/PresenceAvatar';

type Props = {
    message: MessageDto;
    currentUserId: string;
    startsGroup: boolean;
    endsGroup: boolean;
    showSeen: boolean;
    isNew: boolean;
}

export default function MessageBox({ message, currentUserId, startsGroup, endsGroup, showSeen, isNew }: Props) {
    const isCurrentUserSender = message.senderId === currentUserId;
    const { time } = splitStamp(message.created);

    let seenText: string | null = null;
    if (isCurrentUserSender && showSeen && message.dateRead) {
        const ago = safeTimeAgo(message.dateRead);
        seenText = ago ? `Seen ${ago}` : 'Seen';
    }

    return (
        <div
            className={clsx('nm-msg', {
                'nm-msg--mine': isCurrentUserSender,
                'nm-msg--start': startsGroup,
                'nm-msg--end': endsGroup
            })}
            data-new={isNew || undefined}
        >
            {!isCurrentUserSender && (
                <span className='nm-msg__avatar'>
                    {endsGroup && (
                        <PresenceAvatar
                            size='sm'
                            src={transformImageUrl(message.senderImage) || '/images/user.png'}
                            userId={message.senderId}
                        />
                    )}
                </span>
            )}
            <div className='nm-msg__stack'>
                <p className='nm-bubble'>{message.text}</p>
                {endsGroup && (
                    <span className='nm-msg__meta'>
                        {time}
                        {seenText && <> · {seenText}</>}
                    </span>
                )}
            </div>
        </div>
    )
}
