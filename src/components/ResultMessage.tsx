"use client"
import { ActionResult } from '@/types'
import clsx from 'clsx';
import { FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

type Props = {
    result: ActionResult<string> | null;
}

export default function ResultMessage({ result }: Props) {
    if (!result) return null;
    return (
        <div
            role={result.status === 'error' ? 'alert' : 'status'}
            className={clsx('nm-result', {
                'nm-result--error': result.status === 'error',
                'nm-result--success': result.status === 'success'
            })}
        >
            {result.status === 'success' ? (
                <FaCheckCircle size={20} aria-hidden='true' />
            ) : (
                <FaExclamationTriangle size={20} aria-hidden='true' />
            )}
            <p>{result.status === 'success' ? result.data : result.error as string}</p>
        </div>
    )
}
