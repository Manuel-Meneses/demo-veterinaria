import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Stethoscope } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Stethoscope className="size-4" />
              <span>+15 años cuidando mascotas</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Cuidamos a tu{" "}
              <span className="text-primary">mejor amigo</span>{" "}
              como si fuera nuestro
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              En VetCare, tu mascota recibe la atención que merece. Contamos con 
              profesionales dedicados y tecnología de vanguardia para su bienestar.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base font-semibold px-8 py-6">
                Pedir Turno
                <ArrowRight className="size-5 ml-1" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base font-semibold px-8 py-6"
                asChild
              >
                <a href="#servicios">Nuestros Servicios</a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">+5000</p>
                <p className="text-sm text-muted-foreground">Mascotas Atendidas</p>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Emergencias</p>
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <div className="text-center hidden sm:block">
                <p className="text-3xl font-bold text-primary">5★</p>
                <p className="text-sm text-muted-foreground">Calificación</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-vet.jpg"
                alt="Veterinario atendiendo a un perro y un gato con cariño"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl shadow-lg p-4 border border-border hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 rounded-full p-3">
                  <Stethoscope className="size-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-card-foreground">Dr. María González</p>
                  <p className="text-sm text-muted-foreground">Directora Médica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
    </section>
  )
}
