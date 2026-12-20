"use client"
import { MessageDto } from '@/types'
import NotificationToast from './NotificationToast';

type Props = {
    message: MessageDto
}

export default function NewMessageToast({message}: Props) {
  return (
    <NotificationToast
        image={message.senderImage}
        href={`/members/${message.senderId}/chat`}
        title={`${message.senderName} sent you a message`}
        subtitle='Tap to reply'
    />
  )
}
