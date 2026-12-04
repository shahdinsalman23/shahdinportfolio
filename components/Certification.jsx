const Certification = () => {
  return (
    <section className='timeline'>
      <div className='title-wrapper'>
        <div className='icon-box'>
          <ion-icon name='book-outline'></ion-icon>
        </div>

        <h3 className='h3'>Certification</h3>
      </div>

      <ol className='timeline-list'>
        <li className='timeline-item'>
          <a
            href='#ai-for-react-developers'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              AI for React Developers
            </h4>
          </a>

          <span className='text-sm mb-2'>2025</span>
        </li>

        <li className='timeline-item'>
          <a
            href='#meta-react-specialization'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              Meta React Specialization
            </h4>
          </a>

          <span className='text-sm mb-2'>2025</span>
        </li>

        <li className='timeline-item'>
          <a
            href='#building-production-ready-react-apps-firebase'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              Building Production-Ready React Apps: Setup to Deployment with Firebase
            </h4>
          </a>

          <span className='text-sm mb-2'>2025</span>
        </li>

        <li className='timeline-item'>
          <a
            href='#programming-with-javascript'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              Programming with JavaScript
            </h4>
          </a>

          <span className='text-sm mb-2'>2025</span>
        </li>

        <li className='timeline-item'>
          <a
            href='#html-and-css-in-depth'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              HTML and CSS in depth
            </h4>
          </a>

          <span className='text-sm mb-2'>2025</span>
        </li>

        <li className='timeline-item'>
          <a
            href='#piaic-cloud-applied-generative-ai'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              Certified Cloud Applied Generative AI Engineer | PIAIC
            </h4>
          </a>

          <span className='text-sm mb-2'>2023 — 2024</span>

          {/* <p className='timeline-text'>
            Emboldened in several disciplines including project management,
            business operations and product design.
          </p> */}
        </li>

        <li className='timeline-item'>
          <a
            href='#aptech-cpism'
            target='_blank'
            rel='noopener noreferrer'
            className='timeline-link'
          >
            <h4 className='h4 timeline-item-title'>
              CPISM | Aptech Learning Center
            </h4>
          </a>

          <span className='text-sm mb-2'>2020 - 2023</span>

          {/* <p className='timeline-text'>
            Partaken courses in frontend web development with React.js and
            backend web development with Ruby on Rails.
          </p> */}
        </li>
      </ol>
    </section>
  )
}

export default Certification