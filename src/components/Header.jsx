import { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleLinkClick = (e, targetId) => {
    e.preventDefault()
    closeMenu()
    
    if (targetId === '#hero' || !targetId) {
      // Scroll para o topo
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    } else {
      const element = document.querySelector(targetId)
      if (element) {
        const headerHeight = 80
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
        const offsetPosition = elementPosition - headerHeight

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    }
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="header-logo">
          <a href="#" onClick={(e) => handleLinkClick(e, '#hero')} className="header-logo-link">
            <img 
              src="https://vonlcjgnemxrhbvqknsr.supabase.co/storage/v1/object/public/Midias/logo%20StationX%20sem%20BG.png" 
              alt="StationX Logo" 
              className="header-logo-image"
            />
          </a>
        </div>

        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li>
              <a 
                href="#about" 
                onClick={(e) => handleLinkClick(e, '#about')}
                className="nav-link"
              >
                Sobre
              </a>
            </li>
            <li>
              <a 
                href="#services" 
                onClick={(e) => handleLinkClick(e, '#services')}
                className="nav-link"
              >
                Serviços
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="nav-link"
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>

        {isMenuOpen && (
          <div className="menu-overlay" onClick={closeMenu}></div>
        )}
      </div>
    </header>
  )
}

export default Header

