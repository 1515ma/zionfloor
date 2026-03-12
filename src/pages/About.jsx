import { motion } from 'framer-motion'
import { SectionTitle, FadeUp } from '../components/AnimatedSection'
import { differentials, whatsappLink } from '../data'

const timeline = [
  { year: '2014', text: 'Fundação da ZION Floor com foco em pisos reciclados.' },
  { year: '2016', text: 'Primeira linha de pisos industriais modulares.' },
  { year: '2019', text: 'Expansão para todo o território nacional.' },
  { year: '2022', text: '500+ projetos instalados em academias, escolas e condomínios.' },
  { year: '2025', text: 'Referência em pisos de borracha reciclada no Brasil.' },
]

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24"
    >
      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-green-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            tag="Sobre Nós"
            title="Conheça a ZION Floor"
            subtitle="Desde o início, nossa missão é oferecer soluções em pisos de borracha reciclada que combinam qualidade, sustentabilidade e inovação."
          />
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <div className="relative">
                <div className="absolute -inset-4 bg-green-100/50 rounded-3xl blur-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80"
                  alt="Fábrica ZION Floor"
                  className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
                />
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div>
                <span className="inline-block px-4 py-1.5 bg-green-50 text-green-700 text-sm font-semibold rounded-full mb-4">
                  Nossa História
                </span>
                <h2 className="text-3xl font-black text-gray-900 mb-6">
                  Transformando Borracha em Soluções Sustentáveis
                </h2>
                <p className="text-gray-500 leading-relaxed mb-4">
                  A ZION Floor nasceu com o propósito de transformar borracha reciclada em pisos de alta performance. Acreditamos que é possível combinar alta resistência, segurança e sustentabilidade em um único produto.
                </p>
                <p className="text-gray-500 leading-relaxed mb-4">
                  Nossos pisos são fabricados com 100% de borracha reciclada, contribuindo para a economia circular e reduzindo o impacto ambiental. Atendemos projetos em academias, playgrounds, condomínios, escolas e áreas esportivas em todo o Brasil.
                </p>
                <p className="text-gray-500 leading-relaxed">
                  Com foco em qualidade e durabilidade, a ZION Floor se consolidou como referência no mercado de pisos de borracha reciclada, investindo constantemente em inovação e tecnologia.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            tag="Nossos Valores"
            title="O que nos Move"
          />
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '🌱', title: 'Sustentabilidade', text: 'Compromisso com o meio ambiente através da reciclagem de borracha.' },
              { icon: '🏆', title: 'Qualidade', text: 'Pisos de alta performance que superam expectativas.' },
              { icon: '🤝', title: 'Confiança', text: 'Parceria sólida com nossos clientes em cada projeto.' },
            ].map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.1}>
                <div className="text-center bg-white p-8 rounded-2xl border border-gray-100">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm">{v.text}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            tag="Trajetória"
            title="Nossa Linha do Tempo"
          />
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-green-200" />
            {timeline.map((item, i) => (
              <FadeUp key={item.year} delay={i * 0.1}>
                <div className="relative flex gap-6 mb-8 last:mb-0">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-black text-xs flex-shrink-0 z-10 shadow-lg shadow-green-600/25">
                    {item.year}
                  </div>
                  <div className="pt-2.5">
                    <p className="text-gray-700 font-medium">{item.text}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            tag="Diferenciais"
            title="Por que Escolher a ZION Floor"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {differentials.map((diff, i) => (
              <FadeUp key={diff.title} delay={i * 0.08}>
                <div className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-lg transition-all duration-300 group">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {diff.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{diff.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{diff.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FadeUp>
            <h2 className="text-3xl font-black text-gray-900 mb-4">
              Vamos Construir Juntos?
            </h2>
            <p className="text-gray-500 mb-8">
              Entre em contato e descubra como a ZION Floor pode transformar seu projeto.
            </p>
            <a
              href={whatsappLink('Olá! Gostaria de saber mais sobre a ZION Floor.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/25"
            >
              Falar com a ZION Floor
            </a>
          </FadeUp>
        </div>
      </section>
    </motion.div>
  )
}
