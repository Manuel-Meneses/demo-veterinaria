"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    name: "María Fernández",
    pet: "Luna (Golden Retriever)",
    text: "¡Salvaron a mi perrita Luna cuando tuvo una emergencia! El equipo actuó rápido y profesionalmente. Eterna gratitud.",
    rating: 5,
    avatar: "MF"
  },
  {
    name: "Carlos Rodríguez",
    pet: "Michi (Gato Persa)",
    text: "Excelente atención. Mi gato Michi odiaba ir al veterinario, pero aquí lo tratan con tanto cariño que ya no tiene miedo.",
    rating: 5,
    avatar: "CR"
  },
  {
    name: "Ana García",
    pet: "Rocky (Bulldog Francés)",
    text: "La mejor clínica veterinaria de la zona. Precios justos, profesionales increíbles y siempre disponibles. 100% recomendado.",
    rating: 5,
    avatar: "AG"
  }
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="testimonios" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-muted-foreground text-lg">
            La confianza de nuestros clientes es nuestra mejor carta de presentación.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer border-border/50 ${
                activeIndex === index ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 text-primary/10">
                  <Quote className="size-12" fill="currentColor" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="size-5 text-chart-4 fill-chart-4" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-card-foreground leading-relaxed mb-6 relative z-10">
                  {'"'}{testimonial.text}{'"'}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-card-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.pet}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Dots Indicator (Mobile) */}
        <div className="flex justify-center gap-2 mt-8 md:hidden">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                activeIndex === index ? 'bg-primary' : 'bg-border'
              }`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
