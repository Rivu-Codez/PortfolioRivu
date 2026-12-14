import { content } from '../content.js'
import RevealSection from './RevealSection.jsx'

function Projects() {
  return <RevealSection className="content-section projects-section" id="projects" aria-labelledby="projects-heading"><p className="section-kicker">{content.sectionNumbers.projects}</p><h2 id="projects-heading">{content.projects.heading}</h2><div className="project-grid">{content.projects.items.map((project) => { const additionalTags = project.tags.filter((tag) => tag !== project.language); return <article className="project-card" key={project.name}><div className="project-card-visual"><span>{content.labels.screenshotComingSoon}</span></div><div className="project-card-body"><p className="project-language">{project.language}</p><h3>{project.name}</h3><p>{project.description}</p><div className={`project-tags${additionalTags.length === 0 ? ' project-tags--empty' : ''}`} aria-label={`${project.name} ${content.labels.projectTechnologies}`}>{additionalTags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="text-link" href={project.repo} target="_blank" rel="noreferrer">{content.labels.viewOnGithub}</a></div></article> })}</div></RevealSection>
}

export default Projects
