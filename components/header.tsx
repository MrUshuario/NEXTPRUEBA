import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Facebook, Linkedin, Twitter } from "lucide-react"

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center">
            <div className="text-white font-bold text-2xl">
              <span className="bg-white text-[#1a5490] px-2 py-1 rounded">mtp</span>
              <span className="ml-2 text-sm">Métodos y tecnología</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#inicio" className="text-white hover:text-gray-200 transition-colors">
              Inicio
            </Link>
            <Link href="#servicios" className="text-white hover:text-gray-200 transition-colors">
              Servicios
            </Link>
            <Link href="#blog" className="text-white hover:text-gray-200 transition-colors">
              Blog
            </Link>
            <Link href="#personal" className="text-white hover:text-gray-200 transition-colors">
              Personal
            </Link>
            <Link href="#nosotros" className="text-white hover:text-gray-200 transition-colors">
              Nosotros
            </Link>
            <Link href="#contacto" className="text-white hover:text-gray-200 transition-colors">
              Contacto
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Link href="#" className="text-white hover:text-gray-200">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="text-white hover:text-gray-200">
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link href="#" className="text-white hover:text-gray-200">
                <Twitter className="w-4 h-4" />
              </Link>
            </div>
            <Button
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-[#1a5490]"
            >
              Portal de clientes
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
