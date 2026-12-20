import { auth } from '@/auth';
import { Button } from '@nextui-org/react';
import Link from 'next/link';
import { HiOutlineChatBubbleLeftRight, HiOutlineHeart, HiOutlineShieldCheck, HiOutlineSignal } from 'react-icons/hi2';

const features = [
  {
    icon: HiOutlineSignal,
    title: 'See who is around',
    text: 'A green dot shows who is online right now, on every profile and in every conversation.',
  },
  {
    icon: HiOutlineHeart,
    title: 'Keep track of your likes',
    text: 'Your Likes page sorts people you liked, people who like you, and everyone who likes you back.',
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: 'Talk in real time',
    text: 'Messages arrive the moment they are sent, and you can see when yours has been read.',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Photos get a check',
    text: 'New photos are reviewed by a moderator before other members can see them.',
  },
];

export default async function Home() {
  const session = await auth();

  return (
    <div className='nm-home'>
      <section className='nm-hero'>
        <div className='nm-hero__copy'>
          <h1 className='nm-hero__title'>A good match deserves a real conversation.</h1>
          <p className='nm-hero__lead'>
            Browse people near you, like the ones you click with, and start talking right away.
            No waiting around: you will see who is online and when your message is read.
          </p>
          <div className='nm-hero__cta'>
            {session ? (
              <Button as={Link} href='/members' size='lg' color='primary' radius='full'>
                Continue to Discover
              </Button>
            ) : (
              <>
                <Button as={Link} href='/register' size='lg' color='primary' radius='full'>
                  Create your free profile
                </Button>
                <Button as={Link} href='/login' size='lg' variant='bordered' radius='full'>
                  Log in
                </Button>
              </>
            )}
          </div>
        </div>

        <div className='nm-hero__visual' aria-hidden='true'>
          <div className='nm-mock'>
            <div className='nm-mock__head'>
              <span className='nm-mock__avatar'>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src='/images/f2.jpeg' alt='' width={44} height={44} />
                <span className='nm-mock__online' />
              </span>
              <span className='nm-mock__who'>
                <strong>Amara, 27</strong>
                <small>Online now</small>
              </span>
            </div>
            <div className='nm-mock__thread'>
              <p className='nm-mock__bubble'>Your hiking photo is incredible. Where was that?</p>
              <p className='nm-mock__bubble nm-mock__bubble--mine'>Jos Plateau, last month. Do you hike?</p>
              <p className='nm-mock__bubble'>Every chance I get. Coffee first?</p>
              <p className='nm-mock__seen'>Seen just now</p>
            </div>
          </div>

          <div className='nm-peek nm-peek--one'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/images/m3.jpeg' alt='' width={96} height={96} />
            <span>Kunle, 29</span>
          </div>
          <div className='nm-peek nm-peek--two'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src='/images/f4.jpeg' alt='' width={96} height={96} />
            <span>Zainab, 25</span>
          </div>
        </div>
      </section>

      <section className='nm-features' aria-label='What you get'>
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title} className='nm-feature'>
            <span className='nm-feature__icon'><Icon size={24} aria-hidden='true' /></span>
            <h2 className='nm-feature__title'>{title}</h2>
            <p className='nm-feature__text'>{text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
