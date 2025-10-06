"use client"
import { Phone, Mail, MapPin } from "lucide-react"
// import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Footer() {
  // const { ref, isVisible } = useScrollAnimation()

  const openWhatsApp = () => {
    const whatsappUrl = "https://wa.me/5511993304783"
    window.open(whatsappUrl, "_blank")
  }

  const openWhatsAppLeonardo = () => {
    const whatsappUrl = "https://wa.me/5511913032728"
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
    <footer
      // ref={ref}
      className="bg-primary text-primary-foreground"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src="/logo-oliport.png"
                alt="Oliport"
                className="h-20 w-auto select-none pointer-events-none"
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
                style={{ userSelect: "none", WebkitUserSelect: "none" }}
              />
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Especialistas em sistemas de segurança para condomínios. Tecnologia, confiança e suporte qualificado.
            </p>
            <div className="space-y-3"></div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Serviços</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>CFTV</li>
              <li>Controle de Acesso</li>
              <li>Sistemas de Alarme</li>
              <li>Manutenção</li>
              <li>Atendimento Condominial</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contato</h3>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <button
                  onClick={openWhatsApp}
                  className="hover:text-secondary transition-all duration-200 active:opacity-70 hover:scale-105 active:scale-95"
                >
                  (11) 99330-4783
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <button
                  onClick={openEmail}
                  className="hover:text-secondary transition-all duration-200 active:opacity-70 hover:scale-105 active:scale-95"
                >
                  contato@oliport.com.br
                </button>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <button
                  onClick={openMaps}
                  className="hover:text-secondary transition-all duration-200 text-left hover:scale-105 active:scale-95"
                >
                  Rua João Wesley, 226
                  <br />
                  Vianelo - Jundiaí/SP
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Horário de Atendimento</h3>
            <div className="text-sm text-primary-foreground/80 space-y-1">
              <p>Segunda a Sexta: 8h às 18h</p>
              <p>
                <br />
              </p>
              <p className="text-secondary font-medium">Atendimento especializado p/ emergências</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>
            © 2025 Leonardo Lucena, crie um site comigo!
            <button
              onClick={openWhatsAppLeonardo}
              className="text-secondary hover:text-secondary/80 underline ml-1 mr-1 transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Aperte AQUI
            </button>
            | Oliport - Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
