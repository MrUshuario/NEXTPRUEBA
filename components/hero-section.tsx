export function HeroSection() {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/placeholder.svg?height=600&width=1920&query=professional business team meeting in modern office)",
        }}
      >
        <div className="absolute inset-0 bg-[#1a5490]/70" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-balance">
          Digital Business
          <br />
          Assurance
        </h1>
      </div>
    </section>
  )
}
