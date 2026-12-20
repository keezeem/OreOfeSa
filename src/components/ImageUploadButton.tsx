
'use client';

import React from 'react';
import {
    CldUploadButton,
    CloudinaryUploadWidgetResults
} from 'next-cloudinary';
import { HiPhoto } from 'react-icons/hi2';

type Props = {
    onUploadImage: (result: CloudinaryUploadWidgetResults) => void;
};

export default function ImageUploadButton({ onUploadImage }: Props) {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

    if (!cloudName) {
        console.error('Missing NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME');
        return null;
    }

    return (
        <CldUploadButton
            uploadPreset="NEXT_MATCCH"
            signatureEndpoint="/api/sign-image"
            config={{
                cloud: {
                    cloudName
                }
            }}
            options={{
                maxFiles: 1,
                multiple: false,
                resourceType: 'image'
            }}
            onSuccess={onUploadImage}
            onError={(error) => {
                console.error('Cloudinary upload failed:', error);
            }}
            className="nm-upload"
        >
            <HiPhoto size={22} aria-hidden="true" />
            Add a photo
        </CldUploadButton>
    );
}