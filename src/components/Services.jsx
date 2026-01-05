import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Services.css'

const Services = () => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.2 })

  const services = [
    {
      title: 'Sites Institucionais',
      description: 'Presença profissional na web com design elegante e funcionalidades completas',
      price: 'A partir de R$ 2.500',
      features: ['Design Responsivo', 'SEO Otimizado', 'Painel Administrativo', 'Suporte 6 meses']
    },
    {
      title: 'E-commerce',
      description: 'Loja virtual completa com sistema de pagamento e gestão de produtos',
      price: 'A partir de R$ 5.000',
      features: ['Carrinho de Compras', 'Gateway de Pagamento', 'Gestão de Estoque', 'Relatórios']
    },
    {
      title: 'Landing Pages',
      description: 'Páginas de conversão otimizadas para campanhas e lançamentos',
      price: 'A partir de R$ 1.500',
      features: ['Alta Conversão', 'Mobile First', 'Integração com CRM', 'A/B Testing']
    },
    {
      title: 'Sites Personalizados',
      description: 'Soluções sob medida para necessidades específicas do seu negócio',
      price: 'Sob Consulta',
      features: ['Desenvolvimento Customizado', 'Integrações API', 'Sistema Proprietário', 'Suporte Dedicado']
    }
  ]

  return (
    <section id="services" className="services" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="section-header"
        >
          <h2 className="section-title">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="section-description">
            Oferecemos soluções completas para transformar sua presença digital
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="service-card"
            >
              <div className="service-header">
                <h3 className="service-title">{service.title}</h3>
                <div className="service-price">{service.price}</div>
              </div>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="service-feature">
                    <span className="check-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="service-button">
                Solicitar Orçamento
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

