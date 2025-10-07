"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ClientsSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const clients = [
    [
      { name: "Volkswagen", logo: "/volkswagen-logo.png" },
      { name: "Actinver", logo: "/actinver-logo.jpg" },
      { name: "BanCopper", logo: "/abstract-bank-logo.png" },
      { name: "BAZ", logo: "/baz-bank-logo.jpg" },
      { name: "BBVA", logo: "/bbva-logo.png" },
      { name: "Edenred", logo: "/edenred-logo.jpg" },
    ],
    [
      { name: "GNP", logo: "/gnp-insurance-logo.jpg" },
      { name: "Intercam", logo: "/intercam-logo.jpg" },
      { name: "INTUS", logo: "/intus-logo.jpg" },
      { name: "PROSA", logo: "/prosa-logo.jpg" },
      { name: "Santander", logo: "/santander-logo.png" },
      { name: "Televisa", logo: "/televisa-logo.jpg" },
    ],
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Clientes</h2>
        <p className="text-center text-gray-600 mb-12">Trabajamos con las mejores empresas</p>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {clients.map((slideClients, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                    {slideClients.map((client, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center grayscale hover:grayscale-0 transition-all"
                      >
                        <img src={client.logo || "/placeholder.svg"} alt={client.name} className="max-h-16 w-auto" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4"
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4"
            onClick={() => setCurrentSlide((prev) => Math.min(clients.length - 1, prev + 1))}
            disabled={currentSlide === clients.length - 1}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  )
}
