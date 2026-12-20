'use client';

import { Photo } from '@prisma/client'
import { CldImage } from 'next-cloudinary';
import React from 'react'
import { Button, useDisclosure } from '@nextui-org/react';
import clsx from 'clsx';
import { useRole } from '@/hooks/useRole';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { approvePhoto, rejectPhoto } from '@/app/actions/adminActions';
import AppModal from './AppModal';

type Props = {
    photo: Photo | null;
}

export default function MemberImage({ photo }: Props) {
    const role = useRole();
    const router = useRouter();
    const { isOpen, onOpen, onClose } = useDisclosure();

    if (!photo) return null;

    const awaitingApproval = !photo.isApproved && role !== 'ADMIN';

    const approve = async (photoId: string) => {
        try {
            await approvePhoto(photoId);
            router.refresh();
        } catch (error: any) {
            toast.error(error.message);
        }
    }

    const reject = async (photo: Photo) => {
        try {
            await rejectPhoto(photo);
            router.refresh();
        } catch (error: any) {
            toast.error(error.message);
        }
    }

    return (
        <div className='nm-photo__inner'>
            <button
                type='button'
                className={clsx('nm-photo__open', { 'nm-photo__open--dim': awaitingApproval })}
                onClick={onOpen}
                aria-label='View photo larger'
            >
                {photo?.publicId ? (
                    <CldImage
                        alt='Photo of member'
                        src={photo.publicId}
                        width={300}
                        height={300}
                        crop='fill'
                        gravity='faces'
                        className='nm-photo__img'
                        priority
                    />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        className='nm-photo__img'
                        src={photo?.url || '/images/user.png'}
                        alt='Photo of member'
                        width={300}
                        height={300}
                    />
                )}
            </button>

            {awaitingApproval && (
                <span className='nm-photo__badge'>Awaiting approval</span>
            )}

            {role === 'ADMIN' && (
                <div className='nm-photo__admin'>
                    <Button
                        onClick={() => approve(photo.id)}
                        color='success'
                        variant='flat'
                        fullWidth
                        aria-label='Approve photo'
                    >
                        <HiOutlineCheck size={20} aria-hidden='true' />
                    </Button>
                    <Button
                        onClick={() => reject(photo)}
                        color='danger'
                        variant='flat'
                        fullWidth
                        aria-label='Reject photo'
                    >
                        <HiOutlineXMark size={20} aria-hidden='true' />
                    </Button>
                </div>
            )}

            <AppModal
                imageModal={true}
                isOpen={isOpen}
                onClose={onClose}
                body={
                    <>
                        {photo?.publicId ? (
                            <CldImage
                                alt='Photo of member'
                                src={photo.publicId}
                                width={750}
                                height={750}
                                className='nm-photo__zoom'
                                priority
                            />
                        ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                className='nm-photo__zoom'
                                src={photo?.url || '/images/user.png'}
                                alt='Photo of member'
                                width={750}
                                height={750}
                            />
                        )}
                    </>
                }
            />
        </div>
    )
}
