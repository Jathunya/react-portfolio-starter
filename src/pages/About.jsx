export default function About(){
  return (
    <main className="container section">
      <h2 className="font-bold text-5xl">ABOUT</h2>
     <div className="flex gap-6">
       <div>
        <img src='/image/mypic.JPG' 
      className="w-60 h-80 object-cover object-[45%_70%] rounded-lg"></img>
      </div>
      <div>
        <p className="lead mb-5">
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
      </div>
     </div>
    </main>
  )
}
