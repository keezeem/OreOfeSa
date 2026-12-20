import CardInnerWrapper from '@/components/CardInnerWrapper'
import React from 'react'
import ChatForm from './ChatForm'
import { getMessageThread } from '@/app/actions/messageActions'
import { getAuthUserId } from '@/app/actions/authActions';
import { getMemberByUserId } from '@/app/actions/memberActions';
import MessageList from './MessageList';
import { createChatId, transformImageUrl } from '@/lib/util';
import PresenceAvatar from '@/components/PresenceAvatar';
import PresenceStatus from '@/components/PresenceStatus';

export const metadata = {
    title: 'Chat',
};

export default async function ChatPage({params}: {params: {userId: string}}) {
    const userId = await getAuthUserId();
    const [messages, member] = await Promise.all([
        getMessageThread(params.userId),
        getMemberByUserId(params.userId)
    ]);
    const chatId = createChatId(userId, params.userId);

    return (
        <CardInnerWrapper 
            variant='chat'
            header={
                <div className='nm-chat__head'>
                    <PresenceAvatar
                        userId={params.userId}
                        src={transformImageUrl(member?.image) || '/images/user.png'}
                    />
                    <div className='nm-chat__who'>
                        <h2 className='nm-chat__name'>{member?.name ?? 'Conversation'}</h2>
                        <PresenceStatus userId={params.userId} />
                    </div>
                </div>
            }
            body={
                <MessageList
                    initialMessages={messages}
                    currentUserId={userId}
                    chatId={chatId}
                    peerName={member?.name}
                />
            }
            footer={<ChatForm showIcebreakers={messages.messages.length === 0} />}
        />
    )
}
