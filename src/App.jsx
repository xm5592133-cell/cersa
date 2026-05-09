import { useState } from 'react'
import './App.css'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80',
    title: 'Paisaje montañoso',
    desc: 'Un paisaje tranquilo para inspirar tu día.'
  },
  {
    src: 'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?auto=format&fit=crop&w=800&q=80',
    title: 'Ciudad nocturna',
    desc: 'Luces y movimiento en una ciudad moderna.'
  },
  {
    src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80',
    title: 'Playa al atardecer',
    desc: 'Relájate con la calma de una puesta de sol en la playa.'
  }
]

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app-page">
      <header className="app-header">
        <h1>Mi página con React DOM</h1>
        <p>Contador simple y galería de tres imágenes usando React.</p>
      </header>

      <section className="card counter-card">
        <h2>Contador</h2>
        <div className="counter-row">
          <button type="button" onClick={() => setCount((value) => value - 1)}>-</button>
          <span className="counter-value">{count}</span>
          <button type="button" onClick={() => setCount((value) => value + 1)}>+</button>
        </div>
        <p className="counter-note">Presiona + o - para cambiar el contador.</p>
      </section>

      <section className="card gallery-card">
        <h2>Galería de imágenes</h2>
        <div className="gallery-grid">
          {images.map((image) => (
            <article key={image.src} className="gallery-item">
              <img src={image.src} alt={image.title} />
              <h3>{image.title}</h3>
              <p>{image.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
