import { getAuthUserId } from '@/app/actions/authActions'
import { getMemberByUserId, getMemberPhotosByUserId } from '@/app/actions/memberActions';
import CardInnerWrapper from '@/components/CardInnerWrapper';
import React from 'react'
import MemberPhotoUpload from './MemberPhotoUpload';
import MemberPhotos from '@/components/MemberPhotos';

export const metadata = {
    title: 'My photos',
};

export default async function PhotosPage() {
    const userId = await getAuthUserId();
    const member = await getMemberByUserId(userId);
    const photos = await getMemberPhotosByUserId(userId);

    return (
        <CardInnerWrapper
            header={
                <div className='nm-panel__row'>
                    <h2 className='nm-panel__title'>My photos</h2>
                    <MemberPhotoUpload />
                </div>
            }
            body={<MemberPhotos photos={photos} editing={true} mainImageUrl={member?.image} />}
        />
    )
}
