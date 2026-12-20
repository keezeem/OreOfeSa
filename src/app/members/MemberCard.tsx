'use client';

import LikeButton from '@/components/LikeButton'
import PresenceDot from '@/components/PresenceDot';
import { calculateAge, transformImageUrl } from '@/lib/util'
import { Member } from '@prisma/client'
import Link from 'next/link'
import React from 'react'
import { HiOutlineMapPin } from 'react-icons/hi2';

type Props = {
    member: Member
    likeIds: string[]
}

export default function MemberCard({ member, likeIds }: Props) {
    const hasLiked = likeIds.includes(member.userId);

    return (
        <article className='nm-card'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                className='nm-card__media'
                src={transformImageUrl(member.image) || '/images/user.png'}
                alt=''
                width={300}
                height={375}
                loading='lazy'
                decoding='async'
            />
            <div className='nm-card__shade' aria-hidden='true' />

            <div className='nm-card__presence'>
                <PresenceDot member={member} />
            </div>
            <div className='nm-card__like'>
                <LikeButton targetId={member.userId} hasLiked={hasLiked} />
            </div>

            <div className='nm-card__info'>
                <h3 className='nm-card__name'>
                    <Link href={`/members/${member.userId}`} className='nm-card__link'>
                        {member.name}, {calculateAge(member.dateOfBirth)}
                    </Link>
                </h3>
                <p className='nm-card__city'>
                    <HiOutlineMapPin size={15} aria-hidden='true' />
                    {member.city}
                </p>
            </div>
        </article>
    )
}
