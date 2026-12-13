# Design: site do Núcleo de Finanças Insper

Este documento é a **base do design**. Ele vai ser refinado por iteração com o Bernardo e nada aqui é definitivo até ser aprovado. Ele tem quatro partes:

1. **A marca que o NF já usa.** É ponto de partida obrigatório e prevalece sobre qualquer referência.
2. **As referências escolhidas** e o que tirar de cada uma.
3. **As skills de design** (unslop e style-skill), que valem como regra para qualquer tela.
4. **Direção escolhida e opções de tipografia** para a próxima rodada.

---

## 1. A marca atual do NF (prevalece)

Observada no logo, no avatar e na capa do LinkedIn e na Carta do Gestor do Prospecta FIM (julho/2026).

**Logo**
- **Símbolo:** forma geométrica de **chifres e cabeça de touro**, em linhas brancas grossas com cortes angulares e simetria espelhada.
- **Lockup:** o símbolo, depois uma **barra vertical fina** e então o wordmark em duas linhas, "Núcleo de Finanças" sobre "Insper".
- **Wordmark:** **serifa** clássica, de traço contrastado, peso regular e caixa normal (sem maiúsculas forçadas).
- **Subtítulo opcional:** "Organização Estudantil", em serifa pequena.
- **Aplicação principal:** branco sobre preto.

**Cores**
- O **preto e branco puros** são a identidade. Ainda não existe cor de destaque.
- A capa da carta usa **preto com um leve degradê de tom** (preto puro nas bordas e cinza-carvão no centro). É uma variação dentro do mesmo neutro, não uma troca de cor.

**Imagem**
- **Touro em line art**: ilustração de traço fino e ornamental, usada como **marca d'água grande e de baixo contraste** sobre o preto (cinza escuro sobre preto).
- **Foto institucional:** a turma em traje social, em auditório com cortina vermelha (capa do LinkedIn).

**Tipografia nos documentos**
- **Capa da carta:** título "Prospecta FIM" em **sans-serif bold** grande e branco, alinhado à esquerda embaixo; subtítulo "Carta do Gestor" em sans regular com espaçamento aberto; data alinhada à direita na mesma linha.
- **Miolo:** títulos de seção em sans-serif semibold ("Introdução", "Disclaimer"), corpo em sans regular justificado, e o layout em **duas colunas**.
- **Cabeçalho das páginas internas:** símbolo à esquerda, **filete horizontal fino** em toda a largura e, à direita, a faixa "Carta do Gestor | Julho de 2026" sobre fundo escuro.
- **Marca d'água:** o símbolo em cinza muito claro ao fundo das páginas brancas.
- **Rodapé:** número da página pequeno, no canto direito.

**O que levar para o site**
- Preto e branco como base. A cor entra, se entrar, como exceção decidida na iteração.
- **Serifa** associada à marca e ao institucional, **sans** para conteúdo e dados, como já acontece nos documentos.
- **Touro em line art** como possível **momento visual** do site, já que é um ativo próprio e não uma decoração genérica.
- Filetes finos e barra vertical do lockup como linguagem gráfica.
- O **disclaimer** do Prospecta já tem texto e tom definidos na carta. O site reaproveita.

---

## 2. Referências escolhidas

Escolhidas pelo Bernardo entre cerca de 30 sites analisados. **Tirar qualidades, nunca copiar layout ou tema.**

### 2.1 J.P. Morgan (jpmorgan.com)
- **Tom:** institucional, calmo, editorial.
- **Tipografia:** títulos grandes em **serifa de peso leve**, com tom marrom-escuro ou quase preto, e entrelinha generosa. O corpo é em sans neutra.
- **Superfícies:** branco e **painéis em off-white quente**, que separam blocos sem precisar de borda.
- **Layout:** **split assimétrico**. Texto de um lado e imagem do outro, deslocada da grade e "sangrando" para fora do painel, o que cria profundidade com planos sobrepostos.
- **Destaques de conteúdo:** uma **faixa de abas com três insights**, divisores verticais finos e um sublinhado de cor no item ativo.
- **Cards das áreas:** fundo off-white, título com chevron e texto curto. São sóbrios, sem sombra.
- **Botões:** retangulares e com cantos quase retos, numa única cor de destaque (teal).
- **Para o NF:** o ritmo editorial com serifa leve e muito respiro, o split assimétrico e a faixa de abas, que serviria para a carta do mês e o processo seletivo.

### 2.2 Lazard (lazard.com)
- **Tom:** autoridade, banco de investimento clássico.
- **Hero:** ocupa a tela inteira, em **azul-marinho muito escuro**, com uma imagem abstrata de **feixes de luz e superfícies curvas** que fica discreta e não compete com o texto.
- **Tipografia:** **título serifado enorme e leve**, alinhado à esquerda, ocupando quase dois terços da largura. A serifa é a protagonista.
- **Navegação:** fina, com um **filete sob o menu** e uma barra utilitária menor no topo (Investor Relations, Media, Alumni).
- **Trilho lateral de notícias:** lista vertical à direita, com o item ativo em superfície levemente mais clara.
- **Abaixo do hero:** duas colunas, com uma **declaração em serifa grande** à esquerda e o parágrafo em sans à direita.
- **Para o NF:** o hero escuro de tela cheia com serifa grande, o par declaração serifada + parágrafo sans e o trilho lateral, que poderia listar as últimas Cartas ou os eventos.

### 2.3 Pátria Investimentos (patria.com)
- **Tom:** contemporâneo e confiante, mas institucional.
- **Hero:** **campo de cor única** que ocupa toda a tela. É uma **fotografia de superfície material**, com dobras curvas iluminadas que parecem papel ou tecido. É um único momento rico; o resto é silêncio.
- **Tipografia:** **grotesk geométrica de peso leve** e tamanho grande, alinhada à esquerda, na parte calma da imagem.
- **Botão:** um só, pequeno, retangular e **escuro** sobre a imagem.
- **Navegação:** mínima. Logo em letras espaçadas, links em sans e um único botão escuro de destaque ("Shareholders").
- **Para o NF:** a ideia de **um único momento material** no hero, fotografado e com luz real. Em versão NF, seria uma superfície escura, monocromática, iluminada. Também a grotesk leve para títulos contemporâneos e a disciplina de ter uma só ação.

### 2.4 Two Sigma (twosigma.com)
- **Tom:** científico, rigoroso, quant.
- **Hero:** título **curto e centralizado** em sans geométrica **bold** ("It starts with a hypothesis"), uma linha de apoio e uma **seta circular** convidando a rolar.
- **Assinatura:** **linhas-guia verticais finas** desenhando as colunas da grade ao fundo da página inteira. A estrutura fica visível, como papel milimetrado.
- **Números:** uma fileira de **números grandes sem card** ($85B+, ~1,700, 25, ~640), com legenda curta abaixo, alinhados na grade e separados por um filete.
- **Cards:** cinza muito claro, cantos médios, título em sans e um botão circular "+ Expand".
- **Cuidado:** o degradê ciano/violeta do hero e o banner violeta são justamente o que a skill unslop proíbe. Não importar.
- **Para o NF:** as **linhas-guia da grade** como assinatura (combinam com dados e com o Quant), a **fileira de números sem card** e a frase curta e precisa no hero.

### 2.5 Bruin Asset Management, liga da UCLA (bruinassetmanagement.com)
- **Tom:** liga estudantil com orgulho de tradição.
- **Hero:** **foto em preto e branco, de tela cheia, da estátua do mascote** (o urso da UCLA), recortada bem de perto, com textura e volume.
- **Tipografia:** título **serifado** branco, centralizado, sobre a foto.
- **Navegação:** links pequenos à esquerda, logo centralizado (símbolo + nome serifado em duas linhas) e redes sociais à direita.
- **Para o NF:** é a referência mais próxima da marca. O NF também tem um animal (o touro), também é preto e branco e também usa serifa. A lição é **usar o animal como imagem real e material**, com textura e luz, em vez de só ícone.

### 2.6 Stripe (stripe.com): só detalhes
O Bernardo pediu **apenas detalhes**, porque o site precisa continuar institucional. Não importar as cores nem os degradês.
- **Título em dois tons:** a primeira frase em cor primária e a continuação em cinza secundário, na mesma linha de texto. A hierarquia vem da cor, não do peso.
- **Linhas-guia verticais** que emolduram o conteúdo, como no Two Sigma.
- **Prévias construídas em código com dados plausíveis**, em vez de ilustração. No NF: o card da Carta da Gestão, a ficha do fundo e a grade de empresas analisadas.
- **Faixa de logos** de parceiros, monocromática e alinhada.
- **Microdetalhe vivo:** contador pequeno em mono no topo do hero ("PIB global em execução..."). No NF, só se houver dado verdadeiro, como a data da última carta.
- **Cards de tamanhos diferentes** numa grade com ritmo, em vez de cards todos iguais.

---

## 3. Skills de design (regras obrigatórias)

### 3.1 unslop

Criada por Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licença CC BY 4.0. Manter este crédito.

**Princípio:** a riqueza fica em **um ou dois momentos de conteúdo**. A interface (navegação, botões, bordas, rótulos) fica **silenciosa**. Uma tela limpa que poderia ser de qualquer produto é só o próximo template. Cada tela precisa terminar com algo que **só o NF** teria.

**O que é bom**
- **Um elemento brilhante por tela:** objeto renderizado, cena ou gráfico rico. Todo o resto fica quieto.
- **Interface quieta:** neutros tingidos e um único destaque. Nada brilha.
- **Uma ideia clara:** dá para dizer em uma frase o que o visual mostra e por que pertence ao NF.
- **Texto em espaço calmo:** título curto e específico, uma ação primária e uma secundária.
- **Material real:** prévias com dados plausíveis e objetos com peso, luz e sombra.

**Direção.** Antes de qualquer tela, escrever 5 linhas, derivadas do produto e nunca de tendência:
- **Product:** o que é e para quem.
- **Character:** 2 ou 3 palavras concretas. Proibido: clean, modern, sleek, minimal, premium.
- **World:** o lugar ou material de onde o produto vem.
- **Moments:** 1 ou 2 lugares com cor e material ricos.
- **Signature:** um detalhe pequeno e exclusivo, usado com consistência.

Se existe marca real (logo, cor, fonte que não é slop), ela é mantida e a direção é construída em volta dela. **Para o NF, a marca da seção 1 é marca real.**

**As 9 passadas, em ordem**
1. **Espaçamento:** grade de 4px, coisas iguais com tamanhos iguais, espaço que mostra agrupamento, alinhamento em colunas e padding de acordo com a densidade.
2. **Cor:** uma rampa de neutros tingida pelo "world", três papéis de texto (primário, secundário, apagado) e um destaque raro com contraste de 4.5:1. Nada de degradês entre cores, texto em degradê, glows, sombras coloridas ou blobs. Bordas são filetes a 6–10% de opacidade. No escuro, a profundidade vem de degraus de superfície, não de sombra.
3. **Ícones:** um só conjunto (lucide, se não houver outro), 16–18px, traço 1.5, na cor do texto. Sem emoji.
4. **Texto:** títulos que dizem o que é e para quem, sem exclamação, sem ponto final em rótulos e títulos, sem palavras de hype, sem afirmações que não dá para verificar e com dados plausíveis.
5. **Tipografia:** uma família de interface e no máximo uma parceira (display ou mono). Pesos de 400 a 500, 600 só em ênfase rara. Hierarquia por tamanho e cor. Caixa de frase, sem rótulos em maiúsculas espaçadas, sem itálico de ênfase. Números com `tabular-nums` e um único formato.
6. **Layout:** manter as seções e a ordem. O hero ideal é uma cena de borda a borda com o texto na área calma, ou um split assimétrico. Títulos longos alinhados à esquerda. Uma ação primária e no máximo uma secundária. Navegação quieta. A primeira tela é composta como um todo, sem faixa morta. No mobile, empilhar em ordem de leitura.
7. **Detalhes:** raios aninhados (interno = externo − padding), controles 8–10, cards 12–16. Contagens e meta em texto mono apagado. Gráficos com um destaque e grade apagada. Estados de hover e foco dentro da paleta, com anel de foco visível. A assinatura aparece só onde pertence.
8. **Visuais:** nada de enfeite (orbs, blobs, cubos, grades brilhantes). O hero mostra algo verdadeiro: cena do "world" ou prévia do produto feita em código, com um momento dentro.
9. **Movimento:** nada de loop sem motivo, `transition-all`, molas ou `hover:scale`. Movimento só para explicar. Uma curva de easing e poucas durações. No máximo uma entrada no carregamento.

**Não fazer**
- Trocar nome ou logo reais.
- Mudar o que o produto é.
- Substituir uma decoração por outra (glass, grain, neon, bento).
- Inventar dados.
- Repetir o mesmo visual para todo produto.

**Checklist final**
- [ ] A direção está escrita e todas as passadas a seguem.
- [ ] Todo espaçamento está na grade de 4px.
- [ ] Ícones, rótulos e números estão alinhados em coluna.
- [ ] Uma rampa de neutros, três papéis de texto e um destaque com contraste.
- [ ] Sem degradês entre cores, glows ou blobs.
- [ ] Sem emoji.
- [ ] Um conjunto de ícones, num só tamanho e traço.
- [ ] Pesos de 400 a 600, sem maiúsculas espaçadas, sem itálico de ênfase.
- [ ] Sem exclamação, sem saudação e sem afirmações não verificadas.
- [ ] Números num só formato e tabulares.
- [ ] Raios aninhados batem.
- [ ] O hero tem visual real.
- [ ] A primeira tela está composta, sem faixa morta.
- [ ] Movimento contido.
- [ ] **Teste do template:** trocando o nome NF por outra liga, a tela ainda serviria? Se sim, reforçar a direção.

### 3.2 style-skill

Diretrizes de estilo visual e UI/UX para experiências distintas, sem cara de template.

- **Identidade única:** paleta, tipografia e layout escolhidos para o contexto, fugindo de clichês de IA ou template.
- **Hero e ponto focal:** o elemento principal reflete a essência do produto. Evitar o padrão número grande + rótulo pequeno + degradê decorativo, a menos que seja de fato a melhor escolha.
- **Moderação:** impacto visual concentrado em um ponto marcante, com o entorno limpo e funcional.
- **Tipografia:** uma ou no máximo duas famílias bem distintas, escala clara e linhas de leitura com menos de 80 caracteres. Serifa pede entrelinha um pouco maior que sans.
  - Não destacar uma palavra do título com cor ou itálico sem propósito.
  - Evitar ALL CAPS em excesso.
  - Eliminar etiquetas e subtítulos desnecessários acima de títulos.
- **Cor:** base de 4 a 6 hex equilibrados, com contraste alto. Bordas, divisores e números codificam hierarquia real, não decoração.
- **Padrões genéricos a evitar:**
  - fundo creme com terracota e serifa padrão;
  - fundo quase preto com verde ácido ou vermelhão;
  - layout SaaS com cards de mesmo raio e sombras cinzas sem hierarquia.
- **Movimento:** sutil e intencional, respondendo a ações. Evitar fade-and-slide repetido em todo card no scroll.

---

## 4. Direção escolhida e opções de tipografia

Esta rodada orienta a aplicação das referências da seção 2. As fontes continuam em avaliação.

- **Produto:** site institucional para alunos conhecerem o Núcleo, seus projetos e suas publicações.
- **Caráter:** sóbrio, preciso e editorial. J.P. Morgan e Lazard orientam a composição.
- **Universo:** a capa preta e o papel branco da Carta do Gestor, com a presença material de uma escultura.
- **Momento principal:** opção A, touro escultural em 3D, em metal escuro com luz lateral discreta revelando o volume. Preservar uma área calma para o título. A escultura não substitui o logo.
- **Assinatura proposta:** o filete fino do cabeçalho da carta, usado para separar título e metadados, sem grade permanente ao fundo.

### Composição e cor

Base híbrida com predominância escura. Preto e branco conduzem a página; poucos cinzas neutros distinguem planos e texto secundário. Reservar o branco para trechos de leitura. Se houver cor, usar apenas tons escuros discretos, sem acento saturado. Preservar contraste de leitura.

Usar margens generosas, títulos alinhados à esquerda e colunas assimétricas. Alternar declarações curtas e imagens com trechos de leitura, como no J.P. Morgan. Do Lazard, trazer o contraste de escala entre a manchete e o texto de apoio. Evitar que a interface pareça um painel de dados ou uma sequência de cards.

### Alternativas de abertura preservadas, não escolhidas

- B. Touro em traço fino, como na capa do Prospecta FIM.
- C. Superfície abstrata monocromática inspirada na geometria da marca.
- D. Fotografia institucional em preto e branco do campus, dos membros ou de São Paulo.
- E. Símbolo geométrico original do NF como objeto tridimensional.

### Tipografia em avaliação

Comparar em [amostras de tipografia](fontes.html) sem alterar o lettering do logo. As serifas nos títulos são uma hipótese de teste; nem o par nem a abrangência do uso da serifa estão fechados.

| Opção | Títulos | Texto e interface | O que observar |
|---|---|---|---|
| 1 | Cormorant Garamond | Manrope | Traços delicados, contraste com uma sans geométrica |
| 2 | Instrument Serif | Geist | Manchetes estreitas, próximas do efeito da Lazard |
| 3 | Libre Caslon Display | IBM Plex Sans | Formas clássicas e texto técnico, na linha do J.P. Morgan |
| 4 | Newsreader | DM Sans | Leitura de títulos longos e de conteúdo editorial |
| 5 | Bodoni Moda | Plus Jakarta Sans | Contraste acentuado entre hastes e traços finos |
