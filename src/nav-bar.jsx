import { Pipette } from "lucide-react"

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <div className="navbar-icon">
            <Pipette />
          </div>
          <span className="navbar-title">ColorKit</span>
          <span className="navbar-badge">for editors</span>
        </div>
        <nav className="navbar-nav">
          <span className="navbar-link navbar-link--active">Picker</span>
          <span className="navbar-link">Palettes</span>
          <span className="navbar-link">Gradients</span>
        </nav>
      </div>
    </header>
  )
}