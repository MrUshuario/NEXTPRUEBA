export function Footer() {
  return (
    <footer className="bg-[#1a5490] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">MTP Métodos y tecnología</h3>
            <p className="text-sm text-gray-300">
              Av. de los Insurgentes 819 Piso 5<br />
              Colonia Ampliación Nápoles
              <br />
              C.P. 03824
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">MÉXICO</h4>
            <ul className="text-sm space-y-2 text-gray-300">
              <li>Ciudad de México</li>
              <li>Querétaro</li>
              <li>Hidalgo</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">ESPAÑA</h4>
            <ul className="text-sm space-y-2 text-gray-300">
              <li>Madrid</li>
              <li>Alicante</li>
              <li>Sevilla</li>
              <li>Almería</li>
              <li>Barcelona</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">BRASIL</h4>
            <ul className="text-sm space-y-2 text-gray-300">
              <li>São Paulo</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-300">© 2025 MTP International. Todos los derechos reservados.</div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-300 hover:text-white">
              Denuncia
            </a>
            <a href="#" className="text-gray-300 hover:text-white">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
