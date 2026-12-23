import './ShootingStars.css'

export default function ShootingStars() {
  const lowPower = typeof navigator !== 'undefined' && (
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory > 0 && navigator.deviceMemory <= 2)
  )
  return (
    <div className={lowPower ? 'shooting-stars shooting-stars-low' : 'shooting-stars'} aria-hidden="true">
      {[0, 1, 2, 3].map(star => (
        <span className="shooting-star" key={star}><span className="shooting-star-trail" /></span>
      ))}
    </div>
  )
}
