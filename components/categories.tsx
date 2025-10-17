import { Card } from "@/components/ui/card"

const categories = [
  {
    name: "Sala de Estar",
    image: "/modern-living-room-furniture-sofa.jpg",
    count: "24 produtos",
  },
  {
    name: "Quarto",
    image: "/luxury-bedroom-furniture-bed.jpg",
    count: "18 produtos",
  },
  {
    name: "Escritório",
    image: "/modern-office-desk-and-chair.jpg",
    count: "15 produtos",
  },
  {
    name: "Jantar",
    image: "/elegant-dining-table-and-chairs.jpg",
    count: "12 produtos",
  },
]

export function Categories() {
  return (
    <section className="py-20 px-4 lg:px-8 bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Nossas Categorias</h2>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Descubra móveis cuidadosamente selecionados para cada ambiente da sua casa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer overflow-hidden border-0 bg-card hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif text-card-foreground mb-2">{category.name}</h3>
                <p className="text-sm text-muted-foreground font-mono">{category.count}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
