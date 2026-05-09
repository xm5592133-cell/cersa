import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const images = [
    { src: 'https://picsum.photos/800/400?random=1', desc: 'Una hermosa vista de la naturaleza con montañas y un lago.' },
    { src: 'https://picsum.photos/800/400?random=2', desc: 'Un paisaje urbano con edificios altos y calles concurridas.' },
    { src: 'https://picsum.photos/800/400?random=3', desc: 'Una playa tropical con palmeras y agua cristalina.' },
    { src: 'https://picsum.photos/800/400?random=4', desc: 'Un bosque denso con árboles antiguos y luz filtrada.' },
    { src: 'https://picsum.photos/800/400?random=5', desc: 'Una ciudad histórica con arquitectura antigua.' },
    { src: 'https://picsum.photos/800/400?random=6', desc: 'Un desierto vasto con dunas de arena.' },
    { src: 'https://picsum.photos/800/400?random=7', desc: 'Una cascada impresionante en un cañón profundo.' },
    { src: 'https://picsum.photos/800/400?random=8', desc: 'Un jardín florido en primavera.' },
    { src: 'https://picsum.photos/800/400?random=9', desc: 'Una aurora boreal en el cielo nocturno.' },
    { src: 'https://picsum.photos/800/400?random=10', desc: 'Un atardecer sobre el océano.' }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [count, setCount] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="carousel">
        <h2>Carrusel de Imágenes</h2>
        <div className="carousel-container">
          <img src={images[currentIndex].src} alt={`Imagen ${currentIndex + 1}`} className="carousel-image" />
          <p className="carousel-description">{images[currentIndex].desc}</p>
          <div className="carousel-buttons">
            <button onClick={prevImage}>Anterior</button>
            <button onClick={nextImage}>Siguiente</button>
          </div>
        </div>
      </section>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
