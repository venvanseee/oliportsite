"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
  })

  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation(0.1)
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation(0.2)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.message) {
      const phoneNumber = "5511993304783"
      const message = `Olá! Meu nome é ${formData.name}.\n\n${formData.message}`
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const openWhatsApp = (number: string) => {
    const whatsappUrl = `https://wa.me/55${number.replace(/\D/g, "")}`
    window.open(whatsappUrl, "_blank")
  }

  const openEmail = () => {
    window.location.href = "mailto:contato@oliport.com.br"
  }

  const openMaps = () => {
    const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Rua+João+Wesley,+226+Vianelo+Jundiaí+SP"
    window.open(mapsUrl, "_blank")
  }

  return (
    <section id="contato" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div
          ref={titleRef}
          className={`text-center space-y-4 mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-balance">
            Entre em <span className="text-primary">Contato</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground text-pretty max-w-3xl mx-auto">
            Solicite um orçamento gratuito ou tire suas dúvidas. Nossa equipe está pronta para atendê-lo.
          </p>
        </div>

        <div
          ref={contentRef}
          className={`grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto transition-all duration-1000 delay-300 ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="border-border hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base">Telefone</h3>
                  </div>
                  <div className="space-y-1">
                    <button
                      onClick={() => openWhatsApp("11993304783")}
                      className="block text-muted-foreground hover:text-primary transition-colors text-left text-sm sm:text-base"
                    >
                      (11) 99330-4783
                    </button>
                    <p className="text-muted-foreground text-xs sm:text-sm">(11) 4522-0490</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm sm:text-base">E-mail</h3>
                  </div>
                  <button
                    onClick={openEmail}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm sm:text-base"
                  >
                    contato@oliport.com.br
                  </button>
                </CardContent>
              </Card>
            </div>

            <Card className="border-border hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start space-x-3 mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-sm sm:text-base">Endereço</h3>
                    <button
                      onClick={openMaps}
                      className="text-muted-foreground hover:text-primary transition-colors text-left text-sm sm:text-base"
                    >
                      Rua João Wesley, 226
                      <br />
                      Vianelo - Jundiaí/SP
                      <br />
                      CEP: 13207-120
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm sm:text-base">Horário</h3>
                </div>
                <div className="text-muted-foreground text-xs sm:text-sm space-y-1">
                  <p>Segunda a Sexta: 8h às 18h </p>
                  <p className="text-primary font-medium">Atendimento p/ emergências</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="border-border shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-card-foreground text-lg sm:text-xl">Solicitar Orçamento</CardTitle>
                <p className="text-muted-foreground text-xs sm:text-sm">
                  Preencha os dados abaixo e fale conosco via WhatsApp
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs sm:text-sm font-medium">
                      Nome Completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Seu nome completo"
                      className="h-10 sm:h-11 text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs sm:text-sm font-medium">
                      Mensagem *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Descreva suas necessidades de segurança..."
                      rows={4}
                      className="resize-none text-sm sm:text-base"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full hover:bg-secondary/90 active:opacity-70 transition-opacity bg-[rgba(237,181,14,1)] text-black hover:text-black h-10 sm:h-12 text-sm sm:text-base"
                  >
                    Enviar via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
