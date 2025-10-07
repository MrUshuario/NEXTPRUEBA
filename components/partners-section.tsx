import { Card, CardContent } from "@/components/ui/card"

export function PartnersSection() {
  const partners = [
    {
      name: "ISTQB",
      badge: "Silver Partner",
      description:
        "Como partner oficial de ISTQB, el International Software Testing Qualifications Board, nos alineamos al registro práctico y estándares internacionales en el ámbito de las pruebas de software.",
    },
    {
      name: "XRay",
      badge: "Emerging Partner",
      description:
        "Nuestro partnership con XRay nos permite tener capacitación, implementación y servicios de gestión de pruebas, optimizando el ciclo de vida del testing, desde su inicio hasta su cierre.",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Partners</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {partners.map((partner, index) => (
            <Card key={index} className="border-2">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-2xl font-bold text-[#1a5490]">
                    {partner.name === "ISTQB" ? (
                      <div className="flex items-center gap-2">
                        <span className="text-red-600">ISTQB</span>
                        <span className="text-xs bg-gray-200 px-2 py-1 rounded">{partner.badge}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-green-600">⚡ XRAY</span>
                        <span className="text-xs bg-gray-200 px-2 py-1 rounded text-green-600">{partner.badge}</span>
                      </div>
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-3">{partner.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{partner.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
