import { Button } from '@nextui-org/react';
import Link from 'next/link';
import { HiOutlineMapPin } from 'react-icons/hi2';

export default function NotFound() {
  return (
    <div className='nm-auth-card-wrap'>
      <section className='nm-auth-card'>
        <header className='nm-auth-card__head'>
          <span className='nm-auth-card__icon'>
            <HiOutlineMapPin size={26} aria-hidden='true' />
          </span>
          <h1 className='nm-auth-card__title'>We could not find that page</h1>
          <p className='nm-auth-card__sub'>The profile or page you are looking for may have been removed or moved.</p>
        </header>
        <footer className='nm-auth-card__foot'>
          <Button as={Link} href='/members' color='primary' size='lg' fullWidth>
            Back to Discover
          </Button>
        </footer>
      </section>
    </div>
  );
}
