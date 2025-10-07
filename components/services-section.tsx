import { Card } from "@/components/ui/card"

export function ServicesSection() {
  const services = [
    { title: "Consultoría", image: "/business-consulting-technology.jpg" },
    { title: "Agile Testing", image: "/agile-software-testing.jpg" },
    { title: "Automation Testing", image: "/automation-testing-code.jpg" },
    { title: "Data Testing", image: "/data-testing-analytics.jpg" },
    { title: "Mobile Testing", image: "/mobile-app-testing.png" },
    { title: "Security Testing", image: "/cybersecurity-testing.jpg" },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Servicios</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="relative h-64 overflow-hidden group cursor-pointer border-0 rounded-none">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              >
                <div className="absolute inset-0 bg-[#1a5490]/60 group-hover:bg-[#1a5490]/70 transition-colors" />
              </div>
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white text-center">{service.title}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
