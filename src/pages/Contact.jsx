import { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', message:'' })
  const [sent, setSent] = useState(false)

  function handleChange(e){
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e){
    e.preventDefault()
    // In real app, POST to your backend
    setSent(true)
  }

  return (
    <main className="container section">
      <h2>Contact</h2>
      <p className="lead">Send me a message — I’ll get back to you soon.</p>

      {sent ? (
        <div className="card">
          <div className="card-body">
            <h3>Thanks!</h3>
            <p>Your message has been “sent” (demo). Replace with real backend later.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
          <div className="card" style={{gridColumn:'1 / -1'}}>
            <div className="card-body">
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <label>Message</label>
              <textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Say hello..." required />
            </div>
          </div>
          <div style={{gridColumn:'1 / -1', display:'flex', justifyContent:'flex-end'}}>
            <button className="primary" type="submit">Send</button>
          </div>
        </form>
      )}
    </main>
  )
}
