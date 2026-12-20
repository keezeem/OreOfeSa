'use client';

import { MessageDto } from '@/types';
import { Button } from '@nextui-org/react';
import React, { useEffect, useState } from 'react'
import MessageTableCell from './MessageTableCell';
import { useMessages } from '@/hooks/useMessages';
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';

type Props = {
    initialMessages: MessageDto[];
    nextCursor?: string;
}

export default function MessageTable({ initialMessages, nextCursor }: Props) {
    const { isOutbox, isDeleting, deleteMessage,
        selectRow, messages, loadMore, loadingMore, hasMore } = useMessages(initialMessages, nextCursor);

    // The store is filled in an effect, so show the server data until then to avoid an "empty" flash.
    const [ready, setReady] = useState(false);
    useEffect(() => {
        setReady(true);
    }, []);
    const visibleMessages = ready ? messages : initialMessages;

    if (visibleMessages.length === 0) {
        return (
            <div className='nm-empty'>
                <span className='nm-empty__icon'>
                    <HiOutlineChatBubbleLeftRight size={28} aria-hidden='true' />
                </span>
                <h2 className='nm-empty__title'>{isOutbox ? 'Nothing sent yet' : 'Your inbox is empty'}</h2>
                <p className='nm-empty__text'>
                    {isOutbox
                        ? 'Open a profile and say hello. Your sent messages will appear here.'
                        : 'When someone writes to you, the conversation will appear here.'}
                </p>
            </div>
        )
    }

    return (
        <div className='nm-inbox__list'>
            <ul className='nm-rows'>
                {visibleMessages.map(item => (
                    <MessageTableCell
                        key={item.id}
                        item={item}
                        isOutbox={isOutbox}
                        onOpen={() => selectRow(item.id)}
                        deleteMessage={deleteMessage}
                        isDeleting={isDeleting.loading && isDeleting.id === item.id}
                    />
                ))}
            </ul>
            <div className='nm-inbox__more'>
                <Button
                    variant='flat'
                    color='primary'
                    isLoading={loadingMore}
                    isDisabled={!hasMore}
                    onClick={loadMore}
                >
                    {hasMore ? 'Load older messages' : 'You have reached the beginning'}
                </Button>
            </div>
        </div>
    )
}
