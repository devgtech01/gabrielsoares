import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.2, delay: 0.3 }
    )
      .fromTo(
        nameRef.current,
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=0.8"
      )
      .fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.5"
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        "-=0.3"
      );
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
  };

  const handleMagneticLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-primary/3 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl">
        <div
          ref={lineRef}
          className="w-24 h-px bg-primary mb-8 origin-left"
        />

        <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
          Desenvolvedor de Software
        </p>

        <h1
          ref={nameRef}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight mb-8"
        >
          Gabriel
          <br />
          <span className="text-gradient-accent">Soares</span>
          <br />
          Ferreira
        </h1>

        <p
          ref={subtitleRef}
          className="font-body text-lg md:text-xl max-w-lg text-muted-foreground leading-relaxed mb-12"
        >
          Arquitetando soluções web, SaaS e automações inteligentes
          com foco em performance e resultados reais.
        </p>

        <div ref={ctaRef} className="flex items-center gap-6">
          <a
            href="#contato"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            className="magnetic-btn inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-body font-medium text-sm tracking-wider uppercase rounded-full glow-box hover:brightness-110 transition-all duration-300"
          >
            Entre em contato
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transform -rotate-45">
              <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          <a
            href="#projetos"
            className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 underline underline-offset-4 decoration-primary/30 hover:decoration-primary"
          >
            Ver projetos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
