import heroImage from '../assets/hero-section-image.png'
import '../styles/heroSection.css'

export default function HeroSection() {
  return (
    <section className="home-hero">
      <h1 className="home-title">MÖBLER FÖR HEMMET</h1>
      <img src={heroImage} alt="Inrett vardagsrum med soffa och soffbord" />
    </section>
  )
}
