import { useState, useEffect, useRef } from 'react'
import './index.css'

// SVG Icon Components
const BoxIcon = () => (
  <svg className="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
)

const BoltIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14m-7-7l7 7-7 7" />
  </svg>
)

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polygon points="10,8 16,12 10,16" fill="currentColor" />
  </svg>
)

const ChevronDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 5v14m-7-7l7 7 7-7" />
  </svg>
)

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20,6 9,17 4,12" />
  </svg>
)

// Feature Icons
const ProductsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
)

const PeopleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const OutputsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
    <rect x="9" y="3" width="6" height="4" rx="1" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <polyline points="9 14 12 17 15 14" />
  </svg>
)

const DashboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
)

const SecurityIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

const CloudIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
  </svg>
)

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const CardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>
)

const FlashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4z" />
  </svg>
)

const LoginIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1="15" y1="12" x2="3" y2="12" />
  </svg>
)

const EditIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)

const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
)

// Navbar Component
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="nav-logo">
            <BoxIcon />
            <span>EstoqueFácil</span>
          </a>
          <ul className="nav-links">
            <li><a href="#features">Funcionalidades</a></li>
            <li><a href="#how-it-works">Como Funciona</a></li>
            <li><a href="#benefits">Benefícios</a></li>
          </ul>
          <a href="#cta" className="nav-cta">Começar Agora</a>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <ul className="mobile-nav-links">
          <li><a href="#features" onClick={handleNavClick}>Funcionalidades</a></li>
          <li><a href="#how-it-works" onClick={handleNavClick}>Como Funciona</a></li>
          <li><a href="#benefits" onClick={handleNavClick}>Benefícios</a></li>
          <li><a href="#cta" className="mobile-cta" onClick={handleNavClick}>Começar Agora</a></li>
        </ul>
      </div>
    </>
  )
}

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <div className="hero-gradient"></div>
        <div className="hero-pattern"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in">
            <BoltIcon />
            <span>100% Online • Seguro com Supabase</span>
          </div>
          <h1 className="hero-title animate-slide-up">
            Gerencie seu <span className="gradient-text">Estoque</span> com Simplicidade
          </h1>
          <p className="hero-subtitle animate-slide-up delay-1">
            Sistema intuitivo para controle de produtos, pessoas e saídas.
            Plataforma 100% online com banco de dados seguro na nuvem.
          </p>
          <div className="hero-cta animate-slide-up delay-2">
            <a href="https://estoque-facil-novo.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <span>Acessar o Sistema</span>
              <ArrowRightIcon />
            </a>
            <a href="#how-it-works" className="btn btn-secondary">
              <PlayIcon />
              <span>Ver Demo</span>
            </a>
          </div>
          <div className="hero-stats animate-fade-in delay-3">
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Online</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">🔒</span>
              <span className="stat-label">Supabase</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Produtos</span>
            </div>
          </div>
        </div>
        <div className="hero-visual animate-float">
          <DashboardMockup />
        </div>
      </div>
      <div className="scroll-indicator">
        <ChevronDownIcon />
      </div>
    </section>
  )
}

// Dashboard Mockup Component
const DashboardMockup = () => {
  return (
    <div className="dashboard-mockup">
      <div className="mockup-header">
        <div className="mockup-dots">
          <span></span><span></span><span></span>
        </div>
        <div className="mockup-title">Dashboard EstoqueFácil</div>
      </div>
      <div className="mockup-content">
        <div className="mockup-sidebar">
          <div className="sidebar-item active"></div>
          <div className="sidebar-item"></div>
          <div className="sidebar-item"></div>
          <div className="sidebar-item"></div>
        </div>
        <div className="mockup-main">
          <div className="mockup-cards">
            <div className="mini-card card-1">
              <div className="mini-icon"></div>
              <div className="mini-text">
                <div className="mini-number">248</div>
                <div className="mini-label">Produtos</div>
              </div>
            </div>
            <div className="mini-card card-2">
              <div className="mini-icon"></div>
              <div className="mini-text">
                <div className="mini-number">R$ 45.2K</div>
                <div className="mini-label">Valor Total</div>
              </div>
            </div>
            <div className="mini-card card-3">
              <div className="mini-icon"></div>
              <div className="mini-text">
                <div className="mini-number">12</div>
                <div className="mini-label">Baixo Estoque</div>
              </div>
            </div>
          </div>
          <div className="mockup-chart">
            <div className="chart-bars">
              <div className="bar" style={{ '--height': '60%' } as React.CSSProperties}></div>
              <div className="bar" style={{ '--height': '80%' } as React.CSSProperties}></div>
              <div className="bar" style={{ '--height': '45%' } as React.CSSProperties}></div>
              <div className="bar" style={{ '--height': '90%' } as React.CSSProperties}></div>
              <div className="bar" style={{ '--height': '55%' } as React.CSSProperties}></div>
              <div className="bar" style={{ '--height': '70%' } as React.CSSProperties}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Feature Card Component
interface FeatureCardProps {
  icon: React.ReactNode
  iconClass: string
  title: string
  description: string
  features: string[]
  delay: number
}

const FeatureCard = ({ icon, iconClass, title, description, features, delay }: FeatureCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={cardRef}
      className={`feature-card animate-on-scroll ${isVisible ? 'visible' : ''}`}
    >
      <div className={`feature-icon ${iconClass}`}>
        {icon}
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      <ul className="feature-list">
        {features.map((feature, index) => (
          <li key={index}>
            <CheckIcon />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Features Section Component
const FeaturesSection = () => {
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const featureData = [
    {
      icon: <ProductsIcon />,
      iconClass: 'icon-products',
      title: 'Gestão de Produtos',
      description: 'Cadastre produtos com nome, SKU, quantidade, preço, descrição e imagens. Mantenha seu inventário sempre organizado.',
      features: ['SKU único por produto', 'Upload de imagens', 'Edição e exclusão fácil'],
      delay: 0
    },
    {
      icon: <PeopleIcon />,
      iconClass: 'icon-people',
      title: 'Gestão de Pessoas',
      description: 'Gerencie o cadastro de pessoas vinculadas às movimentações do estoque com informações de contato.',
      features: ['Cadastro completo', 'Histórico de saídas', 'Rastreabilidade total'],
      delay: 100
    },
    {
      icon: <OutputsIcon />,
      iconClass: 'icon-outputs',
      title: 'Controle de Saídas',
      description: 'Registre saídas de produtos vinculando a pessoas específicas. O estoque é atualizado automaticamente.',
      features: ['Atualização automática', 'Histórico detalhado', 'Exportação CSV'],
      delay: 200
    },
    {
      icon: <DashboardIcon />,
      iconClass: 'icon-dashboard',
      title: 'Dashboard Interativo',
      description: 'Visualize métricas importantes, filtre por período, produto ou pessoa e monitore o baixo estoque.',
      features: ['Métricas em tempo real', 'Filtros avançados', 'Alertas de estoque baixo'],
      delay: 300
    },
    {
      icon: <SecurityIcon />,
      iconClass: 'icon-security',
      title: 'Autenticação Segura',
      description: 'Controle de acesso seguro com login via Supabase. Confirmação por e-mail e gerenciamento de usuários.',
      features: ['Login seguro via Supabase', 'Confirmação por e-mail', 'Gerenciamento de usuários'],
      delay: 400
    },
    {
      icon: <CloudIcon />,
      iconClass: 'icon-offline',
      title: '100% Online',
      description: 'Plataforma SaaS na nuvem com banco de dados Supabase. Acesse de qualquer lugar, a qualquer momento.',
      features: ['Banco Supabase', 'Acesso em qualquer dispositivo', 'Dados sincronizados na nuvem'],
      delay: 500
    }
  ]

  return (
    <section className="features" id="features">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header animate-on-scroll ${headerVisible ? 'visible' : ''}`}
        >
          <span className="section-badge">Funcionalidades</span>
          <h2 className="section-title">
            Tudo que você precisa para <span className="gradient-text">gerenciar seu estoque</span>
          </h2>
          <p className="section-subtitle">Uma solução completa com recursos poderosos e interface intuitiva</p>
        </div>
        <div className="features-grid">
          {featureData.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Step Component
interface StepProps {
  number: number
  title: string
  description: string
  icon: React.ReactNode
  delay: number
  showConnector?: boolean
}

const Step = ({ number, title, description, icon, delay, showConnector = true }: StepProps) => {
  const stepRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
        }
      },
      { threshold: 0.1 }
    )

    if (stepRef.current) {
      observer.observe(stepRef.current)
    }

    return () => observer.disconnect()
  }, [delay])

  return (
    <>
      <div
        ref={stepRef}
        className={`step animate-on-scroll ${isVisible ? 'visible' : ''}`}
      >
        <div className="step-number">
          <span>{number}</span>
        </div>
        <div className="step-content">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <div className="step-icon">
          {icon}
        </div>
      </div>
      {showConnector && <div className="step-connector"></div>}
    </>
  )
}

// How It Works Section Component
const HowItWorksSection = () => {
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: 1,
      title: 'Crie sua Conta',
      description: 'Acesse o EstoqueFácil e registre-se com seu e-mail. Você receberá um link de confirmação para ativar sua conta.',
      icon: <LoginIcon />,
      delay: 0
    },
    {
      number: 2,
      title: 'Cadastre seus Dados',
      description: 'Adicione seus produtos com informações detalhadas e cadastre as pessoas que receberão os itens do estoque.',
      icon: <EditIcon />,
      delay: 150
    },
    {
      number: 3,
      title: 'Gerencie e Monitore',
      description: 'Registre saídas de produtos, acompanhe o estoque pelo dashboard e exporte relatórios quando precisar.',
      icon: <ChartIcon />,
      delay: 300
    }
  ]

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div
          ref={headerRef}
          className={`section-header animate-on-scroll ${headerVisible ? 'visible' : ''}`}
        >
          <span className="section-badge">Como Funciona</span>
          <h2 className="section-title">Simples como <span className="gradient-text">1, 2, 3</span></h2>
          <p className="section-subtitle">Comece a usar em minutos, sem instalação ou configuração complexa</p>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => (
            <Step
              key={index}
              {...step}
              showConnector={index < steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// Benefits Section Component
const BenefitsSection = () => {
  const textRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const [textVisible, setTextVisible] = useState(false)
  const [visualVisible, setVisualVisible] = useState(false)

  useEffect(() => {
    const observerOptions = { threshold: 0.1 }

    const textObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setTextVisible(true)
    }, observerOptions)

    const visualObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisualVisible(true)
    }, observerOptions)

    if (textRef.current) textObserver.observe(textRef.current)
    if (visualRef.current) visualObserver.observe(visualRef.current)

    return () => {
      textObserver.disconnect()
      visualObserver.disconnect()
    }
  }, [])

  const benefits = [
    {
      icon: <ShieldIcon />,
      title: 'Segurança com Supabase',
      description: 'Autenticação robusta e banco de dados seguro na nuvem. Seus dados protegidos com tecnologia de ponta.'
    },
    {
      icon: <ClockIcon />,
      title: 'Acesso em Qualquer Lugar',
      description: '100% online - acesse seu estoque de qualquer dispositivo, a qualquer momento, de qualquer lugar.'
    },
    {
      icon: <CardIcon />,
      title: 'Planos Acessíveis',
      description: 'Invista no controle do seu negócio com planos que cabem no seu bolso.'
    },
    {
      icon: <FlashIcon />,
      title: 'Interface Intuitiva',
      description: 'Design moderno e fácil de usar. Comece a gerenciar seu estoque em minutos.'
    }
  ]

  const techStack = [
    { icon: '⚛️', name: 'React' },
    { icon: '📘', name: 'TypeScript' },
    { icon: '🎨', name: 'Tailwind CSS' },
    { icon: '🔒', name: 'Supabase' }
  ]

  return (
    <section className="benefits" id="benefits">
      <div className="container">
        <div className="benefits-content">
          <div
            ref={textRef}
            className={`benefits-text animate-on-scroll ${textVisible ? 'visible' : ''}`}
          >
            <span className="section-badge">Benefícios</span>
            <h2 className="section-title">
              Por que escolher o <span className="gradient-text">EstoqueFácil</span>?
            </h2>
            <p className="section-subtitle">
              Uma solução desenvolvida pensando em simplicidade, privacidade e eficiência
            </p>
            <div className="benefits-list">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <div className="benefit-icon">{benefit.icon}</div>
                  <div className="benefit-text">
                    <h4>{benefit.title}</h4>
                    <p>{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            ref={visualRef}
            className={`benefits-visual animate-on-scroll ${visualVisible ? 'visible' : ''}`}
          >
            <div className="benefits-card">
              <div className="card-glow"></div>
              <div className="tech-stack">
                <h4>Tecnologias Utilizadas</h4>
                <div className="tech-items">
                  {techStack.map((tech, index) => (
                    <div key={index} className="tech-item">
                      <span className="tech-icon">{tech.icon}</span>
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="stats-showcase">
                <div className="showcase-stat">
                  <div className="showcase-number">24/7</div>
                  <div className="showcase-label">Disponível</div>
                </div>
                <div className="showcase-stat">
                  <div className="showcase-number">∞</div>
                  <div className="showcase-label">Produtos</div>
                </div>
                <div className="showcase-stat">
                  <div className="showcase-number">100%</div>
                  <div className="showcase-label">Seguro</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// CTA Section Component
const CTASection = () => {
  const contentRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    if (contentRef.current) observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="cta-section" id="cta">
      <div className="cta-bg">
        <div className="cta-gradient"></div>
        <div className="cta-pattern"></div>
      </div>
      <div className="container">
        <div
          ref={contentRef}
          className={`cta-content animate-on-scroll ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="cta-title">
            Pronto para simplificar seu <span className="gradient-text">gerenciamento de estoque</span>?
          </h2>
          <p className="cta-subtitle">Comece agora mesmo a organizar seu estoque de forma profissional!</p>
          <div className="cta-buttons">
            <a href="https://estoque-facil-novo.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-large">
              <span>Acessar EstoqueFácil</span>
              <ArrowRightIcon />
            </a>
          </div>
          <div className="cta-info">
            <div className="info-item">
              <CheckIcon />
              <span>Cadastro rápido e fácil</span>
            </div>
            <div className="info-item">
              <CheckIcon />
              <span>Seguro com Supabase</span>
            </div>
            <div className="info-item">
              <CheckIcon />
              <span>Suporte incluso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer Component
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <BoxIcon />
              <span>EstoqueFácil</span>
            </a>
            <p className="footer-description">
              Sistema de gerenciamento de inventário simples, intuitivo e 100% online.
            </p>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <h4>Navegação</h4>
              <ul>
                <li><a href="#features">Funcionalidades</a></li>
                <li><a href="#how-it-works">Como Funciona</a></li>
                <li><a href="#benefits">Benefícios</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Recursos</h4>
              <ul>
                <li><a href="#">Documentação</a></li>
                <li><a href="#">GitHub</a></li>
                <li><a href="#">Suporte</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 EstoqueFácil. Desenvolvido com ❤️ para facilitar seu dia a dia.</p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}

export default App
