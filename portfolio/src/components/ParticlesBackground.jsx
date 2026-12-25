import './ParticlesBackground.css'

// Three lightweight layers keep the star count high without per-star DOM nodes.
export default function ParticlesBackground() {
  return (
    <div className="particle-field" aria-hidden="true">
      <span className="particle-layer particle-layer-one" />
      <span className="particle-layer particle-layer-two" />
      <span className="particle-layer particle-layer-three" />
    </div>
  )
}
