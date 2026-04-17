import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projectBoletos from "@/assets/project-boletos.jpg";
import projectPdf from "@/assets/project-pdfstudio.jpg";
import projectAutomation from "@/assets/project-automation.jpg";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  span: string;
}

const projects: Project[] = [
  {
    title: "Leitor de Boletos IA",
    description:
      "SaaS que utiliza inteligência artificial para ler, interpretar e organizar boletos bancários automaticamente eliminando erros manuais e acelerando processos financeiros.",
    image: projectBoletos,
    tags: ["Python", "SaaS", "Inteligência Artificial"],
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "pdfstudio.digital",
    description:
      "Plataforma web para manipulação avançada de PDFs. Mescla, divide, comprime e converte documentos direto no navegador com velocidade e segurança.",
    image: projectPdf,
    tags: ["Web Dev", "Manipulação de PDF", "PyPDF"],
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "@devgtech & Automações",
    description:
      "Criação de conteúdo técnico no Instagram e desenvolvimento de scripts de automação e web scraping para coleta de dados em escala.",
    image: projectAutomation,
    tags: ["Selenium", "Playwright", "Web Scraping", "Conteúdo Tech"],
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Bot Clube do Desconto GM",
    description:
      "Bot de marketing de afiliados para WhatsApp. Realiza a captura e envio automatizado de cupons e promoções para os grupos.",
    image: projectAutomation,
    tags: ["WhatsApp Bot", "Node.js", "Automação", "Baileys"],
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "VemDeBus",
    description:
      "Aplicação PHP para busca e compra de passagens rodoviárias. Integrada à API da QueroPassagem, com autenticação, cache local e Tailwind CSS.",
    image: projectBoletos,
    tags: ["PHP", "API", "Web Dev", "Tailwind CSS"],
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "MyFinance",
    description:
      "Aplicação web de gestão financeira 100% focada em privacidade (cliente-side). Gráficos interativos com Chart.js e categorização automática via CSV.",
    image: projectPdf,
    tags: ["JavaScript", "HTML/CSS", "Gestão Financeira"],
    span: "md:col-span-1 md:row-span-1",
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-border/20 surface-elevated ${project.span} transition-all duration-500 hover:border-primary/30`}
    >
      {/* Image */}
      <div className="relative h-56 md:h-full min-h-[240px] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          width={1024}
          height={768}
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
      </div>

      {/* Tags top overlay */}
      <div className="absolute top-6 left-6 right-16 flex flex-wrap gap-2 z-10">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-[10px] sm:text-xs font-body font-medium tracking-wider uppercase bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 backdrop-blur-md text-white rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-all duration-300"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Content overlay bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
        <h3 className="font-display text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>

        <p className="font-body text-sm text-muted-foreground leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 max-w-md">
          {project.description}
        </p>
      </div>

      {/* Corner arrow */}
      <div className="absolute top-6 right-6 w-10 h-10 rounded-full border border-border/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-primary group-hover:border-primary">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transform -rotate-45 text-foreground group-hover:text-primary-foreground transition-colors">
          <path d="M1 8h14M9 2l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projetos"
      className="relative py-32 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4">
            Trabalhos selecionados
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Projetos que
            <br />
            <span className="text-muted-foreground italic">falam por si.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px]">
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
