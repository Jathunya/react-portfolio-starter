import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.js'

export default function Projects(){
  return (
    <main className="container section">
      <h2>Projects</h2>
      <p className="lead">All my projects, with links and tech stack.</p>
      <div className="grid">
        {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
      </div>
    </main>
  )
}
