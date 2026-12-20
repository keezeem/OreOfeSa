'use client';

import { deleteImage, setMainImage } from '@/app/actions/userActions';
import { Photo } from '@prisma/client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import DeleteButton from './DeleteButton';
import MemberImage from './MemberImage';
import StarButton from './StarButton';
import AppModal from './AppModal';
import { toast } from 'react-toastify';

type Props = {
    photos: Photo[] | null;
    editing?: boolean;
    mainImageUrl?: string | null;
}

export default function MemberPhotos({ photos, editing, mainImageUrl }: Props) {
    const router = useRouter();
    const [photoToDelete, setPhotoToDelete] = useState<Photo | null>(null);
    const [loading, setLoading] = useState({
        type: '',
        isLoading: false,
        id: ''
    })

    const onSetMain = async (photo: Photo) => {
        if (photo.url === mainImageUrl) return null;
        setLoading({ isLoading: true, id: photo.id, type: 'main' });
        try {
            await setMainImage(photo);
            router.refresh();
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading({ isLoading: false, id: '', type: '' })
        }

    }

    const onDelete = async (photo: Photo) => {
        if (photo.url === mainImageUrl) return null;
        setLoading({ isLoading: true, id: photo.id, type: 'delete' });
        try {
            await deleteImage(photo);
            router.refresh();
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setLoading({ isLoading: false, id: '', type: '' })
        }
    }

    const confirmDelete = async () => {
        const photo = photoToDelete;
        setPhotoToDelete(null);
        if (photo) await onDelete(photo);
    }

    if (!photos || photos.length === 0) {
        return (
            <p className='nm-muted'>
                {editing ? 'You have not added any photos yet. Add one to show up in Discover.' : 'No photos to show yet.'}
            </p>
        )
    }

    return (
        <>
            {editing && (
                <p className='nm-hint'>
                    Tap the star to choose your main photo. New photos are shown to other members once a moderator approves them.
                </p>
            )}
            <ul className='nm-photos'>
                {photos.map(photo => {
                    const isMain = photo.url === mainImageUrl;
                    return (
                        <li key={photo.id} className='nm-photo'>
                            <MemberImage photo={photo} />
                            {editing && (
                                <>
                                    <button
                                        type='button'
                                        className='nm-photo__btn nm-photo__btn--star'
                                        onClick={() => onSetMain(photo)}
                                        aria-pressed={isMain}
                                        aria-label={isMain ? 'Main photo' : 'Make this your main photo'}
                                    >
                                        <StarButton
                                            selected={isMain}
                                            loading={
                                                loading.isLoading
                                                && loading.type === 'main'
                                                && loading.id === photo.id
                                            }
                                        />
                                    </button>
                                    <button
                                        type='button'
                                        className='nm-photo__btn nm-photo__btn--delete'
                                        onClick={() => setPhotoToDelete(photo)}
                                        disabled={isMain}
                                        aria-label={isMain ? 'Your main photo cannot be deleted' : 'Delete this photo'}
                                    >
                                        <DeleteButton loading={
                                            loading.isLoading
                                            && loading.type === 'delete'
                                            && loading.id === photo.id
                                        } />
                                    </button>
                                </>
                            )}
                        </li>
                    )
                })}
            </ul>

            <AppModal
                isOpen={!!photoToDelete}
                onClose={() => setPhotoToDelete(null)}
                header='Delete this photo?'
                body={<p>This cannot be undone.</p>}
                footerButtons={[
                    { color: 'default', variant: 'flat', onClick: () => setPhotoToDelete(null), children: 'Keep photo' },
                    { color: 'danger', onClick: confirmDelete, children: 'Delete' },
                ]}
            />
        </>
    )
}
