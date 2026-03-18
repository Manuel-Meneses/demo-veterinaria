import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Stethoscope, Syringe, Scissors, Heart } from "lucide-react"

const services = [
  {
    icon: Stethoscope,
    title: "Consulta General",
    description: "Chequeos completos y diagnósticos precisos para mantener la salud de tu mascota al día.",
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Syringe,
    title: "Vacunación",
    description: "Plan de vacunación personalizado para proteger a tu compañero de enfermedades.",
    color: "bg-accent/20 text-accent-foreground"
  },
  {
    icon: Scissors,
    title: "Peluquería Canina/Felina",
    description: "Baños, cortes y cuidado estético profesional para que tu mascota luzca increíble.",
    color: "bg-chart-4/20 text-chart-4"
  },
  {
    icon: Heart,
    title: "Cirugías",
    description: "Procedimientos quirúrgicos con tecnología de punta y el mayor cuidado posible.",
    color: "bg-destructive/10 text-destructive"
  }
]

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Todo lo que tu mascota necesita en un solo lugar
          </h2>
          <p className="text-muted-foreground text-lg">
            Ofrecemos atención integral con profesionales especializados y equipos modernos.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card"
            >
              <CardHeader className="pb-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="size-7" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
