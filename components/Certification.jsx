// Only the strongest, most relevant certifications are kept.
// Add the real certificate URL in `url` (Coursera / PIAIC verify link) and it becomes a clickable link.
// If `url` is empty, the title shows as plain text (no broken '#' link opening a blank tab).
const certifications = [
  {
    title: 'Meta React Specialization',
    issuer: 'Meta',
    date: '2025',
    url: '',
  },
  {
    title: 'Certified Cloud Applied Generative AI Engineer',
    issuer: 'PIAIC',
    date: '2023 — 2024',
    url: '',
  },
  {
    title: 'Building Production-Ready React Apps: Setup to Deployment with Firebase',
    issuer: '',
    date: '2025',
    url: '',
  },
  {
    title: 'CPISM',
    issuer: 'Aptech Learning Center',
    date: '6 Months',
    url: '',
  },
]

const Certification = () => {
  return (
    <section className='timeline'>
      <div className='title-wrapper'>
        <div className='icon-box'>
          <ion-icon name='book-outline'></ion-icon>
        </div>

        <h3 className='h3'>Certifications</h3>
      </div>

      <ol className='timeline-list'>
        {certifications.map((cert) => (
          <li className='timeline-item' key={cert.title}>
            {cert.url ? (
              <a
                href={cert.url}
                target='_blank'
                rel='noopener noreferrer'
                className='timeline-link'
                aria-label={`View ${cert.title} certificate`}
              >
                <h4 className='h4 timeline-item-title'>{cert.title}</h4>
              </a>
            ) : (
              <h4 className='h4 timeline-item-title'>{cert.title}</h4>
            )}

            <span className='text-sm mb-2'>
              {cert.issuer ? `${cert.issuer} · ${cert.date}` : cert.date}
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Certification