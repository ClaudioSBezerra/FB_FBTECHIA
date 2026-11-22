import { Instagram, Youtube } from 'lucide-react'
import Logo from './Logo'
import { contact, nav, platform, products, social } from '@/data/site'

const socialIcons = { youtube: Youtube, instagram: Instagram }

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/8 bg-black/20">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Tecnologia e inteligência artificial para gestão fiscal, controladoria e operações.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {contact.legalName} · CNPJ {contact.cnpj}
              <br />
              <a href="https://www.fbtechia.com" className="transition-colors hover:text-primary">
                {contact.site}
              </a>
            </p>
            <div className="mt-5 flex gap-3">
              {social.map((s) => {
                const Icon = socialIcons[s.icon]
                return (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} ${s.handle}`}
                    title={`${s.label} ${s.handle}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Contato
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-primary"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {contact.phone} — WhatsApp
                </a>
              </li>
              {social.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary"
                  >
                    {s.label} {s.handle}
                  </a>
                </li>
              ))}
              <li>{contact.city}</li>
            </ul>

            <h2 className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Plataformas
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold transition-colors hover:text-primary"
                >
                  {platform.name}
                </a>
              </li>
              {products
                .filter((p) => p.url)
                .map((p) => (
                  <li key={p.name}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-primary"
                    >
                      {p.name}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-6 text-center text-xs text-muted-foreground">
          © {year} {contact.legalName} · CNPJ {contact.cnpj}. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
