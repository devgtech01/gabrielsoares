import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-16 lg:px-24 py-5 flex items-center justify-between transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/20" : ""
      }`}
    >
      <a href="#" className="font-display text-lg font-bold tracking-tight">
        Gabriel Soares<span className="text-primary">.</span>
      </a>

      <div className="hidden md:flex items-center gap-8">
        {[
          { label: "Sobre", href: "#sobre" },
          { label: "Serviços", href: "#servicos" },
          { label: "Projetos", href: "#projetos" },
          { label: "Contato", href: "#contato" },
        ].map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
          >
            {item.label}
          </a>
        ))}
      </div>

      <a
        href="#contato"
        className="px-5 py-2 text-sm font-body border border-border/40 rounded-full text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
      >
        Contato
      </a>
    </nav>
  );
};

export default Navbar;
