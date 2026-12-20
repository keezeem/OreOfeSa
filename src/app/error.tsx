'use client'

import { Button } from '@nextui-org/react'
import { BiSolidError } from "react-icons/bi";
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {

  return (
    <div className='nm-auth-card-wrap'>
        <section className='nm-auth-card' role='alert'>
            <header className='nm-auth-card__head'>
                <span className='nm-auth-card__icon nm-auth-card__icon--danger'>
                    <BiSolidError size={26} aria-hidden='true' />
                </span>
                <h1 className='nm-auth-card__title'>Something went wrong</h1>
                <p className='nm-auth-card__sub'>{error.message || 'An unexpected error happened. Please try again.'}</p>
            </header>
            <footer className='nm-auth-card__foot'>
                <Button onClick={() => reset()} color='primary' size='lg' fullWidth>
                    Try again
                </Button>
            </footer>
        </section>
    </div>
  )
}
