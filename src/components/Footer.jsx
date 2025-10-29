export default function Footer(){
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <small>© {year} Thunyaluk — Built with React + Vite</small>
      </div>
    </footer>
  )
}
