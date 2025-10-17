import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground mb-6 leading-tight text-balance">
            Elegância encontra funcionalidade
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-mono mb-12 max-w-2xl mx-auto text-pretty">
            Transforme seu espaço com móveis sofisticados que combinam design atemporal e qualidade excepcional
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono">
              Explorar Coleção
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="font-mono bg-transparent">
              Agendar Consulta
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-20 relative">
          <div className="aspect-[16/9] md:aspect-[21/9] rounded-sm overflow-hidden bg-muted">
            <img src="/modern-luxury-living-room-with-designer-furniture.jpg" alt="Sala de estar luxuosa" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
