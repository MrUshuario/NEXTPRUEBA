import { Card, CardContent } from "@/components/ui/card"
import { Microscope, FlaskConical, UserCheck, Handshake } from "lucide-react"

export function WhyMtpSection() {
  const reasons = [
    {
      icon: Microscope,
      title: "Metodología",
      description:
        "Trabajamos con metodologías ágiles para asegurar entregas rápidas, adaptables y alineadas con las necesidades del negocio.",
    },
    {
      icon: FlaskConical,
      title: "Laboratorio",
      description:
        "Contamos con un laboratorio para realizar pruebas exhaustivas con diversos modelos, géneros, sistemas operativos.",
    },
    {
      icon: UserCheck,
      title: "Personalización",
      description: "Realizamos un análisis de necesidades únicas y diseñamos soluciones que se adaptan a tu proyecto.",
    },
    {
      icon: Handshake,
      title: "Compromiso",
      description:
        "Nos comprometemos con relaciones duraderas y exitosas con nuestros clientes, brindando soporte continuo.",
    },
  ]

  return (
    <section className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=600&width=1920&query=technology data center servers)",
        }}
      >
        <div className="absolute inset-0 bg-[#1a5490]/85" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">¿Por qué MTP?</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card key={index} className="bg-white">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="bg-cyan-100 p-4 rounded-full">
                      <Icon className="w-8 h-8 text-cyan-600" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-3 text-gray-900">{reason.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{reason.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
