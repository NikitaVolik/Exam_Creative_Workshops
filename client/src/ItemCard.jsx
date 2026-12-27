const imageNames = new Map([
  ["Лепка", "clay.webp"],
  ["Роспись керамики", "ceramic-painting.webp"],
  ["Живопись", "canvas.webp"],
  ["Свечеварение", "candles.webp"]
])

export default function ItemCard({item, children}) {
  const image = imageNames.get(item.trend)

  return (
    <article className="card item-card">
      <img className="card-cover" src={"/images/" + image} alt="" loading="lazy" />
      <div className="card-body">
        {children}
      </div>
    </article>
  )
}