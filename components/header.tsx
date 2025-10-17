"use client"

import { useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary" />
            <span className="text-2xl font-serif text-foreground">Elegance Home</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
              Início
            </a>
            <a href="#produtos" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
              Produtos
            </a>
            <a href="#sobre" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
              Sobre
            </a>
            <a href="#contato" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
              Contato
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#home" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
                Início
              </a>
              <a href="#produtos" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
                Produtos
              </a>
              <a href="#sobre" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
                Sobre
              </a>
              <a href="#contato" className="font-mono text-sm text-foreground hover:text-accent transition-colors">
                Contato
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
