import { useEffect, useState } from 'react'
import { LogIn, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { adminUrl, nav } from '@/data/site'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Trava o scroll do body enquanto o menu mobile está aberto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-black/20' : 'border-b border-transparent'
      }`}
    >
      <div className="container flex h-16 items-center justify-between gap-4 xl:gap-6">
        <Logo />

        <nav className="hidden items-center gap-3 lg:flex xl:gap-6" aria-label="Navegação principal">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          {/* Acesso da equipe ao administrativo (FB_FBTAX_CLOUD), logo depois do Portfólio. */}
          <a
            href={adminUrl}
            title="Administrativo FbTech"
            aria-label="Administrativo FbTech"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <LogIn size={14} aria-hidden="true" />
            {/* Em telas médias só o ícone, para o menu caber numa linha. */}
            <span className="hidden xl:inline">Administrativo</span>
          </a>
        </nav>

        <div className="hidden lg:flex">
          <a href="#contato" className="btn-primary whitespace-nowrap !px-5 !py-2 text-sm">
            Falar com especialista
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="glass border-t border-white/10 lg:hidden">
          <nav className="container flex flex-col gap-1 py-4" aria-label="Navegação mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <a
              href={adminUrl}
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              <LogIn size={14} aria-hidden="true" />
              Administrativo
            </a>
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 w-full text-sm"
            >
              Falar com especialista
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
