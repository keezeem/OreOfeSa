'use client';

import usePaginationStore from '@/hooks/usePaginationStore';
import { Pagination } from '@nextui-org/react'
import clsx from 'clsx';
import React, { useEffect } from 'react'

export default function PaginationComponent({totalCount}: {totalCount: number}) {
    
    const {setPage, setPageSize, setPagination, pagination} = usePaginationStore(state => ({
        setPage: state.setPage,
        setPageSize: state.setPageSize,
        setPagination: state.setPagination,
        pagination: state.pagination
    }));

    const {pageNumber, pageSize, totalPages} = pagination;

    useEffect(() => {
        setPagination(totalCount)
    }, [setPagination, totalCount])

    const start = (pageNumber - 1) * pageSize + 1;
    const end = Math.min(pageNumber * pageSize, totalCount);
    const resultText = `Showing ${start}-${end} of ${totalCount}`

    return (
        <nav className='nm-pager' aria-label='Pagination'>
            <p className='nm-pager__text'>{resultText}</p>
            <Pagination
                total={totalPages}
                color='primary'
                page={pageNumber}
                variant='flat'
                radius='full'
                onChange={setPage}
            />
            <div className='nm-pager__size' role='group' aria-label='People per page'>
                <span>Per page</span>
                {[3, 6, 12].map(size => (
                    <button
                        key={size}
                        type='button'
                        onClick={() => setPageSize(size)}
                        aria-pressed={pageSize === size}
                        className={clsx('nm-pager__btn', { 'is-active': pageSize === size })}
                    >
                        {size}
                    </button>
                ))}
            </div>
        </nav>
    )
}
