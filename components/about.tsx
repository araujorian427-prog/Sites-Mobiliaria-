export function About() {
  return (
    <section id="sobre" className="py-20 px-4 lg:px-8 bg-secondary">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Criando espaços que inspiram</h2>
            <div className="space-y-4 text-muted-foreground font-mono leading-relaxed">
              <p>
                Há mais de 20 anos, a Elegance Home tem sido sinônimo de excelência em mobiliário de luxo. Nossa missão
                é transformar ambientes em experiências únicas através de peças que combinam design atemporal e
                funcionalidade impecável.
              </p>
              <p>
                Cada móvel é cuidadosamente selecionado ou desenvolvido em parceria com designers renomados, garantindo
                que você tenha acesso ao que há de melhor em design de interiores.
              </p>
              <p>
                Trabalhamos com materiais sustentáveis e processos que respeitam o meio ambiente, porque acreditamos que
                luxo e responsabilidade podem caminhar juntos.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-sm overflow-hidden bg-muted">
              <img src="/luxury-furniture-showroom.png" alt="Showroom" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[3/4] rounded-sm overflow-hidden bg-muted mt-8">
              <img src="/craftsman-making-wooden-furniture.jpg" alt="Artesão" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
