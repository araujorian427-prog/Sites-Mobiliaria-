"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Newsletter signup:", email)
    setEmail("")
  }

  return (
    <section id="contato" className="py-20 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Fique por dentro</h2>
          <p className="text-muted-foreground font-mono mb-8">
            Receba novidades exclusivas, lançamentos e dicas de decoração diretamente no seu e-mail
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 font-mono"
            />
            <Button type="submit" size="lg" className="font-mono">
              Inscrever-se
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
