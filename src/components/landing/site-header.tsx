import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import marca from "@/assets/marca.png.asset.json";
import { CheckoutLink } from "@/components/landing/checkout-link";

const links = [
  ["O mercado", "#mercado"],
  ["Diferencial", "#diferencial"],
  ["O curso", "#cardapio"],
  ["Dúvidas", "#duvidas"],
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled || menuOpen ? " is-scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="#topo" aria-label="Método Pizza e Renda, início">
          <img className="brand-mark" src={marca.url} alt="" width={160} height={153} />
          <span className="brand-name"><small>Método</small>Pizza e Renda</span>
        </a>
        <nav className="nav-links" aria-label="Seções">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <CheckoutLink className="btn btn-red btn-sm header-cta">Quero entrar</CheckoutLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="menu-mobile" className={`mobile-links${menuOpen ? " is-open" : ""}`} aria-label="Seções no menu móvel">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
