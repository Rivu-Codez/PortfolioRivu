function Portrait({ src, alt }) {
  return (
    <div className="portrait">
      <img className="portrait-image" src={src} alt={alt} />
      <span className="portrait-tint" aria-hidden="true" />
      <span className="portrait-glow" aria-hidden="true" />
    </div>
  )
}

export default Portrait
