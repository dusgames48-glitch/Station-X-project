import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import StarsBackground from './components/StarsBackground'
import './App.css'

function App() {
  useEffect(() => {
    // Garantir que a página sempre comece do topo ao carregar/recarregar
    const scrollToTop = () => {
      // Forçar scroll para o topo usando múltiplos métodos para garantir compatibilidade
      window.scrollTo(0, 0)
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    }
    
    // Se houver hash na URL, remover imediatamente
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname)
    }
    
    // Scroll imediato ao montar
    scrollToTop()
    
    // Marcar HTML como carregado para habilitar scroll suave
    document.documentElement.setAttribute('data-loaded', 'true')
    
    // Adicionar listener para quando a página terminar de carregar
    const handleLoad = () => {
      // Remover hash se ainda existir
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname)
      }
      scrollToTop()
    }
    
    window.addEventListener('load', handleLoad)
    
    // Verificar múltiplas vezes para garantir (especialmente no mobile)
    // Isso é necessário porque alguns navegadores fazem scroll após o React renderizar
    const timeouts = [
      setTimeout(scrollToTop, 0),
      setTimeout(scrollToTop, 50),
      setTimeout(scrollToTop, 100),
      setTimeout(scrollToTop, 200)
    ]
    
    return () => {
      window.removeEventListener('load', handleLoad)
      timeouts.forEach(timeout => clearTimeout(timeout))
    }
  }, [])

  return (
    <div className="app">
      <Header />
      <StarsBackground />
      <Hero />
      <About />
      <Services />
      <Contact />
    </div>
  )
}

export default App

