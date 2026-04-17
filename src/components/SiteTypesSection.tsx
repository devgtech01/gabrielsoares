import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Rocket, 
  Building2, 
  ShoppingBag, 
  Layout, 
  Link as LinkIcon, 
  FileText,
  ArrowRight
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const siteTypes = [
  {
    title: "Landing Pages",
    description: "Páginas focadas em conversão: vendas, captação de leads ou início de atendimentos. Ideais para campanhas de marketing digital com alta performance.",
    icon: Rocket,
    color: "from-blue-500/20 to-cyan-500/5",
    iconColor: "text-blue-400",
    className: "md:col-span-2 lg:col-span-2",
    image: "/mockups/landing-page.png",
    link: "https://wa.me/5571981032968?text=Olá, Gabriel! Quero saber mais sobre Landing Pages."
  },
  {
    title: "Sites Institucionais",
    description: "Presença profissional para apresentar sua empresa com autoridade e impacto.",
    icon: Building2,
    color: "from-purple-500/20 to-pink-500/5",
    iconColor: "text-purple-400",
    className: "md:col-span-1 lg:col-span-1",
    image: "/mockups/institutional.png",
    link: "https://wa.me/5571981032968?text=Olá, Gabriel! Gostaria de saber mais sobre Sites Institucionais."
  },
  {
    title: "E-commerce",
    description: "Lojas online seguras e escaláveis focadas na experiência de compra.",
    icon: ShoppingBag,
    color: "from-orange-500/20 to-red-500/5",
    iconColor: "text-orange-400",
    className: "md:col-span-1 lg:col-span-1",
    image: "/mockups/ecommerce.png",
    link: "https://wa.me/5571981032968?text=Olá, Gabriel! Gostaria de saber mais sobre E-commerce."
  },
  {
    title: "Site One Page",
    description: "Site completo em uma única página. Navegação prática, direta e intuitiva.",
    icon: Layout,
    color: "from-emerald-500/20 to-teal-500/5",
    iconColor: "text-emerald-400",
    className: "md:col-span-1 lg:col-span-1",
    image: "/mockups/one-page.png",
    link: "https://wa.me/5571981032968?text=Olá, Gabriel! Gostaria de saber mais sobre Site One Page."
  },
  {
    title: "Site de Links",
    description: "Centralize redes sociais e links importantes em uma página elegante.",
    icon: LinkIcon,
    color: "from-indigo-500/20 to-blue-500/5",
    iconColor: "text-indigo-400",
    className: "md:col-span-1 lg:col-span-1",
    image: "/mockups/links.png",
    link: "https://wa.me/5571981032968?text=Olá, Gabriel! Gostaria de saber mais sobre Site de Links."
  },
  {
    title: "Blogs e Conteúdo",
    description: "Sites otimizados para SEO e performance, perfeitos para compartilhar conhecimento, atrair tráfego orgânico qualificado e consolidar sua marca.",
    icon: FileText,
    color: "from-yellow-500/20 to-amber-500/5",
    iconColor: "text-yellow-400",
    className: "md:col-span-2 lg:col-span-2",
    image: "/mockups/blog.png",
    link: "https://wa.me/5571981032968?text=Olá, Gabriel! Gostaria de saber mais sobre Blogs e Conteúdo."
  }
];

const SiteTypesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(headerRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 90%",
        }
      });

      // Cards individual scroll animation
      const cards = gsap.utils.toArray(".solution-card");
      cards.forEach((card: any, index) => {
        gsap.fromTo(card, 
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              toggleActions: "play none none none"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="servicos" 
      className="relative py-32 px-6 md:px-16 lg:px-24 overflow-hidden"
    >
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-24 relative z-10">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6">
            Soluções Sob Medida
          </p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[0.9] tracking-tight mb-8">
            Qual o tipo de <span className="text-gradient-accent">site ideal</span>
            <br />
            <span className="text-muted-foreground italic">para o seu negócio?</span>
          </h2>
          <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Ofereço expertise técnica e design estratégico para criar a presença digital 
            perfeita para seus objetivos e metas.
          </p>
        </div>

        <div className="solutions-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteTypes.map((type, index) => {
            return (
              <div 
                key={index}
                className={`solution-card group relative p-8 md:p-10 rounded-[2rem] border border-border/40 bg-card/30 backdrop-blur-md overflow-hidden transition-all duration-700 hover:border-primary/50 hover:shadow-[0_0_40px_-15px_rgba(0,0,0,0.4)] hover:shadow-primary/20 hover:-translate-y-2 flex flex-col ${type.className}`}
              >
                {/* Glow layer on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
                
                {/* Top border shine effect */}
                <div className="absolute top-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="mt-auto flex flex-col flex-grow">
                    <h3 className="font-display text-3xl md:text-4xl font-extrabold mb-5 group-hover:text-primary transition-colors text-foreground tracking-tight leading-none group-hover:tracking-normal duration-500">
                      {type.title}
                    </h3>
                    
                    <p className="font-body text-muted-foreground leading-relaxed mb-8 flex-grow max-w-sm group-hover:text-foreground/80 transition-colors">
                      {type.description}
                    </p>

                    {/* Image Mockup Container */}
                    <div className="relative w-full h-32 md:h-40 lg:h-48 mb-8 rounded-xl overflow-hidden border border-border/20 group-hover:border-primary/30 transition-colors">
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10 pointer-events-none" />
                      <img 
                        src={type.image} 
                        alt={`Exemplo de ${type.title}`} 
                        className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-1000 ease-out opacity-80 group-hover:opacity-100"
                        loading="lazy"
                      />
                    </div>

                    <div className="mt-auto inline-flex">
                      <a 
                        href={type.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-body text-sm font-medium text-foreground hover:text-primary group/link transition-colors relative"
                      >
                        <span>Quero saber mais</span>
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                        <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover/link:w-full transition-all duration-300" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SiteTypesSection;
