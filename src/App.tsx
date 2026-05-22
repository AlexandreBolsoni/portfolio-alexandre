import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Play,
  Send,
  X,
} from "lucide-react";
import {
  aboutFacts,
  heroTechs,
  impactStats,
  navigation,
  profile,
  projects,
  skillGroups,
  timeline,
} from "./content";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  contactType: string;
  phone?: string;
  message: string;
  website?: string;
};

type SubmitState = {
  status: "idle" | "success" | "error";
  message: string;
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        <VideoSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Header({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Navegação principal">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Ir para o início">
          <span className="brand-mark">{profile.initials}</span>
          <span>
            <strong>Alexandre Bolsoni</strong>
            <small>Full Stack / Mobile</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-principal"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div id="menu-principal" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contato" onClick={closeMenu}>
            Conversar
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-band" id="inicio">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow">Portfólio profissional</p>
          <h1>Desenvolvedor Full Stack e Mobile criando soluções digitais com impacto real.</h1>
          <p className="hero-lead">
            Sou Alexandre Hackbardt Bolsoni, desenvolvedor com experiência em aplicações web e
            mobile, atuando com React, Node.js, JavaScript, TypeScript, Flutter e Dart. Gosto de
            transformar ideias em produtos digitais úteis, intuitivos e conectados a problemas
            reais.
          </p>
          <div className="hero-actions" aria-label="Ações principais">
            <a className="button button-primary" href="#projetos">
              Ver projetos
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="button button-ghost" href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
            <a className="button button-ghost" href={profile.links.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              GitHub
            </a>
          </div>
          <div className="tech-row" aria-label="Tecnologias principais">
            {heroTechs.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </Reveal>

        <Reveal className="hero-identity" delay={0.12}>
          <div className="identity-orbit" aria-hidden="true" />
          <div className="avatar-frame">
            {profile.photoUrl ? (
              <img src={profile.photoUrl} alt={`Foto de ${profile.name}`} />
            ) : (
              <span>{profile.initials}</span>
            )}
          </div>
          <div className="identity-copy">
            <p>{profile.name}</p>
            <strong>{profile.role}</strong>
            <span>{profile.location}</span>
          </div>
          <div className="stats-strip">
            {impactStats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={`section-heading ${align === "center" ? "section-heading-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
    </Reveal>
  );
}

function About() {
  return (
    <section className="section-band about" id="sobre">
      <div className="container two-column">
        <SectionHeading
          eyebrow="Sobre mim"
          title="Tecnologia, produto e utilidade prática no mesmo fluxo."
          description="Meu foco é construir aplicações modernas, bem estruturadas e fáceis de usar, equilibrando base técnica, visão de produto e cuidado com a interface."
        />
        <Reveal className="about-copy" delay={0.08}>
          <p>
            Sou um desenvolvedor Full Stack/Mobile com formação em Sistemas para Internet pelo IFES
            e experiência no desenvolvimento de soluções web e mobile. Tenho interesse em projetos
            que unem tecnologia, experiência do usuário e impacto prático, seja para melhorar
            serviços locais, apoiar decisões, organizar processos ou aproximar pessoas de
            informações importantes.
          </p>
          <p>
            Atualmente, trabalho principalmente com JavaScript, TypeScript, React, Node.js, Flutter
            e Dart, além de ferramentas como Firebase, APIs REST e bancos de dados.
          </p>
          {profile.resumeUrl && (
            <a className="text-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Ver currículo
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </Reveal>
      </div>
      <div className="container fact-grid">
        {aboutFacts.map((fact, index) => {
          const Icon = fact.icon;
          return (
            <Reveal className="fact-item" delay={index * 0.06} key={fact.label}>
              <Icon aria-hidden="true" />
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-band projects-section" id="projetos">
      <div className="container">
        <SectionHeading
          eyebrow="Projetos em destaque"
          title="Soluções reais, narrativas claras e tecnologia aplicada."
          description="A seleção prioriza projetos com problema, solução e contexto de uso, não apenas uma lista de repositórios."
          align="center"
        />
        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Reveal className={`project-card tone-${project.tone}`} delay={index * 0.05} key={project.title}>
                <div className="project-topline">
                  <span>{project.category}</span>
                  <Icon aria-hidden="true" />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="stack-list" aria-label={`Tecnologias e pontos de ${project.title}`}>
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                {project.linkUrl && (
                  <a className="project-link" href={project.linkUrl} target={project.linkUrl.startsWith("#") ? undefined : "_blank"} rel={project.linkUrl.startsWith("#") ? undefined : "noreferrer"}>
                    {project.linkLabel}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-band skills" id="habilidades">
      <div className="container">
        <SectionHeading
          eyebrow="Habilidades"
          title="Tecnologias organizadas por tipo de problema."
          description="A stack aparece como meio para construir produtos: interface, mobile, backend, dados e comunicação clara."
          align="center"
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <Reveal className="skill-card" delay={index * 0.06} key={group.title}>
                <Icon aria-hidden="true" />
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="stack-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section className="section-band timeline-section" id="trajetoria">
      <div className="container two-column">
        <SectionHeading
          eyebrow="Trajetória"
          title="Evolução acadêmica, profissional e aplicada."
          description="A trajetória combina formação técnica, experiência profissional e projetos construídos com foco em uso concreto."
        />
        <div className="timeline-list">
          {timeline.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal className="timeline-item" delay={index * 0.08} key={item.title}>
                <span className="timeline-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <span>{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function VideoSection() {
  const videoUrl = profile.links.sixBlocksVideo;
  const embedUrl = profile.links.sixBlocksVideoEmbed;

  return (
    <section className="section-band video-section" id="video">
      <div className="container video-panel">
        <Reveal className="video-copy">
          <p className="eyebrow">Apresentação em vídeo</p>
          <h2>SixBlocks no Desafio Liga Jovem Sebrae 2025.</h2>
          <p>
            Um espaço dedicado ao vídeo de apresentação do projeto SixBlocks, destacando comunicação
            de produto, proposta de valor, trabalho em equipe e impacto social.
          </p>
          <a
            className="button button-dark"
            href={videoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Assistir apresentação
            <Play aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="video-preview" delay={0.1}>
          <iframe
            src={embedUrl}
            title="Apresentação SixBlocks no Desafio Liga Jovem Sebrae 2025"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle", message: "" });
  const endpoint = useMemo(() => profile.formEndpoint, []);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      contactType: "projeto",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    if (data.website) {
      setSubmitState({
        status: "success",
        message: "Mensagem enviada com sucesso. Obrigado pelo contato!",
      });
      reset();
      return;
    }

    setSubmitState({ status: "idle", message: "" });

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("subject", data.subject);
    formData.append("contactType", data.contactType);
    formData.append("phone", data.phone || "");
    formData.append("message", data.message);
    formData.append("_subject", `Contato pelo portfólio: ${data.subject}`);
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Falha no envio");
      }

      setSubmitState({
        status: "success",
        message: "Mensagem enviada com sucesso. Obrigado pelo contato!",
      });
      reset({ contactType: "projeto" });
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Não foi possível enviar agora. Você também pode escrever diretamente para o e-mail abaixo.",
      });
    }
  };

  return (
    <section className="section-band contact-section" id="contato">
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <p className="eyebrow">Contato</p>
          <h2>Tem uma ideia, projeto ou oportunidade?</h2>
          <p>
            Entre em contato e vamos conversar sobre como transformar isso em uma solução digital.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.contactEmail}`}>
              <Mail aria-hidden="true" />
              {profile.contactEmail}
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" />
              GitHub
            </a>
          </div>
        </Reveal>

        <Reveal className="contact-form-shell" delay={0.1}>
          <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <input
              className="honeypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              {...register("website")}
            />

            <div className="form-row">
              <label>
                Nome
                <input
                  type="text"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  {...register("name", { required: "Informe seu nome." })}
                />
                {errors.name && <span role="alert">{errors.name.message}</span>}
              </label>
              <label>
                E-mail
                <input
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  {...register("email", {
                    required: "Informe seu e-mail.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Informe um e-mail válido.",
                    },
                  })}
                />
                {errors.email && <span role="alert">{errors.email.message}</span>}
              </label>
            </div>

            <div className="form-row">
              <label>
                Assunto
                <input
                  type="text"
                  aria-invalid={Boolean(errors.subject)}
                  {...register("subject", { required: "Informe o assunto." })}
                />
                {errors.subject && <span role="alert">{errors.subject.message}</span>}
              </label>
              <label>
                Tipo de contato
                <select {...register("contactType")}>
                  <option value="projeto">Projeto</option>
                  <option value="vaga">Vaga</option>
                  <option value="parceria">Parceria</option>
                  <option value="duvida">Dúvida</option>
                </select>
              </label>
            </div>

            <label>
              Telefone/WhatsApp <small>opcional</small>
              <input type="tel" autoComplete="tel" {...register("phone")} />
            </label>

            <label>
              Mensagem
              <textarea
                rows={6}
                aria-invalid={Boolean(errors.message)}
                {...register("message", {
                  required: "Escreva uma mensagem.",
                  minLength: {
                    value: 12,
                    message: "A mensagem precisa ter pelo menos 12 caracteres.",
                  },
                })}
              />
              {errors.message && <span role="alert">{errors.message.message}</span>}
            </label>

            <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar mensagem"}
              {isSubmitting ? null : <Send aria-hidden="true" />}
            </button>

            <div
              className={`form-status ${submitState.status !== "idle" ? `form-status-${submitState.status}` : ""}`}
              aria-live="polite"
            >
              {submitState.status === "success" && <CheckCircle2 aria-hidden="true" />}
              {submitState.message}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>{profile.name}</span>
        <p>Desenvolvedor Full Stack e Mobile focado em soluções digitais com impacto real.</p>
      </div>
    </footer>
  );
}

export default App;
