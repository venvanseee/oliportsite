"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Users, Award, Clock } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function AboutSection() {
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation(0.1)
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation(0.2)

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div
            ref={contentRef}
            className={`space-y-8 transition-all duration-1000 ${
              contentVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm bg-[rgba(237,181,14,1)] text-black">
                Sobre a Oliport
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold text-balance text-card-foreground">
                Especialistas em <span className="text-primary">Segurança</span> Condominial
              </h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Com mais de 19 anos de experiência no mercado, somos referência em sistemas de segurança para condomínios. Nossa equipe especializada oferece soluções completas e personalizadas para cada necessidade.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Experiência Comprovada",
                  description: "Centenas de condomínios atendidos com excelência",
                },
                {
                  title: "Tecnologia Avançada",
                  description: "Equipamentos de última geração e soluções inovadoras",
                },
                {
                  title: "Suporte Completo",
                  description: "Atendimento costumizado manutenção especializada",
                },
                {
                  title: "Garantia Total",
                  description: "Garantia estendida em todos os serviços e equipamentos",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-start space-x-3 transition-all duration-700 ${
                    contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${(index + 2) * 200}ms` }}
                >
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div
            ref={cardsRef}
            className={`grid sm:grid-cols-2 gap-6 transition-all duration-1000 delay-300 ${
              cardsVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {[
              { icon: Users, value: "100+", label: "Condomínios Atendidos", color: "primary" },
              { icon: Award, value: "19+", label: "Anos de Experiência", color: "secondary" },
              { icon: Clock, value: "Especial", label: "Suporte Técnico", color: "primary" },
              { icon: CheckCircle, value: "96%", label: "Satisfação", color: "secondary" },
            ].map((stat, index) => (
              <Card
                key={index}
                className={`text-center p-6 border-border transition-all duration-700 ${
                  cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardContent className="space-y-4">
                  <div
                    className={`w-12 h-12 bg-${stat.color}/10 rounded-full flex items-center justify-center mx-auto`}
                  >
                    <stat.icon className={`h-6 w-6 text-${stat.color}`} />
                  </div>
                  <div>
                    <div className={`text-3xl font-bold text-${stat.color}`}>{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
