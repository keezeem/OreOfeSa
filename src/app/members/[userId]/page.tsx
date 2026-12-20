import { getMemberByUserId } from '@/app/actions/memberActions'
import { getAuthUserId } from '@/app/actions/authActions';
import CardInnerWrapper from '@/components/CardInnerWrapper';
import { Button } from '@nextui-org/react';
import { format, formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react'
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';

export default async function MemberDetailedPage({ params }: { params: { userId: string } }) {
    const member = await getMemberByUserId(params.userId);

    if (!member) return notFound();

    const currentUserId = await getAuthUserId();
    const isOwnProfile = currentUserId === member.userId;
    const firstName = member.name.split(' ')[0];

    return (
        <CardInnerWrapper 
            header={`About ${firstName}`}
            body={
                <div className='nm-about'>
                    <p className='nm-about__text'>{member.description}</p>

                    <dl className='nm-facts'>
                        <div className='nm-facts__item'>
                            <dt>Lives in</dt>
                            <dd>{member.city}, {member.country}</dd>
                        </div>
                        <div className='nm-facts__item'>
                            <dt>Last active</dt>
                            <dd>{formatDistanceToNow(member.updated, { addSuffix: true })}</dd>
                        </div>
                        <div className='nm-facts__item'>
                            <dt>Member since</dt>
                            <dd>{format(member.created, 'MMMM yyyy')}</dd>
                        </div>
                    </dl>

                    {!isOwnProfile && (
                        <Button
                            as={Link}
                            href={`/members/${member.userId}/chat`}
                            color='primary'
                            radius='full'
                            size='lg'
                            className='nm-about__cta'
                            startContent={<HiOutlineChatBubbleLeftRight size={20} aria-hidden='true' />}
                        >
                            Message {firstName}
                        </Button>
                    )}
                </div>
            }
        />
    )
}
