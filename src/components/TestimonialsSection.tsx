"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

interface Testimonial {
  name: string;
  role: string;
  linkedin: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Pedro Henrique Mayrink",
    role: "Special Situations · BTG Pactual",
    linkedin: "https://www.linkedin.com/in/pedro-henrique-mayrink-45bbba164/",
    quote:
      "O Núcleo de Finanças do Insper foi onde tive meu primeiro contato real com o que é trabalhar no mercado. Lá, aprendi na prática a lidar com prazos, trabalhar em equipe e estruturar análises, fora da sala de aula. A convivência com pessoas interessadas e o nível das discussões fazem muita diferença. No fim, é uma experiência que prepara de verdade o aluno do Insper para entrar no mercado financeiro.",
  },
  {
    name: "Bruno Mello",
    role: "Associate - Global Corporate Banking · JPMorganChase",
    linkedin:
      "https://www.linkedin.com/in/ACoAABp9MOwBxQceTFgFQjcC8nl0hW3q_gERi9o?skipRedirect=true",
    quote:
      "O Núcleo de Finanças é uma excelente forma de levar o interesse pessoal sobre o mercado financeiro a um novo nível. O contato direto com profissionais experientes e com colegas com interesses similares é fundamental não apenas para estimular o conhecimento técnico, mas, principalmente, para entender melhor como as coisas são feitas na prática. Participar do Núcleo foi muito importante para minha carreira e espero que as próximas gerações continuem com o bom trabalho.",
  },
  {
    name: "Giovana Nicolosi Guerreiro",
    role: "M&A · igc partners",
    linkedin:
      "https://www.linkedin.com/in/giovana-nicolosi-guerreiro-34789b236/",
    quote:
      "O Núcleo é um ambiente colaborativo onde o aprendizado acontece na prática e em conjunto. Ao longo do tempo, os membros constroem uma base sólida em contabilidade e finanças, participando de projetos, discussões e desafios que refletem o dia a dia do mercado. Ao mesmo tempo, é um espaço para conhecer pessoas qualificadas, com grande nível de interesse e ambição, o que naturalmente eleva o nível de todos. São relações que seguem além da faculdade e se consolidam em uma rede próxima, com pessoas que constroem trajetórias brilhantes no mercado.",
  },
  {
    name: "Guilherme Zamai Helvadjian",
    role: "Investment Banking · Houlihan Lokey",
    linkedin:
      "https://www.linkedin.com/in/guilherme-zamai-helvadjian-3a93961ab/",
    quote:
      "Minha experiência no Núcleo de Finanças foi fundamental para o início da minha trajetória profissional. Capacitações técnicas, desenvolvimento de teses de equities e conversas sobre diversos assuntos com profissionais do mercado e casas parceiras foram essenciais para o meu desenvolvimento técnico. O networking colaborativo entre membros e ex-membros também me abriu portas para oportunidades que eu não teria caso não tivesse feito parte do time.",
  },
  {
    name: "Rhadur Domingos",
    role: "Project Finance · Itaú BBA",
    linkedin: "https://www.linkedin.com/in/rhadur-domingos-0767b31a2/",
    quote:
      "O Núcleo de Finanças do Insper foi muito importante para a minha formação. Lá, tive mais exposição ao mercado, desenvolvi conhecimento técnico e conheci pessoas que se tornaram amigos até hoje. Como presidente, pude repassar tudo o que aprendi aos que estavam chegando. Esse ciclo de aprendizado e troca é o que move a entidade e forma excelentes profissionais para o mercado, independentemente da área que escolham seguir.",
  },
  {
    name: "Luiggi de Camillis",
    role: "Restructuring Officer · Bradesco",
    linkedin: "https://www.linkedin.com/in/luiggidecamillis/",
    quote:
      "O Núcleo de Finanças foi, sem dúvidas, uma experiência fundamental que me preparou para o mercado financeiro. Ao longo dos dois anos em que atuei como analista e diretor comercial, tive a oportunidade de desenvolver habilidades técnicas focadas em finanças corporativas e valuation, além de aprofundar meu pensamento analítico e compreender melhor a análise de empresas. Além disso, construí conexões duradouras e vivenciei aprendizados práticos que vão muito além do que é ensinado em sala de aula.",
  },
];

export function TestimonialsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="depoimentos"
      data-header-theme="light"
      className="bg-white text-[#0a0a0b] border-t border-[#0a0a0b]/10"
    >
      <Reveal className="max-w-[1360px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <h2 className="font-serif-editorial font-light text-[38px] md:text-[48px] leading-[1.05] tracking-[-0.02em] text-[#0a0a0b]">
              Depoimentos
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#0a0a0b]/65">
              Relatos de ex-membros sobre a passagem pelo Núcleo de Finanças e o impacto na trajetória no mercado.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#0a0a0b]/15 divide-y divide-[#0a0a0b]/15">
            {TESTIMONIALS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <article key={item.name}>
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 md:py-7 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <div>
                      <h3 className="font-serif-editorial font-light text-[26px] md:text-[32px] leading-[1.12] tracking-[-0.015em] text-[#0a0a0b] group-hover:opacity-75 transition-opacity">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] md:text-[14px] leading-[1.45] text-[#0a0a0b]/55">
                        {item.role}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 text-[24px] leading-none font-light text-[#0a0a0b]/50 group-hover:text-[#0a0a0b] transition-transform duration-200 ${
                        isOpen ? "rotate-45 text-[#0a0a0b]" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-7 md:pb-8 pr-6 md:pr-12">
                      <p className="text-[15px] leading-[1.75] text-[#0a0a0b]/78">
                        &ldquo;{item.quote}&rdquo;
                      </p>

                      <div className="mt-5">
                        <a
                          href={item.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0a0a0b]/70 hover:text-[#0a0a0b] border-b border-[#0a0a0b]/30 hover:border-[#0a0a0b] pb-0.5 transition-colors cursor-pointer"
                        >
                          Ver perfil no LinkedIn
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
