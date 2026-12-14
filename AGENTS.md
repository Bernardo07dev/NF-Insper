# AGENTS.md — Site do Núcleo de Finanças Insper

## O projeto

Site institucional do **Núcleo de Finanças Insper (NF)**, organização estudantil (liga de mercado financeiro) do Insper, fundada em 2016 em São Paulo.

O NF aproxima os alunos da realidade do mercado financeiro por meio de projetos práticos, capacitações com parceiros, apresentações para profissionais do mercado e visitas institucionais. É aberto a alunos de todos os cursos do Insper e tem processo seletivo semestral.

O site é **somente front-end e informativo**: apresenta a liga, conta sua história, mostra as áreas e os parceiros e direciona o visitante para as redes sociais e para o processo seletivo. Ele não tem login, área de membros nem backend, a menos que isso seja pedido no futuro.

## Público

- Alunos do Insper interessados em entrar na liga (o público principal, principalmente em época de processo seletivo).
- Empresas parceiras atuais e potenciais.
- Recrutadores e profissionais do mercado financeiro.

## Conteúdo do site (high level)

- **Primeira versão:** Início, Sobre (com linha do tempo), Áreas, Prospecta FIM (fundo fictício e arquivo das Cartas da Gestão), Parceiros, Processo Seletivo e Contato.
- **Áreas:** Equity Research, M&A e Private Equity (Corporate Finance), Asset Management (Prospecta FIM) e Quant.
- **Canais oficiais:** [LinkedIn](https://www.linkedin.com/company/nucleo-de-financas-insper/), [Instagram](https://www.instagram.com/nucleodefinancas/), [Linktree](https://linktr.ee/inspernucleodefinancas).

## Documentos do projeto

| Arquivo | Para que serve |
|---|---|
| `AGENTS.md` | Contexto e regras para agentes (este arquivo). |
| `utils/structure.md` | **Estrutura do site:** páginas, seções em ordem e conteúdo de cada uma. É a referência do que deve ser construído. |
| `utils/sources.md` | **Fontes e inspiração de conteúdo:** tudo o que foi coletado do LinkedIn do NF (textos, áreas, cartas, eventos, parceiros, com links) e o benchmark de 16 sites de outras ligas. Toda informação factual do site precisa estar aqui. |
| `DESIGN.md` (a criar) | Estilo visual: identidade, tipografia, cores, componentes. |

## Regras de conteúdo

- A **única fonte factual é o LinkedIn** do NF (a página e os posts sobre o NF), registrado em `utils/sources.md`. Se não está lá, não entra no site.
- Em caso de conflito, **vale o "Sobre" do LinkedIn**. Por exemplo, Quant conta como área ativa.
- A Parte B de `utils/sources.md` (outras ligas) serve só de inspiração de estrutura. Nunca copiar dados de outras entidades.

## Diretrizes para agentes

- Todo o conteúdo do site é em **português (pt-BR)**. Termos de mercado consagrados (Equity Research, M&A, Asset Management) ficam em inglês.
- **Nunca invente informações** sobre a liga (datas, números, nomes, parceiros, resultados). Se faltar um dado, a seção sai do site. Não use placeholder.
- Toda menção ao Prospecta FIM deve deixar claro que é um fundo **fictício e educacional**, que não constitui recomendação de investimento.
- Não coloque telefones ou e-mails pessoais de membros no código. Use apenas os canais oficiais da liga.
- O tom deve ser profissional e sóbrio, próximo do mercado financeiro, sem perder a cara de organização estudantil.
- O site é **mobile-first**, já que a maior parte do tráfego vem do Instagram e do LinkedIn.
- Siga o `DESIGN.md` para qualquer decisão visual.
- Sempre usar `cursor-pointer` em botões, links e qualquer elemento clicável.
- O NF é uma organização estudantil independente: o perfil oficial informa que ele não é gerenciado pelo Insper. Use a marca Insper com cuidado e sem sugerir que o site é oficial da instituição.

## Stack e comandos

A definir. Atualize esta seção quando o projeto for inicializado (framework, como rodar, build, lint e deploy).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
