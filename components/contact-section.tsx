import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail } from "lucide-react"

export function ContactSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">¿Hablamos?</h2>
          <p className="text-center text-gray-600 mb-12">
            Si necesitas más información o tienes dudas sobre nuestros servicios, llena el siguiente formulario y nos
            pondremos en contacto contigo.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold text-xl mb-6">Otras formas de contacto:</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#1a5490]" />
                  <a href="tel:+525552861461" className="text-gray-700 hover:text-[#1a5490]">
                    +52 55 5286 1461
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#1a5490]" />
                  <a href="mailto:contacto@mtpinternational.mx" className="text-gray-700 hover:text-[#1a5490]">
                    contacto@mtpinternational.mx
                  </a>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <Input placeholder="Nombre" />
              <Input type="email" placeholder="Email" />
              <Input placeholder="Empresa" />
              <Textarea placeholder="Mensaje" rows={4} />
              <Button className="w-full bg-[#1a5490] hover:bg-[#134070]">Enviar mensaje</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
