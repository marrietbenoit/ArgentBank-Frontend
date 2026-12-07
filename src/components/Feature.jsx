function Feature({ image, alt, title, description }) {
  return (
    <div className="feature-item">
      {/* Feature icon */}
      <img
        src={image}
        alt={alt}
        className="feature-icon"
      />

      {/* Feature title and description */}
      <h3 className="feature-item-title">{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default Feature