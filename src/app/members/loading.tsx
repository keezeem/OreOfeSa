export default function Loading() {
  return (
    <div className='nm-grid' role='status' aria-label='Loading people'>
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className='nm-skeleton nm-skeleton--card' />
      ))}
    </div>
  )
}
