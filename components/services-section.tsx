"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, Lock, Shield, Wrench, Building, Phone } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const services = [
  {
    icon: Camera,
    title: "Câmeras de Segurança",
    description: "Sistemas de monitoramento 24h com câmeras de alta definição e acesso remoto.",
    features: ["Câmeras HD/4K", "Acesso remoto", "Gravação/Monitoramento", "Visão noturna"],
  },
  {
    icon: Lock,
    title: "Controle de Acesso",
    description: "Controle inteligente de entrada e saída com tecnologia biométrica e cartões.",
    features: ["Biometria/Facial", "Cartões RFID", "Controle remoto", "Relatórios detalhados"],
  },
  {
    icon: Shield,
    title: "Sistemas de Proteção contra Incêndio",
    description: "Proteção completa com sensores de movimento, abertura e monitoramento.",
    features: ["Sensores inteligentes", "Central de incêndio", "Detectores", "Notificações em tempo real"],
  },
  {
    icon: Wrench,
    title: "Manutenção Especializada",
    description: "Manutenção preventiva e corretiva de todos os equipamentos de segurança.",
    features: ["Disk-Reparo", "Manutenção preventiva", "Peças originais", "Garantia estendida"],
  },
  {
    icon: Building,
    title: "Atendimento Condominial",
    description: "Especialistas em soluções de segurança para condomínios residenciais e comerciais.",
    features: ["Consultoria especializada", "Projetos customizados", "Instalação profissional", "Engenharia qualificada"],
  },
  {
    icon: Phone,
    title: "Suporte Especializado",
    description: "Atendimento técnico disponível para condomínios residenciais/comerciais.",
    features: ["Atendimento imediato", "Técnicos qualificados", "Suporte remoto", "Emergências"],
  },
]

export function ServicesSection() {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.1)
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation(0.1)
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation(0.3)

  const openWhatsApp = () => {
    const phoneNumber = "5511993304783"
    const message = "Olá! Gostaria de saber mais sobre os serviços da Oliport."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={titleRef}
          className={`text-center space-y-4 mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-balance">
            Nossos <span className="text-primary">Serviços</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Oferecemos soluções completas em segurança eletrônica, desde a instalação até a manutenção, com foco
            especial no atendimento condominial.
          </p>
        </div>

        <div
          ref={cardsRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-300 ${
            cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group hover:shadow-lg transition-all duration-300 border-border ${
                cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardHeader className="space-y-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-amber-100 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white transition-all duration-300">
                  <service.icon className="h-6 w-6 text-orange-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <CardTitle className="text-xl text-card-foreground">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground bg-transparent active:opacity-70 transition-opacity"
                  onClick={openWhatsApp}
                >
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          ref={ctaRef}
          className={`text-center mt-16 transition-all duration-1000 delay-700 ${
            ctaVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Button
            size="lg"
            className="hover:bg-secondary/90 active:opacity-70 transition-opacity bg-[rgba(237,181,14,1)] text-black hover:text-black"
            onClick={openWhatsApp}
          >
            Solicitar Orçamento Personalizado
          </Button>
        </div>
      </div>
    </section>
  )
}
