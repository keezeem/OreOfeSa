'use client';

import usePaginationStore from '@/hooks/usePaginationStore';
import React, { useEffect } from 'react'
import { HiOutlineAdjustmentsHorizontal } from 'react-icons/hi2';

type Props = {
    title?: string;
    text?: string;
    // On the Discover page the "people to meet" counter lives in the filter bar.
    // Setting this keeps it honest (0) when a filter returns nobody.
    resetCount?: boolean;
}

export default function EmptyState({
    title = 'No one matches those filters',
    text = 'Widen the age range, show both genders, or switch off "With photo" to see more people.',
    resetCount = false
}: Props) {
    const setPagination = usePaginationStore(state => state.setPagination);

    useEffect(() => {
        if (resetCount) setPagination(0);
    }, [resetCount, setPagination]);

    return (
        <div className='nm-empty'>
            <span className='nm-empty__icon'>
                <HiOutlineAdjustmentsHorizontal size={28} aria-hidden='true' />
            </span>
            <h2 className='nm-empty__title'>{title}</h2>
            <p className='nm-empty__text'>{text}</p>
        </div>
    )
}
