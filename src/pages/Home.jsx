import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ParticleBackground from '../components/ParticleBackground'
import FloatingLeaves from '../components/FloatingLeaves'
import { SectionTitle, FadeUp } from '../components/AnimatedSection'
import ProductCard from '../components/ProductCard'
import FloorCalculator from '../components/FloorCalculator'
import FAQ from '../components/FAQ'
import BeforeAfterSlider from '../components/BeforeAfterSlider'
import { products, segments, differentials, faqItems, testimonials, processSteps, whatsappLink } from '../data'

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative flex items-center overflow-hidden bg-gradient-to-br from-white via-green-50/40 to-white pt-24 pb-8">
        <ParticleBackground />
        <FloatingLeaves />

        {/* Decorative blobs */}
        <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-green-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-50/60 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-green-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

        {/* Animated leaf SVGs */}
        {[
          { top: '8rem', left: '3%', size: 'w-24 h-24', delay: '0s', opacity: 'text-green-200/30' },
          { bottom: '15%', right: '5%', size: 'w-20 h-20', delay: '1.5s', opacity: 'text-green-200/25' },
          { top: '40%', left: '8%', size: 'w-14 h-14', delay: '0.8s', opacity: 'text-green-300/20' },
          { top: '25%', right: '12%', size: 'w-16 h-16', delay: '2s', opacity: 'text-green-200/20' },
          { bottom: '30%', left: '15%', size: 'w-12 h-12', delay: '1.2s', opacity: 'text-green-300/15' },
        ].map((pos, i) => (
          <svg key={i} className={`absolute ${pos.size} ${pos.opacity} animate-pulse`} style={{ top: pos.top, bottom: pos.bottom, left: pos.left, right: pos.right, animationDelay: pos.delay, animationDuration: '4s' }} fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/>
          </svg>
        ))}

        <div className="relative z-10 w-full">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 md:py-14">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full text-green-700 text-sm font-semibold mb-6">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Pisos de Borracha Reciclada de Alta Performance
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 leading-[1.05] mb-6"
                >
                  Pisos de Borracha de{' '}
                  <span className="text-green-600 relative">
                    Alta Performance
                    <motion.div
                      className="absolute -bottom-1 left-0 h-1.5 bg-green-300/40 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 1, duration: 0.8 }}
                    />
                  </span>{' '}
                  para Projetos Profissionais
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-base sm:text-lg lg:text-xl text-gray-500 mb-8 max-w-2xl leading-relaxed"
                >
                  Soluções duráveis e sustentáveis fabricadas 100% com borracha reciclada para academias,
                  playgrounds, condomínios, escolas e áreas esportivas em todo o Brasil.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <a
                    href={whatsappLink('Olá! Gostaria de solicitar um orçamento para pisos ZION Floor.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-600/30 hover:shadow-green-600/50 hover:-translate-y-0.5 text-base"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Solicitar Orçamento no WhatsApp
                  </a>
                  <Link
                    to="/produtos"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-green-600 hover:text-green-600 transition-all duration-200"
                  >
                    Ver Produtos
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gray-100"
                >
                  {[
                    { value: '100%', label: 'Borracha Reciclada' },
                    { value: '500+', label: 'Projetos Entregues' },
                    { value: '10+', label: 'Anos de Experiência' },
                    { value: '7', label: 'Cores Disponíveis' },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-2xl lg:text-3xl font-black text-green-600">{stat.value}</div>
                      <div className="text-xs sm:text-sm text-gray-400 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Hero Image */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="hidden lg:block"
              >
                <div className="relative">
                  <div className="absolute -inset-6 bg-green-200/30 rounded-3xl blur-2xl" />
                  <img
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                    alt="Piso de borracha ZION Floor instalado em academia"
                    className="relative rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]"
                  />
                  <motion.div
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                    className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100"
                  >
                    <div className="text-3xl mb-1">♻️</div>
                    <div className="text-sm font-bold text-gray-900">100% Reciclado</div>
                    <div className="text-xs text-gray-400">Sustentável</div>
                  </motion.div>
                  <motion.div
                    animate={{ y: [5, -5, 5] }}
                    transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
                    className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                  >
                    <div className="text-2xl mb-1">💪</div>
                    <div className="text-sm font-bold text-gray-900">Alta Resistência</div>
                    <div className="text-xs text-gray-400">+10 anos de vida útil</div>
                  </motion.div>
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                    className="absolute top-1/2 -right-8 bg-green-600 text-white rounded-2xl shadow-xl p-4"
                  >
                    <div className="text-lg font-black">500+</div>
                    <div className="text-xs text-green-100">Projetos</div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>



      {/* ═══════════ ABOUT / SEGMENTS ═══════════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'radial-gradient(circle, #16a34a 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <FloatingLeaves color="rgba(22,163,74,0.04)" count={10} />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
          <SectionTitle
            tag="Sobre a ZION Floor"
            title="Soluções em Pisos de Borracha Reciclada"
            subtitle="A ZION Floor oferece pisos de borracha reciclada de alta performance, combinando durabilidade, sustentabilidade e excelência para os mais diversos projetos profissionais. São mais de 10 anos atendendo academias, playgrounds, condomínios e centros esportivos em todo o Brasil."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {segments.map((seg, i) => (
              <FadeUp key={seg.label} delay={i * 0.06}>
                <div className="text-center p-5 md:p-8 rounded-2xl bg-gray-50 hover:bg-green-50 transition-all duration-300 group cursor-default hover:shadow-lg hover:-translate-y-1">
                  <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {seg.icon}
                  </div>
                  <div className="text-sm md:text-base font-bold text-gray-700 group-hover:text-green-700 transition-colors mb-1">
                    {seg.label}
                  </div>
                  <p className="text-xs md:text-sm text-gray-400 leading-relaxed hidden sm:block">{seg.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Extra about content */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: '🌍', title: 'Sustentabilidade Real', text: 'Cada m² de piso ZION Floor evita que aproximadamente 5 pneus sejam descartados de forma irregular no meio ambiente. Escolher nossos produtos é escolher um futuro mais sustentável.' },
              { icon: '🏭', title: 'Fabricação Própria', text: 'Toda nossa produção é feita em fábrica própria, com rigoroso controle de qualidade em cada etapa. Da matéria-prima ao produto final, garantimos excelência.' },
              { icon: '🚚', title: 'Entrega Nacional', text: 'Atendemos todo o Brasil com logística eficiente. Pisos prontos para expedição em 5 a 10 dias úteis com embalagem reforçada para garantir que o produto chegue perfeito.' },
            ].map((item, i) => (
              <FadeUp key={item.title} delay={i * 0.1}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRODUCTS ═══════════ */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-green-50/50 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
          <SectionTitle
            tag="Nossos Produtos"
            title="Pisos para Cada Necessidade"
            subtitle="Linha completa de pisos de borracha reciclada para diferentes aplicações e ambientes. Escolha o modelo ideal para o seu projeto."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product, i) => (
              <ProductCard key={product.slug} product={product} index={i} />
            ))}
          </div>

          <FadeUp>
            <div className="text-center mt-12">
              <Link
                to="/produtos"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-green-600 text-green-600 font-bold rounded-xl hover:bg-green-600 hover:text-white transition-all duration-300 shadow-md"
              >
                Ver Todos os Produtos
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════ HOW IT WORKS ═══════════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            tag="Como Funciona"
            title="Do Contato à Instalação"
            subtitle="Processo simples e transparente para transformar seu espaço com pisos de alta performance."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {processSteps.map((item, i) => (
              <FadeUp key={item.step} delay={i * 0.1}>
                <div className="relative text-center p-6 md:p-8 rounded-2xl bg-gray-50 hover:bg-green-50 transition-all duration-300 group hover:shadow-lg hover:-translate-y-1">
                  <div className="text-5xl font-black text-green-600/20 group-hover:text-green-600/40 transition-colors mb-4">{item.step}</div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition-colors">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  {i < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 text-green-300 text-2xl">→</div>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CALCULATOR ═══════════ */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <FloorCalculator />
        </div>
      </section>

      {/* ═══════════ DIFFERENTIALS ═══════════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <FloatingLeaves color="rgba(22,163,74,0.035)" count={8} />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
          <SectionTitle
            tag="Por que ZION Floor?"
            title="Diferenciais que Fazem a Diferença"
            subtitle="Qualidade, inovação e sustentabilidade em cada placa que fabricamos."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {differentials.map((diff, i) => (
              <FadeUp key={diff.title} delay={i * 0.06}>
                <div className="bg-gray-50 p-6 lg:p-8 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {diff.icon}
                  </div>
                  <h3 className="text-base lg:text-lg font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">{diff.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{diff.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ BEFORE / AFTER PROJECTS ═══════════ */}
      <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            tag="Nossos Projetos"
            title="Antes e Depois"
            subtitle="Veja a transformação dos espaços com pisos ZION Floor. Arraste para comparar."
          />

          <div className="grid md:grid-cols-2 gap-8">
            <FadeUp>
              <div>
                <BeforeAfterSlider
                  before="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80"
                  after="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80"
                />
                <p className="text-center text-sm text-gray-500 mt-3 font-medium">Academia CrossFit Arena — São Paulo, SP</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div>
                <BeforeAfterSlider
                  before="https://images.unsplash.com/photo-1577412647305-991150c7d163?w=800&q=80"
                  after="https://images.unsplash.com/photo-1564429238961-bf8f8be6a793?w=800&q=80"
                />
                <p className="text-center text-sm text-gray-500 mt-3 font-medium">Playground Condomínio Parque Verde — Curitiba, PR</p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-50/40 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
          <SectionTitle
            tag="Depoimentos"
            title="O que Nossos Clientes Dizem"
            subtitle="A satisfação dos nossos clientes é a nossa maior conquista."
          />

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.08}>
                <div className="bg-gray-50 p-6 lg:p-8 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex gap-5">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-green-600 flex items-center justify-center text-white font-black text-lg">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                    <div className="mt-auto">
                      <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                      <p className="text-gray-400 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            <div className="lg:col-span-2">
              <FadeUp>
                <span className="inline-block px-4 py-1.5 bg-green-50 text-green-700 text-sm font-semibold rounded-full mb-4">FAQ</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4">Perguntas Frequentes</h2>
                <p className="text-gray-500 text-base lg:text-lg mb-8 leading-relaxed">Tire suas dúvidas sobre nossos pisos de borracha reciclada. Se não encontrar a resposta, fale com um especialista.</p>
                <a
                  href={whatsappLink('Olá! Tenho uma dúvida sobre os pisos ZION Floor.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold text-sm rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/25"
                >
                  Falar com Especialista
                </a>
              </FadeUp>
            </div>
            <div className="lg:col-span-3">
              <FAQ items={faqItems} />
            </div>
          </div>
          <div className="lg:hidden text-center mt-8">
            <a
              href={whatsappLink('Olá! Tenho uma dúvida sobre os pisos ZION Floor.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-bold text-sm rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/25"
            >
              Falar com Especialista
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA FINAL ═══════════ */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <FadeUp>
            <div className="relative bg-gray-900 rounded-3xl overflow-hidden px-6 sm:px-10 py-16 md:px-20 md:py-24 text-center">
              <div className="absolute top-0 right-0 w-80 h-80 bg-green-600/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-600/15 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-green-600/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

              <div className="relative z-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-block px-4 py-1.5 bg-green-600/20 text-green-400 text-sm font-semibold rounded-full mb-6">
                    Solicite Agora
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                    Pronto para Transformar seu Espaço?
                  </h2>
                  <p className="text-gray-400 text-base md:text-lg mb-10 max-w-3xl mx-auto leading-relaxed">
                    Solicite agora seu orçamento personalizado e descubra a solução ideal para o seu projeto.
                    Atendimento rápido e consultoria gratuita.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href={whatsappLink('Olá! Gostaria de receber uma proposta personalizada para pisos ZION Floor.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-green-600 text-white font-bold text-lg rounded-xl hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-600/30 hover:-translate-y-0.5"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      Receber Proposta pelo WhatsApp
                    </a>
                    <Link
                      to="/contato"
                      className="inline-flex items-center justify-center gap-2 px-10 py-5 border-2 border-gray-600 text-gray-300 font-bold text-lg rounded-xl hover:border-green-500 hover:text-white transition-all duration-200"
                    >
                      Fale Conosco
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </motion.div>
  )
}
