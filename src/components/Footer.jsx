export default function Footer(){
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <small>© {year} Your Name — Built with React + Vite</small>
      </div>
    </footer>
  )
}
