'use client'
import { useMemo, useState } from 'react'

// assets
import { projects } from '@/public/data/projects'

const categories = ['All', 'eCommerce', 'Web Development', 'UI/UX']

const PortfolioPage = () => {
  const [selected, setSelected] = useState('All')

  const counts = useMemo(() => {
    const result = { All: projects.length }
    projects.forEach((p) => {
      result[p.category] = (result[p.category] || 0) + 1
    })
    return result
  }, [])

  const filtered = useMemo(
    () =>
      selected === 'All'
        ? projects
        : projects.filter((project) => project.category === selected),
    [selected]
  )

  return (
    <article className='portfolio active'>
      <header>
        <h2 className='h2 article-title'>Portfolio</h2>
      </header>

      <section className='projects'>
        <p className='pf-intro'>
          Live products I have built for clients and startups. Open any project
          to see it running.
        </p>

        <div className='pf-filters' role='group' aria-label='Filter projects'>
          {categories.map((category) => (
            <button
              key={category}
              type='button'
              className='pf-filter'
              aria-pressed={selected === category}
              onClick={() => setSelected(category)}
            >
              {category}
              <span className='pf-count'>{counts[category] || 0}</span>
            </button>
          ))}
        </div>

        {/* key forces the cards to replay their entrance when the filter changes */}
        <ul className='pf-grid' key={selected}>
          {filtered.map((project, i) => (
            <li
              className='pf-card'
              key={project.title}
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <a
                href={project.link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Open ${project.title} live website`}
              >
                <div className='pf-media'>
                  <img
                    src={project.media}
                    alt={`${project.title} website preview`}
                    loading='lazy'
                  />
                  <span className='pf-visit'>
                    <ion-icon name='eye-outline'></ion-icon>
                    Live preview
                  </span>
                </div>

                <div className='pf-body'>
                  <h3 className='pf-title'>{project.title}</h3>
                  <p className='pf-category'>{project.category}</p>
                  <p className='pf-desc'>{project.description}</p>
                  <ul className='pf-tags'>
                    {project.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default PortfolioPage