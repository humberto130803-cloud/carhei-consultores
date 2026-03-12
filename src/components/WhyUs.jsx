import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function WhyUs() {
  return (
    <section className="relative py-24 px-6 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-blue-600/10" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(59,130,246,0.8) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {siteConfig.whyUs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-heading font-bold text-5xl md:text-6xl bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent mb-2">
                {item.stat}
              </div>
              <div className="font-body text-slate-300 text-sm">{item.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Why us content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-blue-400 text-sm font-semibold tracking-widest uppercase mb-4">
              ¿Por Qué Elegirnos?
            </p>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6 leading-tight">
              Su socio estratégico
              <span className="block text-transparent bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text">
                en talento humano.
              </span>
            </h2>
            <p className="font-body text-slate-300 text-lg leading-relaxed">
              En Carhei Consultores entendemos que cada empresa es única. Por eso no aplicamos soluciones genéricas: diseñamos estrategias de RRHH a la medida de su cultura, sus objetivos y su realidad operativa.
            </p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                title: 'Diagnóstico personalizado',
                desc: 'Comenzamos cada proyecto con un análisis profundo de su organización antes de proponer cualquier solución.',
              },
              {
                title: 'Metodología probada',
                desc: 'Combinamos mejores prácticas internacionales con conocimiento del mercado laboral panameño.',
              },
              {
                title: 'Cumplimiento garantizado',
                desc: 'Todo nuestro trabajo está alineado con el Código de Trabajo y las normativas del MITRADEL.',
              },
              {
                title: 'Acompañamiento continuo',
                desc: 'No desaparecemos tras entregar el proyecto — seguimos siendo su aliado estratégico.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-blue-500/30 transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-white text-sm mb-1">{item.title}</h4>
                  <p className="font-body text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
