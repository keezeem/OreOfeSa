import Link from 'next/link';
import React from 'react'
import { transformImageUrl } from '@/lib/util';
import { MessageDto } from '@/types';
import { toast } from 'react-toastify';

type Props = {
    image?: string | null;
    href: string;
    title: string;
    subtitle?: string; 
}

export default function NotificationToast({image, href, title, subtitle}: Props) {
  return (
    <Link href={href} className='nm-notice'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
            className='nm-notice__img'
            src={transformImageUrl(image) || '/images/user.png'}
            alt=''
            width={44}
            height={44}
        />
        <span className='nm-notice__text'>
            <strong>{title}</strong>
            <small>{subtitle || 'Tap to open'}</small>
        </span>
    </Link>
  )
}

export const newMessageToast = (message: MessageDto) => {
    toast(
        <NotificationToast 
            image={message.senderImage}
            href={`/members/${message.senderId}/chat`}
            title={`${message.senderName} sent you a message`}
            subtitle='Tap to reply'
        />
    )
}

export const newLikeToast = (name: string, image: string | null, userId: string) => {
    toast(
        <NotificationToast 
            image={image}
            href={`/members/${userId}`}
            title={`${name} liked you`}
            subtitle='Tap to see their profile'
        />
    )
}
