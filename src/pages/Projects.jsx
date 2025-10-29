import ProjectCard from '../components/ProjectCard.jsx'
import projects from '../data/projects.js'

export default function Projects(){
  return (
    <main className="container section">
      <h2 className='font-bold text-4xl'>PROJECTS</h2>
      <p className="font-medium mb-5">All my projects, with links and tech stack.</p>
      <div className="grid">
        <ProjectCard />
      </div>
    </main>
  )
}
