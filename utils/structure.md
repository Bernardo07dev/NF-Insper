# Structure: primeira versão do site do Núcleo de Finanças Insper

Este arquivo define **o que existe no site**: páginas, seções em ordem e o conteúdo de cada uma.
- **De onde vem o conteúdo:** `utils/sources.md`. Os códigos entre colchetes, como [A4], apontam para a seção de lá.
- **Estilo visual:** fica para o `DESIGN.md`.

## Regras de conteúdo

1. **Só entra o que está no LinkedIn** (a página do NF e os posts sobre o NF). Se não está lá, não entra. Não criar seções vazias nem textos genéricos para preencher espaço.
2. **Em caso de conflito, vale o "Sobre" do LinkedIn.** Por isso **Quant é uma área ativa**.
3. **Prospecta FIM:** sempre com a indicação de fundo fictício e educacional.
4. **Sem dados pessoais** de membros: nada de telefone ou e-mail pessoal, e nenhum nome de membro no MVP.
5. **Textos:** podem ser reescritos para a web, mas sem acrescentar fatos. Citações literais ficam entre aspas.

---

## 1. Mapa do site

```
/                     Início
/sobre                Sobre (quem somos, missão, linha do tempo, como funciona)
/areas                Áreas (Equity Research · M&A · Private Equity · Asset Management · Quant)
/prospecta            Prospecta FIM (o fundo + arquivo de Cartas da Gestão)
/parceiros            Parceiros e instituições
/processo-seletivo    Processo Seletivo
/contato              Contato e redes
```

- **Menu:** Sobre · Áreas · Prospecta FIM · Parceiros · Processo Seletivo · Contato. À direita, o botão de destaque **"Processo Seletivo"**.
- **Rodapé, presente em todas as páginas:**
  - logo e nome "Núcleo de Finanças Insper";
  - "Organização estudantil · Perfil não gerenciado pelo Insper" [A1];
  - LinkedIn, Instagram e Linktree [A10];
  - e-mail nucleoprospectainsper@gmail.com e o endereço Rua Quatá, 300, São Paulo [A10];
  - a frase "O Prospecta FIM é um fundo fictício com fins educacionais e não constitui recomendação de investimento.";
  - © ano corrente.

---

## 2. Início (`/`)

| # | Seção | Conteúdo | Fonte |
|---|---|---|---|
| 1 | **Hero** | Título "Núcleo de Finanças Insper". Subtítulo: "Liga do Insper que aproxima seus membros à realidade do mercado financeiro. Desde 2016." CTAs: **Processo Seletivo** → `/processo-seletivo` e **Última Carta da Gestão** → `/prospecta`. Imagem: foto da turma no auditório (capa do LinkedIn) | [A1] |
| 2 | **Números** | **2016** (ano de fundação) · **11–50** membros (faixa do LinkedIn) · **5** parceiros em destaque · **10** Cartas da Gestão em 2026 · **6** entregas por projeto de research | [A1] [A4] [A5] [A7] |
| 3 | **O que fazemos** | Quatro blocos tirados do PS 2026.2: Projetos práticos · Capacitações técnicas · Apresentações para profissionais do mercado · Visitas institucionais | [A2] |
| 4 | **Áreas** | Cinco cards curtos (título + uma linha), com link para a âncora em `/areas`: Equity Research, M&A, Private Equity, Asset Management, Quant | [A4] |
| 5 | **Prospecta FIM** | Bloco de destaque com a definição oficial em uma frase, a última carta (mês e número de páginas) e o link para `/prospecta`. Selo "Fundo fictício" | [A4] [A5] |
| 6 | **Parceiros** | Faixa com J.P. Morgan · Bradesco BBI · XP Inc · BNP Paribas · MMZR Family Office, com link para `/parceiros` | [A7] |
| 7 | **Momentos** | 4 cards de eventos: Luis Stuhlberger (Verde Asset, 2024) · Roberto Sallouti (BTG Pactual, 2025) · Market Makers com Marcos Lisboa (2024) · Visitas a Bradesco BBI, BNP Paribas, Galápagos e Turim | [A6] |
| 8 | **CTA final** | "Uma das ligas mais tradicionais do Insper." Botões para o Processo Seletivo e para as redes sociais | [A2] [A10] |

---

## 3. Sobre (`/sobre`)

| # | Seção | Conteúdo | Fonte |
|---|---|---|---|
| 1 | **Quem somos** | Texto baseado no "Sobre" do LinkedIn: fundado em 2016, liga de mercado financeiro do Insper, projetos em Equity Research e Quant, hoje organizados também em Corporate Finance e Asset Management, e parceiros que oferecem capacitações | [A1] [A2] |
| 2 | **Missão** | "Aproximar os nossos membros à realidade do Mercado Financeiro." (texto de 2023) | [A2] |
| 3 | **Linha do tempo** | 2016 Fundação → 2019 Fundo Prospecta e cartas mensais → 2020 "100,09% desde 2019" (valores teóricos) → 2021 núcleo quantitativo (HFT, arbitragem estatística) → 2023 visitas a Bradesco BBI e BNP Paribas, 11 empresas analisadas no semestre → 2024 Market Makers e painel com Luis Stuhlberger → 2025 criação do Prospecta FIM, primeiro projeto de M&A, palestra de Roberto Sallouti → 2026 primeira Carta Mensal do Prospecta FIM, frente de Private Equity, 10 anos de liga | [A3] |
| 4 | **Como funciona** | A entrada é pelo **programa de Trainee**. A trilha é Trainee → Analista → Mentor/Head → Diretoria, com mandatos semestrais. Ao fim do semestre há premiações internas ("Melhor Projeto de Trainees", "Melhor célula de Asset Management") | [A8] [A9] |
| 5 | **Rotina do semestre** | Capacitações técnicas, apresentações para profissionais do mercado, visitas institucionais e entregas de projeto | [A2] |

---

## 4. Áreas (`/areas`)

É uma página só, com uma âncora por área. No topo vai uma introdução curta: "Projetos práticos em Corporate Finance, Asset Management e Quant."

### 4.1 Corporate Finance

**Equity Research** (`#equity-research`) [A4]
- O que é: projeto semestral em grupo, com acompanhamento de head ou mentor, que cobre uma empresa listada.
- **As 6 entregas** (componente em etapas):
  1. Setorial: concorrentes, drivers, barreiras de entrada, riscos, histórico e tendência do setor.
  2. Overview da Empresa: história, governança, core business, breakdown de receitas e custos.
  3. Intermediária: desenvolvimento das teses.
  4. Modelo.
  5. Valuation: DCF, FCFE, múltiplos, Monte Carlo.
  6. Entrega Final.
- **Empresas já analisadas:** grade com nome e ticker. Rumo, Fras-le, PetroReconcavo, São Martinho, Assaí, Grupo Soma, Movida, Multiplan, Raia Drogasil, Rede D'Or, Renner, Petz, Marcopolo, Embraer, Equatorial, Irani.

**M&A** (`#ma`) [A4]
- Análise de transações: racional estratégico, sinergias e impactos financeiros.
- Projeto em destaque: **Rede D'Or × Fleury (2025.2)**, o primeiro projeto de M&A do NF, com orientação da MAGMA Fusões e Aquisições.

**Private Equity** (`#private-equity`) [A4]
- A frente mais recente da liga, com head próprio desde 2026.
- Capacitação sobre "os aspectos do investimento em Private Equity e suas aplicações no mercado brasileiro" (2024).

### 4.2 Asset Management (`#asset-management`) [A4]
- Gestão do **Prospecta FIM**, com visão macro e abordagem top-down e o objetivo de superar o CDI.
- **Três mesas:** Equities · Fixed Income · Commodities & FX. Há comitês de investimento semanais.
- **Como uma tese é construída:** relatório introdutório → análise macroeconômica, qualitativa e quantitativa → tese com direção e horizonte.
- **Exemplos de teses:** Cobre (long), Café (long), Aço (short), Rúpia Indiana (short), milho, açúcar, BRL/EUR, MXN/CAD, alumínio, USD/JPY, TIPS.
- Link "Conheça o Prospecta FIM" → `/prospecta`.

### 4.3 Quant (`#quant`) [A1] [A3] [A4]
- Uma das duas áreas principais citadas no "Sobre".
- Projetos já desenvolvidos: High Frequency Trading, reversão à média, long & short por cointegração e arbitragem estatística com técnicas econométricas e de Machine Learning.

---

## 5. Prospecta FIM (`/prospecta`)

| # | Seção | Conteúdo | Fonte |
|---|---|---|---|
| 1 | **Hero** | "Prospecta FIM", com a definição oficial: "fundo de investimento multimercado fictício gerido pela área de Asset Management da entidade" | [A4] |
| 2 | **O fundo** | Ficha curta: Tipo: multimercado (fictício) · Gestão: área de Asset Management · Abordagem: macro, top-down · Objetivo: superar o CDI · Mesas: Equities, Fixed Income, Commodities & FX · Comitê: semanal | [A4] |
| 3 | **Histórico** | O Prospecta existe desde 2019, quando era "fundo de investimentos teórico" com carta mensal. Em 2025 a área foi reestruturada e nasceu o Prospecta FIM, que entregou 127% do CDI nos seus primeiros 6 meses, segundo a gestão. Em fevereiro de 2026 saiu a primeira Carta Mensal | [A3] [A4] |
| 4 | **Cartas da Gestão** | Grade de cards, da mais recente para a mais antiga: mês/ano · nº de páginas · botão "Ler no LinkedIn". Cartas de novembro a fevereiro de 2026 (10). Texto padrão: "Nossa leitura do cenário macroeconômico do período e, quando pertinente, comentários sobre posições do fundo." | [A5] |
| 5 | **Aviso** | "Fundo fictício, com fins exclusivamente educacionais. Valores teóricos, sem impostos ou taxas. Não constitui recomendação de investimento." | [A3] |

---

## 6. Parceiros (`/parceiros`)

| # | Seção | Conteúdo | Fonte |
|---|---|---|---|
| 1 | **Intro** | "Nossos parceiros nos acompanham ao longo do semestre por meio de capacitações, mentorias, palestras e visitas." | [A2] |
| 2 | **Parceiros em destaque** | Cards com logo: J.P. Morgan · Bradesco BBI · XP Inc · BNP Paribas · MMZR Family Office. Bradesco BBI e BNP Paribas trazem a linha "Visita ao escritório em 2023" | [A7] [A6] |
| 3 | **Também estiveram com o NF** | Grade com logo ou nome e a atividade: Verde Asset (painel) · BTG Pactual (palestra) · Galápagos Capital (visita) · Turim (visita) · Trígono Capital (capacitação) · Nomad (evento) · Market Makers (podcast) · MAGMA Fusões e Aquisições (mentoria de M&A) · Bradesco Asset Management (mentoria de Asset) · Alaska | [A6] [A7] |
| 4 | **Seja parceiro** | Uma linha de convite e o e-mail da liga | [A10] |

---

## 7. Processo Seletivo (`/processo-seletivo`)

| # | Seção | Conteúdo | Fonte |
|---|---|---|---|
| 1 | **Status** | Faixa com o PS atual. Por enquanto: "PS 2026.2: inscrições até 16/08 às 23:59". Fora do período: "Os processos seletivos acontecem a cada semestre, em fevereiro e agosto. Acompanhe nossas redes." | [A9] |
| 2 | **Por que entrar** | Texto do PS 2026.2: aprofundar conhecimentos em mercado financeiro, desenvolver projetos com instituições de referência e fazer parte de uma das ligas mais tradicionais do Insper | [A2] |
| 3 | **O que você vai viver** | Capacitações técnicas · apresentações para profissionais do mercado · visitas institucionais · projetos em Corporate Finance e Asset Management | [A2] |
| 4 | **Como funciona** | Entrada como Trainee, em projeto de Equity Research ou Asset Management. Depois, a trilha Trainee → Analista → Head | [A8] [A9] |
| 5 | **CTA** | "Inscreva-se", com link para o Linktree ("link da bio"), e um link para o Instagram | [A9] [A10] |

---

## 8. Contato (`/contato`)

- Cards: **LinkedIn** · **Instagram** · **Linktree** · **E-mail** (nucleoprospectainsper@gmail.com) [A10].
- Endereço: Insper, Rua Quatá, 300, São Paulo [A1].
- Sem formulário, porque o site não tem backend.

---

## 9. Dados do site

O conteúdo que muda fica em arquivos de dados, separado dos componentes, para a liga atualizar sem mexer no layout:

| Arquivo | Conteúdo | Atualização |
|---|---|---|
| `cartas` | mês, ano, páginas, link | mensal |
| `processo-seletivo` | semestre, status, data-limite, link | semestral |
| `parceiros` | nome, logo, tipo (destaque / também estiveram), atividade | semestral |
| `eventos` | data, tipo, título, instituição | semestral |
| `empresas-analisadas` | nome, ticker, semestre | semestral |
| `timeline` | ano, marco | raro |

## 10. Fora da primeira versão

Ficam de fora estas seções: Equipe, Alumni, página própria de Eventos, Publicações/relatórios, painel de cota do fundo e FAQ do processo seletivo. Elas dependem de informação que não está no LinkedIn hoje.
