import { NavLink } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <span className="brand-dot" />
          <span>PORTFOLIO</span>
        </div>
        <nav className="links">
          <NavLink to="/" end className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
          <NavLink to="/projects" className={({isActive}) => isActive ? 'active' : undefined}>Projects</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'active' : undefined}>About</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : undefined}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
