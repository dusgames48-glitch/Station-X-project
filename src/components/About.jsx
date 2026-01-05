import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './About.css'

const About = () => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 })

  const features = [
    {
      icon: 'https://vonlcjgnemxrhbvqknsr.supabase.co/storage/v1/object/public/Midias/performace.png',
      title: 'Performance',
      description: 'Site rápido, moderno e personalizado. Aumente a confiança do seu cliente em você.'
    },
    {
      icon: 'https://vonlcjgnemxrhbvqknsr.supabase.co/storage/v1/object/public/Midias/desing%20moderno.png',
      title: 'Design Moderno',
      description: 'Empresas que se apresentam de forma profissional vendem mais.'
    },
    {
      icon: 'https://vonlcjgnemxrhbvqknsr.supabase.co/storage/v1/object/public/Midias/smart%20solutions.png',
      title: 'Smart Solutions',
      description: 'Site sob medida para o seu negócio, com entrega ágil e estrutura bem elaborada.'
    }
  ]

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title">
            Por que escolher a <span className="gradient-text">StationX</span>?
          </h2>
        </motion.div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="feature-card"
            >
              <div className="feature-icon">
                {feature.icon.startsWith('http') ? (
                  feature.icon.endsWith('.mp4') || feature.icon.endsWith('.webm') || feature.icon.endsWith('.mov') ? (
                    <video src={feature.icon} autoPlay loop muted playsInline />
                  ) : (
                    <img src={feature.icon} alt={feature.title} />
                  )
                ) : (
                  feature.icon
                )}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

