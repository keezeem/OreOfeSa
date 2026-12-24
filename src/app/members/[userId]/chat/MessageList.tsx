'use client';

import { MessageDto } from '@/types'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MessageBox from './MessageBox';
import { pusherClient } from '@/lib/pusher';
import { formatShortDateTime } from '@/lib/util';
import { dayLabel, splitStamp } from '@/lib/chat';
import useMessageStore from '@/hooks/useMessageStore';
import { HiOutlineChatBubbleOvalLeft } from 'react-icons/hi2';

type Props = {
    initialMessages: {messages: MessageDto[], readCount: number};
    currentUserId: string;
    chatId: string;
    peerName?: string;
}

export default function MessageList({initialMessages, currentUserId, chatId, peerName}: Props) {
    const setReadCount = useRef(false);
    const [messages, setMessages] = useState(initialMessages.messages);
    const initialCount = useRef(initialMessages.messages.length);
    const scrollerRef = useRef<HTMLDivElement>(null);
    const stickToBottom = useRef(true);
    const didInitialScroll = useRef(false);
    const {updateUnreadCount} = useMessageStore(state => ({
        updateUnreadCount: state.updateUnreadCount
    }));

    useEffect(() => {
        if (!setReadCount.current) {
            updateUnreadCount(-initialMessages.readCount);
            setReadCount.current = true;
        }
    }, [initialMessages.readCount, updateUnreadCount])

    const handleNewMessage = useCallback((message: MessageDto) => {
        setMessages(prevState => {
            if (prevState.some(existing => existing.id === message.id)) return prevState;
            return [...prevState, message]
        })
    }, [])

    const handleReadMessages = useCallback((messageIds: string[]) => {
        setMessages(prevState => prevState.map(message => messageIds.includes(message.id) 
            ? {...message, dateRead: formatShortDateTime(new Date())}
            : message
        ))
    }, []);

    useEffect(() => {
        const channel = pusherClient.subscribe(`private-${chatId}`);
        
        channel.bind('message:new', handleNewMessage);
        channel.bind('messages:read', handleReadMessages);

        return () => {
            channel.unsubscribe();
            channel.unbind('message:new', handleNewMessage);
            channel.unbind('messages:read', handleReadMessages);
        }
    }, [chatId, handleNewMessage, handleReadMessages]);

    const lastMessage = messages[messages.length - 1];
    const lastId = lastMessage?.id;
    const lastIsMine = lastMessage?.senderId === currentUserId;

    // Open at the newest message, then follow new ones, unless the reader scrolled up to read history.
    useEffect(() => {
        const el = scrollerRef.current;
        if (!el) return;

        if (!didInitialScroll.current) {
            el.scrollTop = el.scrollHeight;
            didInitialScroll.current = true;
            return;
        }

        if (stickToBottom.current || lastIsMine) {
            el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
        }
    }, [lastId, lastIsMine]);

    const onScroll = () => {
        const el = scrollerRef.current;
        if (!el) return;
        stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 160;
    }

    const lastOwnId = useMemo(() => {
        for (let i = messages.length - 1; i >= 0; i--) {
            if (messages[i].senderId === currentUserId) return messages[i].id;
        }
        return null;
    }, [messages, currentUserId]);

    const rows = useMemo(() => {
        return messages.map((message, index) => {
            const day = splitStamp(message.created).date;
            const previous = messages[index - 1];
            const next = messages[index + 1];
            const previousDay = previous ? splitStamp(previous.created).date : null;
            const nextDay = next ? splitStamp(next.created).date : null;

            const startsDay = day !== previousDay;
            const startsGroup = startsDay || previous?.senderId !== message.senderId;
            const endsGroup = !next || nextDay !== day || next.senderId !== message.senderId;

            return { message, day, startsDay, startsGroup, endsGroup, index };
        });
    }, [messages]);

    return (
        <div
            ref={scrollerRef}
            onScroll={onScroll}
            className='nm-thread'
            role='log'
            aria-live='polite'
            aria-label='Conversation'
        >
            {messages.length === 0 ? (
                <div className='nm-thread__empty'>
                    <span className='nm-thread__empty-icon'>
                        <HiOutlineChatBubbleOvalLeft size={28} aria-hidden='true' />
                    </span>
                    <p className='nm-thread__empty-title'>
                        {peerName ? `Say hello to ${peerName.split(' ')[0]}` : 'Say hello'}
                    </p>
                    <p className='nm-thread__empty-text'>
                        Messages show up instantly, and you will see when yours has been read.
                    </p>
                </div>
            ) : (
                rows.map(({ message, day, startsDay, startsGroup, endsGroup, index }) => (
                    <React.Fragment key={message.id}>
                        {startsDay && (
                            <div className='nm-day'><span>{dayLabel(day)}</span></div>
                        )}
                        <MessageBox
                            message={message}
                            currentUserId={currentUserId}
                            startsGroup={startsGroup}
                            endsGroup={endsGroup}
                            showSeen={message.id === lastOwnId}
                            isNew={index >= initialCount.current}
                        />
                    </React.Fragment>
                ))
            )}
        </div>
    )
}
