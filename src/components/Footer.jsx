import { siteConfig } from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-white/10 bg-[#060914] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <span className="font-heading font-bold text-white text-lg leading-none">C</span>
              </div>
              <div>
                <p className="font-heading font-bold text-white text-base leading-tight">Carhei Consultores</p>
                <p className="text-[10px] text-blue-400 tracking-widest uppercase leading-tight">Consultoría de RRHH</p>
              </div>
            </div>
            <p className="font-body text-slate-400 text-sm leading-relaxed">
              Transformamos el talento humano en ventaja competitiva para su empresa. Costa del Este, Panamá.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 tracking-wide uppercase">Contacto</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-slate-400 text-sm font-body">
                <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:+507${siteConfig.phone}`} className="hover:text-white transition-colors">+507 {siteConfig.phone}</a>
              </li>
              <li className="flex items-start gap-2 text-slate-400 text-sm font-body">
                <svg className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Prime Time Tower, Piso 7, Of. 7-C<br />Costa del Este, Panamá</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400 text-sm font-body">
                <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Lun–Vie: 8:00 a.m. – 5:00 p.m.
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-4 tracking-wide uppercase">Navegación</h4>
            <ul className="space-y-2">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Quiénes Somos', href: '#nosotros' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Ubicación', href: '#ubicacion' },
                { label: 'Contacto', href: '#contacto' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="font-body text-slate-400 text-sm hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-body">
          <p>© {year} Carhei Consultores. Todos los derechos reservados.</p>
          <a
            href="https://axiomsais.org"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-300 transition-colors"
          >
            Desarrollado por Axiom Software &amp; AI Solutions
          </a>
        </div>
      </div>
    </footer>
  )
}
