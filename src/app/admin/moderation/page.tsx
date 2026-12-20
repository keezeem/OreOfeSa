import { getUnapprovedPhotos } from '@/app/actions/adminActions'
import MemberPhotos from '@/components/MemberPhotos';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Photo moderation',
};

export default async function PhotoModerationPage() {
  const photos = await getUnapprovedPhotos();
  return (
    <div className='nm-lists'>
      <div className='nm-lists__bar'>
        <h1 className='nm-page-title'>Photos awaiting moderation</h1>
      </div>
      <section className='nm-panel'>
        <div className='nm-panel__body'>
          <MemberPhotos photos={photos} />
        </div>
      </section>
    </div>
  )
}
