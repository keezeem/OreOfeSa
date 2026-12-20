import React from 'react'
import MessageSidebar from './MessageSidebar'
import { getMessagesByContainer } from '../actions/messageActions'
import MessageTable from './MessageTable';

export const metadata = {
  title: 'Messages',
};

export default async function MessagesPage({searchParams}: {searchParams: {container: string}}) {
  const {messages, nextCursor} = await getMessagesByContainer(searchParams.container);

  return (
    <div className='nm-inbox'>
      <div className='nm-inbox__bar'>
        <h1 className='nm-page-title'>Messages</h1>
        <MessageSidebar />
      </div>
      <MessageTable initialMessages={messages} nextCursor={nextCursor} />
    </div>
  )
}
