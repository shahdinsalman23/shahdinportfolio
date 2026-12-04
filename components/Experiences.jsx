const Experiences = () => {
  return (
    <section className='timeline'>
      <div className='title-wrapper'>
        <div className='icon-box'>
          <ion-icon name='book-outline'></ion-icon>
        </div>

        <h3 className='h3'>Experience</h3>
      </div>

      <ol className='timeline-list'>
        <li className='timeline-item'>
          <h4 className='h4 timeline-item-title'>
            Frontend Developer | Sigma Empire
          </h4>

          <span className='text-sm mb-2'>Oct 2025 — Present</span>

          <p className='timeline-text'>
            Built full Next.js eCommerce storefront and admin dashboard with GSAP animations.
          </p>
          <p className='timeline-text'>
            Developed storefront flows including product pages, cart, coupons, auth, and order tracking.
          </p>
          <p className='timeline-text'>
            Created admin modules for analytics, catalog, variation inventory, and media library.
          </p>
          <p className='timeline-text'>
            Integrated Stripe payments, Shippo live shipping, and ISR for instant updates.
          </p>
        </li>

        <li className='timeline-item'>
          <h4 className='h4 timeline-item-title'>
            Frontend Developer | Brandrevam
          </h4>

          <span className='text-sm mb-2'>May 2024 — Sep 2025</span>

          <p className='timeline-text'>
            Built and maintained React.js and Next.js apps for live startup client projects.
          </p>
          <p className='timeline-text'>
            Integrated RESTful APIs for dynamic data rendering across client apps.
          </p>
          <p className='timeline-text'>
            Turned Figma designs into responsive React components with direct client collaboration.
          </p>
        </li>

        <li className='timeline-item'>
          <h4 className='h4 timeline-item-title'>
            Frontend Developer | Skysoft Tech
          </h4>

          <span className='text-sm mb-2'>Nov 2022 — Apr 2024</span>

          <p className='timeline-text'>
            Built responsive, cross-browser UI components using HTML5, CSS3, and Bootstrap.
          </p>
          <p className='timeline-text'>
            Collaborated on JavaScript features while owning full HTML/CSS page builds.
          </p>
          <p className='timeline-text'>
            Self-learned React.js and Next.js on practice projects to transition into full frontend roles.
          </p>
        </li>

        <li className='timeline-item'>
          <h4 className='h4 timeline-item-title'>
            Packing Department Supervisor | Osaka Lighting
          </h4>

          <span className='text-sm mb-2'>Aug 2020 — Jun 2022</span>

          <p className='timeline-text'>
            Promoted to Packaging Supervisor in 4 months, managing half of daily operations.
          </p>
          <p className='timeline-text'>
            Enforced quality checks to prevent defective or damaged dispatches.
          </p>
          <p className='timeline-text'>
            Led line staff for steady output, discipline, and daily reporting.
          </p>
        </li>

        {/* <li className='timeline-item'>
          <h4 className='h4 timeline-item-title'>
            Tech Support | Luxury Internet Providers
          </h4>

          <span className='text-sm mb-2'>Jan 2021 — Sep 2021</span>

          <p className='timeline-text'>
            Designed a robust client support system for handling queries and
            onboarding processes leading to an increase in client satisfaction
            scores by 40%
          </p>
        </li> */}
      </ol>
    </section>
  )
}

export default Experiences