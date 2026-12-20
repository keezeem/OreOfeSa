import React from 'react'

export default function Loading() {
  return (
    <div className='nm-profile' role='status' aria-label='Loading profile'>
      <div className='nm-skeleton nm-skeleton--aside' />
      <div className='nm-skeleton nm-skeleton--panel' />
    </div>
  )
}
