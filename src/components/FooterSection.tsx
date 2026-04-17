import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContactForm from "./ContactForm";

gsap.registerPlugin(ScrollTrigger);

const FooterSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".footer-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.3 });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <footer
      ref={sectionRef}
      id="contato"
      className="relative min-h-screen flex flex-col justify-center items-center py-24 px-6 md:px-16 lg:px-24 border-t border-border/20"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl w-full">
        <p className="footer-reveal font-body text-sm tracking-[0.3em] uppercase text-primary mb-6">
          Vamos conversar?
        </p>

        <h2 className="footer-reveal font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-8">
          Tem um projeto
          <br />
          <span className="text-gradient-accent italic">em mente?</span>
        </h2>

        <p className="footer-reveal font-body text-lg text-muted-foreground max-w-lg mx-auto mb-16">
          Estou disponível para novos desafios, de MVPs a sistemas complexos. 
          Mande uma mensagem com sua dúvida ou solicitação de orçamento.
        </p>

        <div className="footer-reveal mb-20 w-full">
          <ContactForm />
        </div>

        {/* Social links */}
        <div className="footer-reveal flex items-center justify-center gap-8">
          {[
            { label: "GitHub", href: "https://github.com/devgtech01" },
            { label: "Instagram", href: "https://www.instagram.com/devgtech_/" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/gabriel-soares-devgtechg/" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              className="magnetic-btn font-body text-sm text-muted-foreground hover:text-primary transition-colors duration-300 underline underline-offset-4 decoration-border hover:decoration-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-8 left-0 right-0 px-6 md:px-16 lg:px-24">
        <div className="flex items-center justify-between text-xs text-muted-foreground font-body">
          <span>© {new Date().getFullYear()} Gabriel Soares Ferreira</span>
          <span className="hidden md:block">Feito com obsessão por detalhes</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
