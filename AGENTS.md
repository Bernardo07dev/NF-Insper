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

1. **Início (hero)**: quem é o NF em uma frase, com chamada para o processo seletivo e para as redes sociais.
2. **Sobre / História**: como e quando a liga surgiu (2016), missão e o que os membros vivem ao longo do semestre.
3. **Áreas**: as frentes de atuação da liga. As que aparecem nas publicações públicas são:
   - Corporate Finance (Equity Research, M&A, Private Equity)
   - Asset Management (gestão do *Prospecta FIM*, fundo multimercado fictício com Carta da Gestão mensal; equities, renda fixa, commodities & FX)
   - Quant
   > A divisão oficial de áreas ainda precisa ser confirmada com a diretoria antes de ir para o site.
4. **Parceiros**: J.P. Morgan, Bradesco BBI, XP Inc, BNP Paribas, MMZR Family Office (lista a confirmar e manter atualizada).
5. **Publicações** (opcional): Cartas da Gestão do Prospecta FIM e relatórios de research.
6. **Processo seletivo**: como funciona, datas e link de inscrição.
7. **Contato / Redes sociais**:
   - LinkedIn: https://www.linkedin.com/company/nucleo-de-financas-insper/
   - Instagram: https://www.instagram.com/nucleodefinancas/
   - Linktree: https://linktr.ee/inspernucleodefinancas

## Documentos do projeto

- `AGENTS.md` (este arquivo): contexto e regras para agentes de IA.
- `DESIGN.md` (a criar): identidade visual, tipografia, cores, componentes e referências de inspiração.

## Diretrizes para agentes

- Todo o conteúdo do site é em **português (pt-BR)**. Termos de mercado consagrados (Equity Research, M&A, Asset Management) ficam em inglês.
- **Nunca invente informações** sobre a liga (datas, números, nomes de membros, parceiros, resultados). Se faltar um dado, deixe um placeholder claro, como `[A CONFIRMAR]`.
- Não coloque telefones ou e-mails pessoais de membros no código. Use apenas os canais oficiais da liga.
- O tom deve ser profissional e sóbrio, próximo do mercado financeiro, sem perder a cara de organização estudantil.
- O site é **mobile-first**, já que a maior parte do tráfego vem do Instagram e do LinkedIn.
- Siga o `DESIGN.md` para qualquer decisão visual.
- O NF é uma organização estudantil independente: o perfil oficial informa que ele não é gerenciado pelo Insper. Use a marca Insper com cuidado e sem sugerir que o site é oficial da instituição.

## Stack e comandos

A definir. Atualize esta seção quando o projeto for inicializado (framework, como rodar, build, lint e deploy).
