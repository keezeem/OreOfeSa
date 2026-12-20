import { getMemberPhotosByUserId } from '@/app/actions/memberActions'
import CardInnerWrapper from '@/components/CardInnerWrapper';
import MemberPhotos from '@/components/MemberPhotos';
import React from 'react'

export const metadata = {
    title: 'Photos',
};

export default async function PhotosPage({ params }: { params: { userId: string } }) {
    const photos = await getMemberPhotosByUserId(params.userId);
    return (
        <CardInnerWrapper
            header='Photos'
            body={<MemberPhotos photos={photos} />}
        />
    )
}
