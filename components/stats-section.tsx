export function StatsSection() {
  const stats = [
    { number: "2,224", label: "Incidencias Detectadas" },
    { number: "1,230", label: "Casos de Prueba Automatizados" },
    { number: "28,918", label: "Horas de Testing" },
    { number: "12,309", label: "Casos de Prueba Diseñados" },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-[#1a5490] mb-2">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
