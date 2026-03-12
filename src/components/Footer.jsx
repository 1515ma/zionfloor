import { Link } from 'react-router-dom'
import { products, segments, whatsappLink, WHATSAPP_NUMBER } from '../data'

export default function Footer() {
  return (
    <footer className="bg-white text-gray-500 relative overflow-hidden border-t border-gray-100">

      {/* CTA strip */}
      <div className="border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-1">Fale com um Especialista</h3>
              <p className="text-gray-400 text-sm md:text-base">Atendimento rápido e personalizado pelo WhatsApp.</p>
            </div>
            <a
              href={whatsappLink('Olá! Gostaria de falar com um especialista sobre pisos ZION Floor.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-600/20 hover:shadow-green-600/40 flex-shrink-0"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Falar Agora no WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-black text-gray-900">ZION<span className="text-green-600">Floor</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-6">
              Líder em pisos de borracha reciclada de alta performance. Há mais de 10 anos transformando
              espaços com soluções sustentáveis, duráveis e seguras para academias, playgrounds, condomínios
              e áreas esportivas em todo o Brasil.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { icon: '♻️', label: '100% Reciclado' },
                { icon: '🇧🇷', label: 'Nacional' },
                { icon: '🏭', label: 'Fábrica Própria' },
                { icon: '🛡️', label: 'Garantia' },
              ].map((badge) => (
                <div key={badge.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-lg text-xs text-gray-500">
                  <span className="text-sm">{badge.icon}</span>
                  {badge.label}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex gap-2">
              {[
                { name: 'Instagram', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/> },
                { name: 'Facebook', icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/> },
                { name: 'YouTube', icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/> },
              ].map(({ name, icon }) => (
                <a key={name} href="#" className="w-9 h-9 bg-gray-50 border border-gray-100 hover:bg-green-600 hover:border-green-600 rounded-lg flex items-center justify-center transition-all duration-200 group" title={name}>
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">{icon}</svg>
                </a>
              ))}
            </div>
          </div>

          {/* Products column */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-4">Produtos</h4>
            <ul className="space-y-2.5">
              {products.map(p => (
                <li key={p.slug}>
                  <Link to={`/produtos/${p.slug}`} className="text-sm text-gray-400 hover:text-green-600 transition-colors duration-200">{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Segments column */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-4">Segmentos</h4>
            <ul className="space-y-2.5">
              {segments.slice(0, 6).map(s => (
                <li key={s.label} className="text-sm text-gray-400">{s.icon} {s.label}</li>
              ))}
            </ul>
          </div>

          {/* Institutional column */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-4">Institucional</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Início' },
                { to: '/produtos', label: 'Produtos' },
                { to: '/galeria', label: 'Galeria' },
                { to: '/sobre', label: 'Sobre Nós' },
                { to: '/contato', label: 'Contato' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-gray-400 hover:text-green-600 transition-colors duration-200">{link.label}</Link>
                </li>
              ))}
            </ul>

            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mt-6 mb-4">Contato</h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-gray-400 flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>
                WhatsApp Comercial
              </li>
              <li className="text-sm text-gray-400 flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/></svg>
                contato@zionfloor.com.br
              </li>
              <li className="text-sm text-gray-400 flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                São Paulo, SP — Brasil
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs text-center md:text-left">
            © {new Date().getFullYear()} ZION Floor — Pisos de Borracha Reciclada. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <span>Fabricação 100% nacional</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Entrega para todo o Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
