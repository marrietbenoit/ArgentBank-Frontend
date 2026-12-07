import Hero from '../components/Hero'
import Feature from '../components/Feature'

import chatIcon from '../assets/icon-chat.webp'
import moneyIcon from '../assets/icon-money.webp'
import securityIcon from '../assets/icon-security.webp'

// Data for the three bank features
const features = [
  {
    id: 1,
    image: chatIcon,
    alt: 'Chat icon',
    title: 'You are our #1 priority',
    description: 'Need to talk to a representative? You can get in touch through our 24/7 chat or through a phone call in less than 5 minutes.'
  },
  {
    id: 2,
    image: moneyIcon,
    alt: 'Money icon',
    title: 'More savings means higher rates',
    description: 'The more you save with us, the higher your interest rate will be!'
  },
  {
    id: 3,
    image: securityIcon,
    alt: 'Security icon',
    title: 'Security you can trust',
    description: 'We use top of the line encryption to make sure your data and money is always safe.'
  }
]

function Home() {
  return (
    <main className="main">
      <h1 className="sr-only">Argent Bank</h1>

      {/* Promotional banner */}
      <Hero />

      {/* Display all bank features dynamically */}
      <section className="features">
        <h2 className="sr-only">Features</h2>

        {features.map((feature) => (
          <Feature
            key={feature.id}
            image={feature.image}
            alt={feature.alt}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </section>
    </main>
  )
}

export default Home