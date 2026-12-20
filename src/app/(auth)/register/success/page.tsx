'use client';

import CardWrapper from '@/components/CardWrapper';
import { useRouter } from 'next/navigation';
import { FaCheckCircle } from 'react-icons/fa';

export default function RegisterSuccessPage() {
    const router = useRouter();

    return (
        <CardWrapper 
            headerText='You are in!'
            subHeaderText='Your account is ready. Log in to start meeting people.'
            action={() => router.push('/login')}
            actionLabel='Log in'
            headerIcon={FaCheckCircle}
        />
    )
}