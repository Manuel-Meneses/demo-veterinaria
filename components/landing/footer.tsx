import { Heart, MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer id="contacto" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <a href="/" className="flex items-center gap-2">
              <div className="bg-primary rounded-full p-2">
                <Heart className="size-5 text-primary-foreground" fill="currentColor" />
              </div>
              <span className="text-xl font-bold">
                Vet<span className="text-primary">Care</span>
              </span>
            </a>
            <p className="text-background/70 leading-relaxed">
              Más de 15 años brindando atención veterinaria de excelencia. 
              Tu mascota en las mejores manos.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Contacto</h3>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center gap-3">
                <Phone className="size-5 text-primary" />
                <span>(011) 1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-5 text-primary" />
                <span>info@vetcare.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="size-5 text-primary shrink-0 mt-0.5" />
                <span>Av. Corrientes 1234, CABA, Argentina</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Horarios</h3>
            <ul className="space-y-3 text-background/70">
              <li className="flex items-center gap-3">
                <Clock className="size-5 text-primary" />
                <div>
                  <p className="font-medium text-background">Lunes a Viernes</p>
                  <p>9:00 - 20:00</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-5 text-primary" />
                <div>
                  <p className="font-medium text-background">Sábados</p>
                  <p>9:00 - 14:00</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="size-5 flex items-center justify-center">
                  <span className="animate-pulse">🚨</span>
                </div>
                <div>
                  <p className="font-medium text-primary">Urgencias</p>
                  <p>24 horas / 7 días</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Enlaces</h3>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#servicios" className="hover:text-primary transition-colors">
                  Nuestros Servicios
                </a>
              </li>
              <li>
                <a href="#testimonios" className="hover:text-primary transition-colors">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Trabaja con Nosotros
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/50 text-sm">
          <p>© 2026 VetCare. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
