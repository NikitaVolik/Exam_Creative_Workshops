import Slider from "./Slider.jsx";

const slides = [
  { src: '/images/reserve-artists.webp', alt: 'Изображение 1' },
  { src: '/images/reserve-candles.webp', alt: 'Изображение 2' },
  { src: '/images/reserve-pottery.webp', alt: 'Изображение 3' }
]

export default function HomePage({user}) {
  return (
    <>
      <section className="grid cols-2 home-hero">
        <img className="hero-image" src="/images/home-hero.webp" alt="" />
        <div className="hero-content stack">
          <a className="btn" href={user ? "/new" : "/login?next=/new"}>
            Оформить заявку
          </a>
        </div>
      </section>
      <Slider slides={slides}/>
    </>
  )
}