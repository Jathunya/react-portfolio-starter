export default function About(){
  return (
    <main className="container section">
      <h2>About</h2>
      <p className="lead">
        I’m a junior full‑stack developer trained at Generation Thailand. 
        I enjoy React, Tailwind, Node.js/Express, and database design.
      </p>
      <div className="grid">
        <article className="card">
          <div className="card-body">
            <h3 style={{marginTop:0}}>Skills</h3>
            <ul>
              <li>Frontend: React, Vite, CSS</li>
              <li>Backend: Node.js, Express</li>
              <li>DB: MongoDB / SQL</li>
              <li>Tools: Git, GitHub, Vercel</li>
            </ul>
          </div>
        </article>
        <article className="card">
          <div className="card-body">
            <h3 style={{marginTop:0}}>BSM Highlights</h3>
            <ul>
              <li>Growth Mindset</li>
              <li>Proactiveness</li>
              <li>Persistence</li>
              <li>Teamwork</li>
            </ul>
          </div>
        </article>
      </div>
    </main>
  )
}
