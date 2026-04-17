import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import devPortrait from "@/assets/minha_foto.jpeg";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image — asymmetric placement */}
          <div className="lg:col-span-5 reveal-up">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/5 rounded-2xl blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border/30">
                <img
                  src={devPortrait}
                  alt="Gabriel Soares Ferreira"
                  loading="lazy"
                  width={800}
                  height={1024}
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 px-5 py-3 surface-elevated rounded-xl border border-border/30 glow-box">
                <span className="font-body text-xs tracking-widest uppercase text-primary">
                  ADS • 2020–2023
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 lg:pl-8">
            <div className="reveal-up">
              <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
                Sobre mim
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
                Código que resolve
                <br />
                <span className="text-muted-foreground italic">problemas reais.</span>
              </h2>
            </div>

            <div className="reveal-up space-y-6 text-muted-foreground font-body text-base md:text-lg leading-relaxed">
              <p>
                Formado em <strong className="text-foreground">Análise e Desenvolvimento de Sistemas</strong> pela
                Universidade Anhanguera (2020–2023), construí minha trajetória em torno
                de uma obsessão: transformar complexidade em software funcional e rentável.
              </p>
              <p>
                Meu trabalho está em <strong className="text-foreground">arquitetura de software</strong> e no
                ecossistema <strong className="text-foreground">Python</strong> de aplicações web robustas com
                Django e FastAPI e automações que eliminam trabalho manual e scripts de
                scraping que coletam dados em escala.
              </p>
              <p>
                Não sou o desenvolvedor que apenas escreve linhas de código. Sou o que
                entende o problema de negócio e entrega a solução completa.
              </p>
            </div>

            {/* Stats */}
            <div className="reveal-up mt-12 grid grid-cols-3 gap-6 border-t border-border/30 pt-8">
              {[
                { value: "3+", label: "Anos de experiência" },
                { value: "10+", label: "Projetos entregues" },
                { value: "∞", label: "Curiosidade" },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-3xl md:text-4xl font-bold text-primary glow-text">
                    {stat.value}
                  </span>
                  <p className="font-body text-xs md:text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
