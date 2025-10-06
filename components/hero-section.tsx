"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useState, useEffect } from "react"

export function HeroSection() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation(0.1)
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.3)

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const images = [
    {
      src: "/cftv-security-cameras.jpg",
      alt: "Sistema CFTV - Câmeras de Segurança",
    },
    {
      src: "/access-control-system-new.jpg",
      alt: "Sistema de Controle de Acesso",
    },
    {
      src: "/fire-protection-system.jpg",
      alt: "Sistema de Proteção Contra Incêndio",
    },
    {
      src: "/maintenance-soldering-circuit.jpg",
      alt: "Manutenção Especializada",
    },
    {
      src: "/condominium-service.jpg",
      alt: "Atendimento Condominial",
    },
    {
      src: "/specialized-support.jpg",
      alt: "Suporte Especializado",
    },
  ]

  // Auto-rotate images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [images.length])

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const scrollToServices = () => {
    const servicesSection = document.getElementById("servicos")
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const openWhatsApp = () => {
    const phoneNumber = "5511993304783"
    const message = "Olá! Gostaria de solicitar um orçamento gratuito."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section className="py-20 bg-gradient-to-br from-card to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            ref={heroRef}
            className={`space-y-8 transition-all duration-1000 ${
              heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-balance leading-tight">
                <span className="text-primary">Segurança</span> e <span className="text-secondary">Tecnologia</span>{" "}
                para seu <span className="text-primary">Condomínio</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground text-pretty max-w-2xl">
                Especialistas em sistemas de segurança com mais de 19 anos de experiência. CFTV, controle de acesso,
                alarmes e manutenção especializada para condomínios.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <Button
                size="lg"
                className="hover:bg-secondary/90 active:opacity-70 transition-opacity bg-[rgba(238,182,14,1)] text-black hover:text-black w-full sm:w-auto"
                onClick={openWhatsApp}
              >
                Solicitar Orçamento Gratuito
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="active:opacity-70 transition-opacity bg-transparent w-full sm:w-auto"
                onClick={scrollToServices}
              >
                Conhecer Serviços
              </Button>
            </div>

            {/* Quick Stats */}
            <div
              ref={statsRef}
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 transition-all duration-1000 delay-300 ${
                statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">100+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Condomínios</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">Suporte</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Especializado</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">19+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Anos</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-primary">96%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Satisfação</div>
              </div>
            </div>
          </div>

          {/* Visual - Image Gallery */}
          <div
            className={`relative transition-all duration-1000 delay-500 order-first lg:order-last ${
              heroVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="bg-card rounded-2xl p-4 sm:p-8 shadow-lg relative overflow-hidden">
              <div className="relative">
                <img
                  src={images[currentImageIndex].src || "/placeholder.svg"}
                  alt={images[currentImageIndex].alt}
                  className="w-full h-auto rounded-lg transition-all duration-500 select-none pointer-events-none"
                  draggable="false"
                  onContextMenu={(e) => e.preventDefault()}
                  style={{ userSelect: "none", WebkitUserSelect: "none" }}
                />

                {/* Gallery Navigation */}
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-200 hover:scale-110"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                {/* Gallery Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        index === currentImageIndex ? "bg-white" : "bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
