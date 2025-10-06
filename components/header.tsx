"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isHeaderVisible, setIsHeaderVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down and past 100px
        setIsHeaderVisible(false)
      } else {
        // Scrolling up
        setIsHeaderVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMenuOpen && !(event.target as Element).closest("header")) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("click", handleClickOutside)
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("click", handleClickOutside)
      document.body.style.overflow = "unset"
    }
  }, [isMenuOpen])

  const handleLogoClick = () => {
    window.location.href = "/"
  }

  const scrollToSection = (sectionId: string) => {
    if (sectionId === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    setIsMenuOpen(false) // Close mobile menu after navigation
  }

  const openWhatsApp = () => {
    const phoneNumber = "5511993304783"
    const message = "Olá! Gostaria de solicitar um orçamento."
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <header
      className={`
        bg-background/98 backdrop-blur-md border-b border-border sticky top-0 z-50 
        header-transition rounded-b-2xl mx-2 mt-2 shadow-xl
        ${isHeaderVisible ? "header-visible" : "header-hidden"}
      `}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={handleLogoClick}
            className="flex items-center space-x-2 hover:opacity-80 transition-all hover:scale-105"
          >
            <img
              src="/logo-oliport.png"
              alt="Oliport Sistemas de Segurança"
              className="h-10 sm:h-12 w-auto select-none pointer-events-none"
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              style={{ userSelect: "none", WebkitUserSelect: "none" }}
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <button
              onClick={() => scrollToSection("inicio")}
              className="text-foreground hover:text-primary transition-all font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-muted/50"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className="text-foreground hover:text-primary transition-all font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-muted/50"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-foreground hover:text-primary transition-all font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-muted/50"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className="text-foreground hover:text-primary transition-all font-medium hover:scale-105 px-3 py-2 rounded-lg hover:bg-muted/50"
            >
              Contato
            </button>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>(11) 99330-4783</span>
            </div>
            <Button
              onClick={openWhatsApp}
              className="hover:bg-secondary/90 active:opacity-70 transition-all hover:scale-105 bg-[rgba(237,181,14,1)] text-black hover:text-black rounded-full shadow-lg"
            >
              Solicitar Orçamento
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden active:opacity-70 transition-all hover:scale-110 p-3 rounded-full hover:bg-muted/80"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4 mobile-menu rounded-xl animate-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col space-y-2">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-foreground hover:text-primary transition-all text-left mobile-nav-button rounded-xl hover:bg-muted/80"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-foreground hover:text-primary transition-all text-left mobile-nav-button rounded-xl hover:bg-muted/80"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-foreground hover:text-primary transition-all text-left mobile-nav-button rounded-xl hover:bg-muted/80"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-foreground hover:text-primary transition-all text-left mobile-nav-button rounded-xl hover:bg-muted/80"
              >
                Contato
              </button>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground py-3 px-4 bg-muted/30 rounded-xl mt-2">
                <Phone className="h-4 w-4" />
                <span>(11) 99330-4783</span>
              </div>
              <Button
                onClick={openWhatsApp}
                className="bg-[rgba(237,181,14,1)] hover:bg-secondary/90 active:opacity-70 transition-all w-full text-black hover:text-black rounded-xl shadow-lg hover:scale-105 mt-3"
              >
                Solicitar Orçamento
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
