import { Award, ClipboardCheck, Settings } from "lucide-react"

export function CertificationsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Certificaciones</h2>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                MTP es la primera empresa en el mundo certificada en <strong>TMM Nivel 5</strong>, lo que nos permite
                optimizar los procesos de pruebas siguiendo las mejores prácticas de la industria para garantizar
                certificados como <strong>Scrum Masters</strong>, para integrar una metodología ágil en proyectos.
              </p>

              <p>
                Además, contamos con certificaciones en seguridad como{" "}
                <strong>Cybersecurity Analyst (ICCA), Cybersecurity Audit (ISCA)</strong> y{" "}
                <strong>Cybersecurity Ethical Hacker (ICEH)</strong>, entre otras. Así mismo, <strong>CMMI</strong> nos
                permite aplicar las mejores prácticas de desarrollo de nuestros proyectos.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full h-96 flex items-center justify-center">
              <div
                className="absolute inset-0 bg-cover bg-center rounded-lg"
                style={{
                  backgroundImage:
                    "url(/placeholder.svg?height=400&width=500&query=professional certifications technology)",
                }}
              >
                <div className="absolute inset-0 bg-[#1a5490]/20 rounded-lg" />
              </div>

              <div className="relative z-10 flex items-center justify-center gap-8">
                <div className="bg-white/90 p-6 rounded-full shadow-lg">
                  <Award className="w-12 h-12 text-[#1a5490]" />
                </div>
                <div className="bg-white/90 p-6 rounded-full shadow-lg">
                  <ClipboardCheck className="w-12 h-12 text-[#1a5490]" />
                </div>
                <div className="bg-white/90 p-6 rounded-full shadow-lg">
                  <Settings className="w-12 h-12 text-[#1a5490]" />
                </div>
              </div>

              <div className="absolute top-4 right-4 w-4 h-4 bg-cyan-400 rounded-full animate-pulse" />
              <div
                className="absolute bottom-4 right-12 w-4 h-4 bg-cyan-400 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
