import { useParams, Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import ParticleBackground from '../components/ParticleBackground'
import FloatingLeaves from '../components/FloatingLeaves'
import { SectionTitle, FadeUp } from '../components/AnimatedSection'
import FAQ from '../components/FAQ'
import ProductCard from '../components/ProductCard'
import { products, faqItems, whatsappLink } from '../data'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = products.find(p => p.slug === slug)
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedThickness, setSelectedThickness] = useState(0)

  if (!product) return <Navigate to="/produtos" replace />

  const related = products.filter(p => p.slug !== slug).slice(0, 3)
  const productFaq = faqItems.slice(0, 5)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

      {/* ═══════════ HERO HEADER ═══════════ */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-white via-green-50/30 to-white overflow-hidden pt-28 md:pt-32">
        <ParticleBackground />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-100/30 rounded-full blur-3xl translate-x-1/4 -translate-y-1/4" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <Link to="/" className="hover:text-green-600 transition-colors">Início</Link>
            <span>/</span>
            <Link to="/produtos" className="hover:text-green-600 transition-colors">Produtos</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Image */}
            <FadeUp>
              <div className="relative group">
                <div className="absolute -inset-4 bg-green-100/40 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-3xl shadow-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-green-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                    ♻️ 100% Reciclado
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Product info */}
            <div>
              <FadeUp delay={0.1}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 text-green-700 text-sm font-semibold rounded-full mb-4">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Pronta Entrega
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">{product.name}</h1>
                <p className="text-gray-500 text-base lg:text-lg leading-relaxed mb-8">{product.description}</p>
              </FadeUp>

              {/* Colors */}
              {product.colors.length > 0 && (
                <FadeUp delay={0.15}>
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">
                      Cor: <span className="text-green-600 normal-case font-semibold">{product.colors[selectedColor].name}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {product.colors.map((color, i) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(i)}
                          className={`w-10 h-10 rounded-xl border-2 transition-all duration-200 hover:scale-110 ${i === selectedColor ? 'border-green-600 ring-2 ring-green-200 scale-110' : 'border-gray-200'}`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                </FadeUp>
              )}

              {/* Thicknesses */}
              {product.thicknesses.length > 0 && (
                <FadeUp delay={0.2}>
                  <div className="mb-8">
                    <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Espessura</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.thicknesses.map((thick, i) => (
                        <button
                          key={thick}
                          onClick={() => setSelectedThickness(i)}
                          className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 ${i === selectedThickness ? 'bg-green-600 text-white shadow-lg shadow-green-600/30' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                        >
                          {thick}
                        </button>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              )}

              {/* Quick features */}
              <FadeUp delay={0.25}>
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {product.features.slice(0, 4).map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      {f}
                    </div>
                  ))}
                </div>
              </FadeUp>

              {/* CTA */}
              <FadeUp delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappLink(`Olá! Tenho interesse no ${product.name}${product.thicknesses.length > 0 ? ` (${product.thicknesses[selectedThickness]})` : ''} na cor ${product.colors[selectedColor]?.name || 'padrão'}. Poderia me enviar mais informações e valores?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-3 px-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all duration-200 shadow-lg shadow-green-600/30 hover:shadow-green-600/50"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Solicitar Orçamento
                  </a>
                  <Link
                    to="/contato"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-green-600 hover:text-green-600 transition-all duration-200"
                  >
                    Fale Conosco
                  </Link>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ DETAILED DESCRIPTION + SPECS ═══════════ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Long description */}
            <div className="lg:col-span-3">
              <FadeUp>
                <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6">Descrição Detalhada</h2>
                <p className="text-gray-600 text-base lg:text-lg leading-relaxed mb-8">{product.longDescription}</p>

                <h3 className="text-xl font-bold text-gray-900 mb-4">Características Completas</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {product.features.map((f) => (
                    <div key={f} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      <span className="text-gray-700 text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>

            {/* Specs + Applications sidebar */}
            <div className="lg:col-span-2 space-y-8">
              <FadeUp delay={0.1}>
                <div className="bg-gray-50 rounded-2xl p-6 lg:p-8 border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                    Especificações Técnicas
                  </h3>
                  <dl className="space-y-4">
                    {[
                      { label: 'Dimensão', value: product.specs.dimension },
                      { label: 'Densidade', value: product.specs.density },
                      { label: 'Temperatura', value: product.specs.temperature },
                      { label: 'Certificações', value: product.specs.certifications },
                    ].map((spec) => (
                      <div key={spec.label} className="flex items-start justify-between gap-4 pb-3 border-b border-gray-200 last:border-0 last:pb-0">
                        <dt className="text-sm text-gray-500 font-medium">{spec.label}</dt>
                        <dd className="text-sm text-gray-900 font-bold text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </FadeUp>

              <FadeUp delay={0.15}>
                <div className="bg-green-50 rounded-2xl p-6 lg:p-8 border border-green-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                    Aplicações Recomendadas
                  </h3>
                  <ul className="space-y-3">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                        <span className="text-sm text-gray-700">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              {/* Quick help box */}
              <FadeUp delay={0.2}>
                <div className="bg-gray-900 rounded-2xl p-6 lg:p-8 text-center">
                  <div className="text-3xl mb-3">💬</div>
                  <h3 className="text-white font-bold mb-2">Precisa de Ajuda?</h3>
                  <p className="text-gray-400 text-sm mb-5 leading-relaxed">Nossos especialistas estão prontos para ajudar você a escolher o melhor piso para o seu projeto.</p>
                  <a
                    href={whatsappLink(`Olá! Preciso de ajuda para escolher o melhor piso para meu projeto. Estava vendo o ${product.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-green-600 text-white font-bold text-sm rounded-xl hover:bg-green-700 transition-all"
                  >
                    Falar com Especialista
                  </a>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ FAQ DO PRODUTO ═══════════ */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <SectionTitle
            tag="Dúvidas"
            title="Perguntas Frequentes"
            subtitle="Tire suas dúvidas sobre este produto e nossos pisos em geral."
          />
          <div className="max-w-3xl mx-auto">
            <FAQ items={productFaq} />
          </div>
        </div>
      </section>

      {/* ═══════════ RELATED PRODUCTS ═══════════ */}
      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        <FloatingLeaves color="rgba(22,163,74,0.03)" count={6} />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
          <SectionTitle
            tag="Veja Também"
            title="Outros Produtos"
            subtitle="Conheça as outras soluções da ZION Floor para o seu projeto."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-16 md:py-20 bg-gray-900">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 text-center">
          <FadeUp>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4">Gostou do {product.name}?</h2>
            <p className="text-gray-400 text-base md:text-lg mb-8 max-w-2xl mx-auto">Solicite agora seu orçamento personalizado e receba uma proposta em até 24 horas.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappLink(`Olá! Gostaria de um orçamento para o ${product.name}. Podem me enviar mais detalhes?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/30"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Solicitar Orçamento pelo WhatsApp
              </a>
              <Link
                to="/produtos"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-600 text-gray-300 font-bold rounded-xl hover:border-green-500 hover:text-white transition-all"
              >
                Ver Todos os Produtos
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </motion.div>
  )
}
