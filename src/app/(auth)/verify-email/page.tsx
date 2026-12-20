import { verifyEmail } from '@/app/actions/authActions'
import CardWrapper from '@/components/CardWrapper';
import ResultMessage from '@/components/ResultMessage';
import { Spinner } from '@nextui-org/react';
import { MdOutlineMailOutline } from 'react-icons/md';
import Link from 'next/link';

export default async function VerifyEmailPage({ searchParams }: { searchParams: { token: string } }) {
    const result = await verifyEmail(searchParams.token);

    return (
        <CardWrapper
            headerText='Verifying your email'
            headerIcon={MdOutlineMailOutline}
            body={
                <div className='nm-center-row'>
                    <p>Checking your link. This only takes a moment.</p>
                    {!result && <Spinner color='primary' />}
                </div>
            }
            footer={
                <>
                    <ResultMessage result={result} />
                    <Link href='/login' className='nm-link'>Go to log in</Link>
                </>
            }
        />
    )
}