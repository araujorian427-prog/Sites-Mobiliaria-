import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const products = [
  {
    name: "Sofá Modular Copenhagen",
    price: "R$ 12.900",
    image: "/modern-modular-sofa-beige.jpg",
    category: "Sala de Estar",
  },
  {
    name: "Mesa de Jantar Oslo",
    price: "R$ 8.500",
    image: "/wooden-dining-table-modern.jpg",
    category: "Jantar",
  },
  {
    name: "Poltrona Stockholm",
    price: "R$ 4.200",
    image: "/modern-accent-chair-leather.jpg",
    category: "Sala de Estar",
  },
  {
    name: "Escrivaninha Helsinki",
    price: "R$ 5.800",
    image: "/minimalist-office-desk-wood.jpg",
    category: "Escritório",
  },
  {
    name: "Cama Bergen",
    price: "R$ 9.200",
    image: "/upholstered-bed-modern-luxury.jpg",
    category: "Quarto",
  },
  {
    name: "Estante Malmö",
    price: "R$ 6.400",
    image: "/modern-bookshelf-wood-metal.jpg",
    category: "Escritório",
  },
]

export function FeaturedProducts() {
  return (
    <section id="produtos" className="py-20 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Produtos em Destaque</h2>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Peças exclusivas que definem o padrão de excelência em design de interiores
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card
              key={product.name}
              className="group cursor-pointer overflow-hidden border-0 bg-card hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">
                  {product.category}
                </p>
                <h3 className="text-xl font-serif text-card-foreground mb-3">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-mono text-foreground">{product.price}</span>
                  <Button variant="ghost" size="sm" className="font-mono">
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="font-mono bg-transparent">
            Ver Todos os Produtos
          </Button>
        </div>
      </div>
    </section>
  )
}
