import { Testimonials, Clients, Services } from '.'

const About = () => {
  return (
    <>
      <header>
        <h2 className='h2 article-title'>About me</h2>
      </header>

      <section className='about-text'>
        <p>
          I'm Shahdin Salman, a Frontend Developer from Karachi, Pakistan, with 3.5+ years of experience building fast, scalable and responsive web applications using React.js and Next.js.
        </p>

        <p>
          I currently work at Sigma Empire, where I built a production eCommerce storefront and admin dashboard with Stripe payments, Shippo live shipping, GSAP animations and ISR for instant content updates. I'm also the founder of SpaceAI360, an AI agents and automation studio. I care about clean component architecture, performance and accessibility, and I turn Figma designs into pixel-accurate interfaces that work on every device. I'm open to remote and international opportunities.
        </p>
      </section>
    </>
  )
}

export default About
