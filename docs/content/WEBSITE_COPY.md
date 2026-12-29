# PXTO — Website Copy (First Draft)

**Version:** 1.0 — first complete draft
**Status:** Draft for review. Nothing here is approved.
**Language:** Site copy is **Portuguese**. Editorial notes are in English.
**Sources:** [`../PRD.md`](../PRD.md) · [`../brand/BRAND_FOUNDATION.md`](../brand/BRAND_FOUNDATION.md) · [`../strategy/POSITIONING.md`](../strategy/POSITIONING.md) · [`../narrative/NARRATIVE.md`](../narrative/NARRATIVE.md) · [`../architecture/SITEMAP.md`](../architecture/SITEMAP.md) · [`../architecture/PAGE_SPECS.md`](../architecture/PAGE_SPECS.md) · [`../projects/PROJECT_FRAMEWORK.md`](../projects/PROJECT_FRAMEWORK.md)

---

## How to read this document

### Copy markers

| Marker | Meaning |
| --- | --- |
| `FIXED` | Verbatim from the PRD (§6, §12, §13, §14, §15, §16, §23–§26, §29). Change only by human decision |
| `DRAFT` | Written here. Reviewable, rewritable, not approved |
| `⚠ CONFIRMAR` | Asserts a fact only PXTO can verify. **Must be confirmed or removed before publication** (§53) |
| `⟦PLACEHOLDER⟧` | Information that does not exist yet. **Must not be invented** |
| `PROPOSAL` | Section whose existence or structure is not yet approved upstream |

### Headline direction used

Per the recommendation in Narrative §16.1, not yet approved:

- **Direction A** (the PRD's capability-forward message) in the Home hero — `FIXED`
- **Direction B** (the gap) in the Problema and Posicionamento sections
- **Direction E** (method-forward) in Como trabalhamos and Contato

If PXTO chooses a different direction, the hero stays (it is fixed by §12) and
the Problema, Posicionamento and Contato sections are rewritten.

### What this draft does not contain

`DERIVED` — §53; Positioning §13. Verified absent from every page:

no client names · no client logos · no testimonials · no metrics, percentages or
figures of any kind · no awards · no certifications · no partners · no revenue ·
no project or client counts · no performance results · no team size · no founding
date · no years of experience · no superlatives · no first-person singular.

### Nota sobre os dois projetos

Atualizado em 24/12/2026, com o que o responsável informou em sessão:

- **Casa Easier** (slug `furniture-visualization`): nível A, com nome.
- **AI Interior Designer**: projeto próprio, sem cliente. O texto não afirma
  contratação.

Registro das liberações em `docs/projects/<slug>.md`.

---

# PART I — Global copy

## 1. Navbar

`FIXED` — §10.1

| Element | Label | Destination |
| --- | --- | --- |
| Logo | PXTO | `/` |
| Link | Soluções | `/solucoes` |
| Link | Projetos | `/projetos` |
| Link | Sobre | `/sobre` |
| Link | Contato | `/contato` |
| CTA | **Fale com a PXTO** | `/contato` |

**Microcopy** — `DRAFT`
Mobile menu open: `Menu` · close: `Fechar` · aria-label: `Abrir menu de navegação`
Logo aria-label: `PXTO — página inicial`

## 2. Footer

`DRAFT` — structure proposed in SITEMAP §3.4

**Descriptor line**
> Tecnologia aplicada aos desafios reais das empresas.

*(Reuses the §6 complementary message. Consistent, and avoids inventing a second
company description.)*

**Column — Soluções:** Integrações · Automação · Software · Sites
**Column — Navegação:** Projetos · Sobre · Contato
**Column — Contato:** ⟦PLACEHOLDER — e-mail⟧ · ⟦PLACEHOLDER — telefone/WhatsApp⟧
**Legal line:** `© {ano} PXTO. Todos os direitos reservados.` · ⟦PLACEHOLDER —
link de privacidade, se LGPD aplicável⟧

> **Prohibited in the footer:** social proof of any kind, client logos, badges,
> counters, awards (Positioning §13.6). Social links only for accounts that
> exist and are maintained as PXTO — none is documented. **Do not add placeholder
> icons.**

## 3. CTA labels

`FIXED` — §29

| Context | Label |
| --- | --- |
| Primary, site-wide | **Fale com a PXTO** |
| Hero secondary | **Ver projetos** |
| Contextual | Vamos conversar · Conte seu projeto · Quero conversar sobre meu projeto · Começar uma conversa |
| Solution cards | Ver integrações · Ver automação · Ver software · Ver sites |
| Project cards | Ver projeto |
| Projects index link | Ver todos os projetos |

**Prohibited:** "Saiba mais" as a primary CTA · "Clique aqui" · "Solicite agora"

## 4. Metadata pattern

`DRAFT` — SITEMAP §6

Title pattern: `{Página} — PXTO` · Home is the exception (§5.1).
Per-page titles and descriptions appear with each page below.

## 5. 404

`DRAFT`

> ### Esta página não existe.
> O endereço pode ter mudado ou o link pode estar incorreto.
>
> **[Voltar para a home]** · **[Ver soluções]** · **[Fale com a PXTO]**

---

# PART II — Pages

# 1. Homepage: `/`

> **Revisão de 10/11/2026, feita em sessão com o responsável.** A Home passou a
> seguir o protótipo H612 do Stitch e a comunicar o modelo de contratação
> **resultado como serviço** (`../strategy/POSITIONING.md` §18). Esta parte do
> documento foi reescrita em português por ter sido tocada (`CLAUDE.md` §1).
>
> O que mudou em relação à versão anterior:
>
> - O secundário do Hero passou de "Ver projetos" para **"Ver soluções"**, que
>   rola até a seção Soluções. Nenhum projeto está liberado.
> - O corpo do Problema voltou em versão curta, e o reenquadramento ficou em
>   duas frases.
> - Entrou a seção **Modelo de trabalho** (1.4), com o copy de OaaS.
> - **Projetos e Diferenciais saíram da Home.** Projetos volta quando houver ao
>   menos um projeto liberado. Diferenciais não tem conteúdo aprovado.
> - O processo na Home não tem numeração.
> - O CTA final passou a ser só título e botão.
>
> Rótulos: `FIXED` é texto do PRD. `DRAFT` é texto escrito neste projeto e ainda
> sem aprovação formal do posicionamento. O PRD §12 foi revisado na mesma data.

**Metadata**, `DRAFT`
Title: `PXTO. Integração de sistemas, automação de processos e software sob medida`
Meta description: `A PXTO conecta sistemas, automatiza processos e constrói software sob medida. Você descreve o resultado que precisa na operação, e a PXTO cuida do caminho até ele.` (revisada em 11/11/2026)

---

## 1.1 Hero

`FIXED`, PRD §12, exceto o secundário, revisado em 10/11/2026.

> # Conectamos sistemas. Automatizamos processos. Construímos soluções.
>
> Tecnologia aplicada aos desafios reais das empresas.
>
> **[Fale com a PXTO]**  **[Ver soluções]**

O Hero é só texto, centralizado num contêiner arredondado, sem imagem nem
diagrama. A luz do mouse (`GlowField`) é atmosfera e não tem texto. O secundário
aponta para `#solucoes`, na própria página.

---

## 1.2 Problema

Título `FIXED`, PRD §13. Corpo e reenquadramento `DRAFT`.

> ## Sua empresa já tem tecnologia. O problema é quando ela não conversa.
>
> Cada ferramenta foi contratada para resolver um problema específico. Nenhuma
> delas foi feita para conversar com as outras. O espaço entre elas acaba sendo
> preenchido por pessoas.

### As seis situações

Os seis títulos são `FIXED` (PRD §13). As descrições são `DRAFT`.

| Situação | Descrição |
| --- | --- |
| **Sistemas desconectados** | Duas ferramentas guardam a mesma informação. Nenhuma das duas é a versão oficial. |
| **Processos manuais** | Existe trabalho na sua operação que só existe porque nada se conecta. |
| **Dados duplicados** | A mesma informação é digitada mais de uma vez, em lugares diferentes, por pessoas diferentes. |
| **Informações espalhadas** | Nenhum lugar responde sozinho a uma pergunta simples do dia a dia. |
| **Tarefas repetitivas** | Pessoas qualificadas executando trabalho mecânico. |
| **Ferramentas que não atendem** | O software resolve o caso geral. O seu caso é exatamente o que sobra. |

### Reenquadramento

`DRAFT`, `NARRATIVE.md` §3.2, movimento 3. **Retirado da Home em 13/11/2026, por
decisão do responsável.** A frase abaixo fica preservada aqui e não é renderizada.
`NARRATIVE.md` §3.2 ainda lista o movimento 3 e precisa ser atualizado por um humano.

> Nada disso é consequência de uma decisão errada. E tem solução.

A versão anterior era mais longa ("É o que acontece quando a operação cresce mais
rápido que as ferramentas que ela foi juntando pelo caminho.").

**Apresentação (11/11/2026):** as seis situações ficam num cartão arredondado e são
numeradas de 01 a 06 (CSS, não é texto). O texto é o acima, e não o que o Stitch reescreveu
em jargão. A curta mantém as
duas funções do movimento: tira a culpa do visitante e anuncia a solução.

---

## 1.3 Posicionamento

`DRAFT`. Depende da decisão de território (`POSITIONING.md` §14). **Reescrever se
o território mudar.**

> ## O problema não está nos seus sistemas. Está entre eles.
>
> A PXTO trabalha nesse espaço: entre as ferramentas, entre os processos, entre o
> que o software faz e o que a sua operação realmente precisa.

**Apresentação (11/11/2026):** centralizado e limpo, num contêiner arredondado, com uma linha
curta entre o título e o parágrafo. Sem aspas (o título não é uma citação) e sem a etiqueta
"TESE ESTRUTURAL" que o Stitch pôs (era texto novo).

Só texto, sobre o fundo secundário do tema. A foto de fundo saiu em 10/11/2026:
contrariava `CLAUDE.md` §4.8, §7.5 e §7.15.

---

## 1.4 Modelo de trabalho

`DRAFT`. **Seção nova**, de 10/11/2026. Comunica resultado como serviço
(`POSITIONING.md` §18). **Fica entre Posicionamento e Soluções**, porque o
visitante já entendeu o problema e ainda não viu as ferramentas.

> ## Você define o resultado. A PXTO assume o caminho até ele.
>
> Em vez de comprar horas ou ferramentas, você descreve o que precisa que
> aconteça na operação.
>
> A PXTO desenha, constrói e conecta o que for necessário para chegar lá.
>
> Você não precisa chegar com a solução pronta, nem saber qual tecnologia usar.

**Apresentação (11/11/2026):** a primeira linha vai num painel rotulado **"Você"**, a segunda
num painel rotulado **"PXTO"**, com uma seta entre os dois, e a terceira embaixo, centralizada.
Os rótulos "Você" e "PXTO" são o único texto novo (`DRAFT`) e vêm do próprio título. A
exploração do Stitch tinha inventado marcadores ("escopo estratégico", "governança",
"sustentação contínua"), e nenhum entrou.

A terceira linha foi aprovada em 11/11/2026. **Limites de redação.** Descreve um modelo de trabalho, não promete resultado. Não
cita prazo, métrica, índice de sucesso nem garantia. "Assume o caminho" nunca vira
"garantimos o resultado". Ver `POSITIONING.md` §18.3.

---

## 1.5 Soluções

Título e as quatro descrições `FIXED`, PRD §14. Rótulos dos links `DRAFT`.

> ## Tecnologia para resolver problemas reais.
>
> O resultado define o instrumento. Qual deles se aplica é uma conclusão do
> diagnóstico.

A linha sob o título (`DRAFT`) é a ponte entre o Modelo de trabalho e as quatro
soluções, aprovada em 11/11/2026.

**Apresentação (11/11/2026):** quatro cartões idênticos com borda arredondada, cada um com
título, descrição e o link separado por uma linha. Sem ícone e sem numeração (o Stitch pôs
ambos, e numerar quatro pares sugeriria ordem). As descrições são as `FIXED`, e não as que o
Stitch reescreveu.

**Integrações**, `FIXED`
> Conectamos sistemas, APIs e ferramentas para que informações possam circular
> automaticamente entre diferentes plataformas.
> **[Ver integrações]**

**Automação**, `FIXED`
> Transformamos processos repetitivos em fluxos automatizados, reduzindo trabalho
> manual e aumentando eficiência.
> **[Ver automação]**

**Software**, `FIXED`
> Desenvolvemos aplicações e sistemas sob medida para necessidades específicas de
> negócio.
> **[Ver software]**

**Sites**, `FIXED`
> Criamos sites modernos, rápidos e responsivos para empresas que precisam
> estabelecer ou fortalecer sua presença digital.
> **[Ver sites]**

A introdução ("Quatro formas de resolver o mesmo tipo de problema...") saiu da
Home, porque repete `solucoesPage.overview`. Continua em `/solucoes`.

---

## 1.6 Como trabalhamos

Nome e primeira linha de cada passo `FIXED`, PRD §15.

> ## Como trabalhamos
>
> Não começamos pela tecnologia. Começamos pelo problema.

**Entendemos**: Mapeamos o problema, contexto e objetivo.

**Desenhamos**: Definimos a melhor abordagem para transformar a necessidade em
solução.

**Construímos**: Desenvolvemos a solução utilizando as tecnologias mais adequadas
ao problema.

**Integramos**: Conectamos a solução ao ecossistema existente do cliente quando
necessário.

**Evoluímos**: Monitoramos, ajustamos e evoluímos a solução conforme novas
necessidades. ⚠ **CONFIRMAR**: este passo sugere um compromisso depois da entrega
que ainda não foi definido comercialmente (`POSITIONING.md` §17.3). Manter a linha
do PRD e **não acrescentar nenhuma promessa de continuidade**.

Fechamento, que cumpria o PRD §15 (nunca dizer que todo projeto passa pelas cinco
etapas). **Retirado da Home, de `/solucoes` e de `/sobre` em 13/11/2026, por decisão
do responsável.** O texto fica preservado aqui e não é renderizado. Sem ele, a
numeração 01 a 05 é a única indicação de ordem, e nada na página diz que um projeto
pode pular etapas: o PRD §15 deve ser reavaliado por um humano.

> Nem todo projeto passa por todas as etapas. O que não muda é a ordem: entender
> antes de construir.

Na Home os passos aparecem numa **linha do tempo horizontal** (11/11/2026), num cartão
arredondado, com cinco nós numerados 01 a 05 ligados por uma linha. A numeração tem sentido
aqui: a ordem é a informação. Os cinco nós são iguais, e o Stitch destacava o 05, o que daria
ênfase a "Evoluímos" (⚠ CONFIRMAR). As segundas linhas (`DRAFT`) não entram na Home.

---

## 1.6b Parcerias

`DRAFT`. **Seção nova**, de 11/11/2026. Fica **logo abaixo do Hero**.

> - Play9ContentGroup
> - Casa Easier

**Sem título visível** (decidido em 11/11/2026). Existe um `h2` "Parcerias" só para leitor de
tela. Os nomes passam numa faixa contínua, como o "logo roll" do protótipo, **logo abaixo do
Hero**. Não há botão de pausa, e a lista real fica disponível uma vez só para leitor de tela.

**Limites.** Só o nome, em texto, e a repetição na faixa é técnica. Sem logo, número, depoimento, descrição, setor ou
resultado atribuído. Nenhuma relação além de "parceria" é afirmada, e "cliente" não é usado.
Os nomes estão como o responsável informou, e a grafia oficial a confirmar. A autorização é
declarada, com o comprovante escrito a anexar (`../parcerias.md`). **Se nenhuma empresa
estiver autorizada, a seção inteira é omitida.** Vocabulário proibido: "nossos clientes",
"empresas que confiam", e qualquer número de empresas.

---

## 1.7 Projetos e Diferenciais: fora da Home

**Projetos** saiu da Home em 10/11/2026. Nenhum projeto está liberado
(`CLAUDE.md` §0.5), e uma seção sem conteúdo se omite. **Volta quando houver ao
menos um projeto com liberação assinada.** Título e subtítulo continuam `FIXED`
(PRD §16):

> ## O que construímos.
>
> Soluções desenvolvidas para transformar ideias e problemas em produtos digitais
> funcionais.

**Diferenciais** saiu da Home na mesma data. O PRD §11.2 lista o bloco sem
definir conteúdo, e o texto proposto (`PROPOSAL`) nunca foi aprovado. O texto
continua no código, em `diferenciais` (`src/content/home.ts`), e é usado em
`/sobre`. Se o bloco voltar, não pode virar barra de números, fileira de selos
nem faixa de logos (`NARRATIVE.md` §7.3).

---

## 1.8 CTA final

`DRAFT`. Alinhado ao modelo de trabalho. Só título e botão.

> ## Conte o resultado que você precisa.
>
> **[Fale com a PXTO]**

**Apresentação (11/11/2026):** o texto fica **alinhado à esquerda**, na mesma coluna das outras
seções. O Stitch acrescentava uma etiqueta, um parágrafo ("Nossa equipe técnica analisa a
topologia...") e "confidencialidade garantida por NDA", e nada disso entrou: era texto e
promessa inventados, e "nossa equipe" é vocabulário proibido.

A versão anterior era "Descreva o problema. A solução é o nosso trabalho.", com o
apoio "Você não precisa chegar com uma especificação pronta, nem saber qual
tecnologia usar." Esse apoio é aproveitável, e pode voltar em outra página.

---

# 2. Soluções — `/solucoes`

**Metadata** — `DRAFT`
Title: `Soluções — PXTO`
Meta description: `Integrações, automação, software sob medida e sites. O resultado que a operação precisa define o instrumento, e o diagnóstico mostra qual dos quatro se aplica.`
(Revisado em 11/11/2026. Antes: "Quatro formas de resolver o mesmo tipo de problema — o diagnóstico define qual se aplica.")

---

## 2.1 Hero

`DRAFT`

> # Quatro instrumentos para chegar ao mesmo resultado.
>
> Integrações, automação, software e sites. O resultado define o instrumento.

(Revisado em 11/11/2026. Antes: "Quatro formas de resolver o mesmo problema." e
"O que muda é o instrumento, não a forma de trabalhar.")

## 2.2 Visão geral

`DRAFT` — establishes the shared logic before the four appear, so the page does
not read as a service menu (Narrative §8.1).

> ## Uma capacidade, quatro instrumentos.
>
> Quase todo problema que chega até nós tem a mesma origem: a operação cresceu e
> as ferramentas não acompanharam. O que muda é onde a lacuna aparece.
>
> Às vezes ela está entre dois sistemas que deveriam trocar informação. Às vezes
> está num processo que depende de alguém lembrar de executar. Às vezes o que
> falta simplesmente não existe no mercado. Às vezes é a presença digital da
> empresa que não funciona como deveria.
>
> São quatro respostas para a mesma condição. Qual delas se aplica ao seu caso é
> uma conclusão do diagnóstico — não uma pergunta que você precisa responder
> antes de conversar.

## 2.3 The four blocks

Positioning lines and descriptions `FIXED` — §14, §23–§26. Scope lists `FIXED`
from §23–§26.

**Integrações — Faça seus sistemas conversarem.**
> Conectamos sistemas, APIs e ferramentas para que informações possam circular
> automaticamente entre diferentes plataformas.
> CRM · ERP · plataformas de marketing · ferramentas internas · APIs · bancos de
> dados · serviços externos
> **[Ver integrações]**

**Automação — Automatize o trabalho que não deveria precisar ser manual.**
> Transformamos processos repetitivos em fluxos automatizados, reduzindo trabalho
> manual e aumentando eficiência.
> Processos · workflows · movimentação de dados · notificações · sincronizações ·
> processamento · tarefas repetitivas · agentes e IA quando aplicável
> **[Ver automação]**

**Software — Quando uma solução pronta não basta, construímos a sua.**
> Desenvolvemos aplicações e sistemas sob medida para necessidades específicas de
> negócio.
> Web apps · sistemas internos · portais · dashboards · ferramentas operacionais ·
> plataformas · assistentes inteligentes · produtos digitais
> **[Ver software]**

**Sites — Presença digital construída para funcionar.**
> Criamos sites modernos, rápidos e responsivos para empresas que precisam
> estabelecer ou fortalecer sua presença digital.
> Sites institucionais · landing pages · páginas comerciais · experiências
> digitais · responsividade · performance · SEO · integração com ferramentas
> **[Ver sites]**

## 2.4 Como trabalhamos

Condensed version of §1.5 — same five steps, first lines only.

## 2.5 Projetos

Reuses §1.6. Same cards, same link.

## 2.6 CTA

`DRAFT`

> ## Ainda não sabe qual se aplica ao seu caso?
>
> Essa é justamente a primeira pergunta que respondemos junto com você.
>
> **[Fale com a PXTO]**

---

# 3. Integrações — `/solucoes/integracoes`

**Metadata** — `DRAFT`
Title: `Integrações — PXTO`
Meta description: `Conectamos sistemas, APIs e ferramentas para que a informação circule automaticamente entre plataformas — sem digitação manual e sem planilhas de transporte.`

---

## 3.1 Hero

Positioning line `FIXED` — §23.

> # Faça seus sistemas conversarem.
>
> Informação que já existe em um sistema não deveria precisar ser digitada em
> outro. `DRAFT`

## 3.2 Problema

`DRAFT`

> ## Duas ferramentas, a mesma informação, nenhuma versão oficial.
>
> O CRM sabe quem é o cliente. O ERP sabe o que ele comprou. A planilha sabe o
> que ficou pendente. E alguém, todo dia, mantém as três em sincronia na mão.
>
> Enquanto isso funciona, ninguém questiona. O problema aparece quando o volume
> cresce, quando a pessoa que fazia isso sai, ou quando uma informação
> desatualizada gera uma decisão errada.

## 3.3 O que fazemos

`DRAFT`. Scope `FIXED` — §23.

> ## O que conectamos
>
> Conectamos sistemas, APIs e ferramentas para que informações circulem
> automaticamente entre plataformas. `FIXED`
>
> CRM · ERP · plataformas de marketing · ferramentas internas · APIs · bancos de
> dados · serviços externos `FIXED`
>
> A lista acima é ilustrativa. O que determina a integração é o que os seus
> sistemas expõem e o que a sua operação precisa — não a ferramenta que está na
> moda. `DRAFT`

> **Rule** (§23): never limit the message to specific tools, and never present a
> platform as a specialisation.

## 3.4 Abordagem

`DRAFT`

> ## Como abordamos uma integração
>
> Antes de conectar qualquer coisa, mapeamos onde a informação nasce, por onde ela
> passa e onde ela precisa chegar. Boa parte do trabalho de uma integração é
> descobrir que o fluxo real não é o que está no organograma.
>
> Depois definimos o que precisa ser automático, o que precisa de conferência
> humana e o que simplesmente pode deixar de existir.

## 3.5 Exemplos de aplicação

`DRAFT` — **situations, not claimed engagements** (§53).

> ## Onde uma integração costuma resolver
>
> - Pedidos que precisam ser lançados em mais de um sistema
> - Cadastros de clientes mantidos em duplicidade
> - Dados de vendas que só chegam ao financeiro por planilha
> - Ferramentas de marketing que não sabem o que aconteceu depois da conversão
> - Relatórios montados manualmente a partir de várias fontes
> - Sistemas legados que ninguém quer substituir, mas que precisam se comunicar

> **Framing rule:** these are recognisable situations. **Never** phrase them as
> "já resolvemos" or "clientes que atendemos" — that implies engagements not
> evidenced (§53).

## 3.6 Projetos relacionados

> **OMITTED.** No cleared project demonstrates integration work (Project
> Framework §19.4, SITEMAP §4.3). **Omit the section — do not show an empty
> region or a placeholder.**

## 3.7 Outras soluções

`DRAFT`

> ## O diagnóstico pode apontar para outro caminho
>
> Nem todo problema de informação se resolve conectando sistemas. Às vezes o que
> falta é automatizar o processo, ou construir a ferramenta que não existe.
>
> **[Ver automação]** · **[Ver software]** · **[Ver sites]**

## 3.8 CTA

`DRAFT`

> ## Tem dois sistemas que deveriam conversar?
>
> Conte quais são e o que precisa circular entre eles. O caminho até lá é o nosso trabalho.
>
> **[Conte seu projeto]**

---

# 4. Automação — `/solucoes/automacao`

**Metadata** — `DRAFT`
Title: `Automação de processos — PXTO`
Meta description: `Transformamos processos repetitivos em fluxos automatizados. Trabalho que depende de alguém lembrar de executar passa a rodar sozinho.`

---

## 4.1 Hero

Positioning line `FIXED` — §24.

> # Automatize o trabalho que não deveria precisar ser manual.
>
> Se o processo pode ser descrito, ele pode ser automatizado. `DRAFT`

## 4.2 Problema

`DRAFT`

> ## Processos que dependem de alguém lembrar.
>
> Toda operação tem tarefas que rodam porque uma pessoa específica lembra de
> executá-las. Copiar dados de um relatório para outro. Avisar a equipe quando
> algo muda de status. Conferir se a informação chegou.
>
> Funciona — até a semana em que essa pessoa está de férias.

## 4.3 O que fazemos

`DRAFT`. Scope `FIXED` — §24.

> ## O que automatizamos
>
> Transformamos processos repetitivos em fluxos automatizados, reduzindo trabalho
> manual e aumentando eficiência. `FIXED`
>
> Processos · workflows · movimentação de dados · notificações · sincronizações ·
> processamento · tarefas repetitivas · agentes e IA quando aplicável `FIXED`

## 4.4 Abordagem

`DRAFT`

> ## Como abordamos uma automação
>
> Começamos descrevendo o processo como ele realmente acontece — não como deveria
> acontecer. É comum descobrir, nessa etapa, que parte do trabalho não precisa ser
> automatizado: precisa deixar de existir.
>
> O que sobra vira fluxo. E o que exige julgamento humano continua com quem tem
> contexto para decidir.

## 4.5 Exemplos de aplicação

`DRAFT` — situations, not engagements.

> ## Onde uma automação costuma resolver
>
> - Relatórios recorrentes montados manualmente
> - Aprovações que dependem de alguém acompanhar uma caixa de entrada
> - Dados que precisam ser movidos de um lugar para outro em horários fixos
> - Notificações internas disparadas na mão
> - Conferências repetitivas entre duas fontes de informação
> - Processamento de arquivos, documentos ou solicitações em volume

## 4.6 Projetos relacionados

> **OMITTED.** No cleared project demonstrates automation work.

## 4.7 Outras soluções

> **[Ver integrações]** · **[Ver software]** · **[Ver sites]**

## 4.8 CTA

`DRAFT`

> ## Existe um processo que consome sua equipe todo mês?
>
> Descreva como ele funciona hoje e o que precisa deixar de ser manual. O caminho até lá é o nosso trabalho.
>
> **[Conte seu projeto]**

> ⚠ **Narrative constraint** (Narrative §17.4): this is the page most at risk of
> reading as a low-code platform specialist. **No platform name may appear
> anywhere on it** — not as a credential, not as an example, not in a screenshot.
> AI appears only as "quando aplicável", per §24.

---

# 5. Software — `/solucoes/software`

**Metadata** — `DRAFT`
Title: `Software sob medida — PXTO`
Meta description: `Desenvolvemos aplicações e sistemas sob medida para necessidades específicas de negócio. Quando o produto pronto resolve 80% do problema, construímos os 20% que faltam.`

---

## 5.1 Hero

Positioning line `FIXED` — §25.

> # Quando uma solução pronta não basta, construímos a sua.
>
> Nem todo processo cabe em um software feito para o caso geral. `DRAFT`

## 5.2 Problema

`DRAFT`

> ## Os últimos 20% são sempre o problema.
>
> O sistema que você contratou resolve quase tudo. O que falta é justamente a
> parte específica do seu negócio — aquela que ninguém mais faz do mesmo jeito.
>
> A saída costuma ser adaptar o processo ao software. Funciona, com um custo que
> raramente é calculado: a operação passa a trabalhar em função da ferramenta,
> e não o contrário.

## 5.3 O que fazemos

`DRAFT`. Scope `FIXED` — §25.

> ## O que construímos
>
> Desenvolvemos aplicações e sistemas sob medida para necessidades específicas de
> negócio. `FIXED`
>
> Web apps · sistemas internos · portais · dashboards · ferramentas operacionais ·
> plataformas · assistentes inteligentes · produtos digitais `FIXED`

## 5.4 Abordagem

`DRAFT`

> ## Como abordamos um desenvolvimento
>
> Software sob medida tem um risco conhecido: virar um sistema que só quem
> construiu entende. Trabalhamos para que isso não aconteça — construindo o que o
> problema exige, no formato mais simples que se sustenta, e deixando a solução
> preparada para evoluir.
>
> A escolha da tecnologia vem depois do entendimento do problema. Nunca antes.

> **Rule** (§25): the focus is the solution, not the technologies used. **No
> stack list on this page.**

## 5.5 Exemplos de aplicação

`DRAFT` — situations, not engagements.

> ## Onde construir costuma ser a resposta
>
> - Um processo central do negócio que nenhum produto de mercado cobre
> - Uma ferramenta interna que hoje vive em planilhas compartilhadas
> - Um painel que reúne informações que estão em quatro lugares diferentes
> - Um portal para clientes, fornecedores ou equipes externas
> - Uma ideia de produto que precisa sair do papel para ser testada
> - Um assistente que aplica regras do negócio de forma consistente

## 5.6 Projetos relacionados

`DRAFT` — both existing projects map here.

> ## Projetos
>
> [Furniture Visualization card] · [AI Interior Designer card]

> **Blocked** until §20 clearance. If neither is cleared, omit the section.

## 5.7 Outras soluções

> **[Ver integrações]** · **[Ver automação]** · **[Ver sites]**

## 5.8 CTA

`DRAFT`

> ## Tem uma necessidade que nenhum sistema resolve?
>
> Descreva o que precisa acontecer. A forma de construir é o nosso trabalho.
>
> **[Conte seu projeto]**

---

# 6. Sites — `/solucoes/sites`

**Metadata** — `DRAFT`
Title: `Criação de sites — PXTO`
Meta description: `Sites rápidos, responsivos e encontráveis, integrados às ferramentas da empresa. Presença digital tratada como infraestrutura, não como peça gráfica.`

---

## 6.1 Hero

Positioning line `FIXED` — §26.

> # Presença digital construída para funcionar.
>
> Um site é infraestrutura. Precisa carregar rápido, ser encontrado e conversar
> com o resto da operação. `DRAFT`

## 6.2 Problema

`DRAFT`

> ## Bonito não é o mesmo que funcional.
>
> Muitos sites institucionais são entregues como peça gráfica: ficam bem na
> apresentação e mal no mundo real. Carregam devagar no celular, não aparecem na
> busca, não se conectam a nenhuma ferramenta da empresa e não geram um contato
> sequer.
>
> A questão não é estética. É que o site foi tratado como um projeto visual, e não
> como parte da operação.

## 6.3 O que fazemos

`DRAFT`. Scope `FIXED` — §26.

> ## O que construímos
>
> Criamos sites modernos, rápidos e responsivos para empresas que precisam
> estabelecer ou fortalecer sua presença digital. `FIXED`
>
> Sites institucionais · landing pages · páginas comerciais · experiências
> digitais · responsividade · performance · SEO · integração com ferramentas
> `FIXED`

## 6.4 Abordagem

`DRAFT`

> ## Como abordamos um site
>
> Antes do layout, definimos o que o site precisa fazer: para quem ele fala, o que
> essa pessoa precisa entender e qual ação deve ficar evidente.
>
> Performance, acessibilidade e SEO entram desde o começo — depois de pronto, são
> caros de corrigir. E, quando faz sentido, o site conversa com as ferramentas que
> a empresa já usa, em vez de virar mais uma ilha.

## 6.5 Este site

`DRAFT` — the self-evidencing proof point (Positioning §12.1). Verifiable by the
reader, claims nothing unmeasurable.

> ## O exemplo mais direto é este
>
> Este site foi construído com os mesmos critérios que aplicamos em qualquer
> projeto: performance, acessibilidade, SEO técnico e estrutura preparada para
> crescer sem ser refeita.
>
> Você pode avaliar o resultado enquanto lê esta página.

> ⚠ **This block only stands if the site actually meets the standard** (§35–§37,
> §50). If the built site underperforms, **delete this section** — it would be an
> unsupportable claim (§53).

## 6.6 Exemplos de aplicação

`DRAFT`

> ## Quando faz sentido
>
> - A empresa não tem presença digital própria
> - O site atual não é encontrado por quem procura o que a empresa faz
> - As páginas carregam mal no celular
> - O formulário existe, mas o contato não chega a lugar nenhum
> - A empresa precisa de uma página comercial específica para uma oferta
> - O site precisa se conectar às ferramentas que a empresa já usa

## 6.7 Outras soluções

> **[Ver integrações]** · **[Ver automação]** · **[Ver software]**

## 6.8 CTA

`DRAFT`

> ## Precisa de um site que funcione de verdade?
>
> Conte o que ele precisa resolver. O caminho até lá é o nosso trabalho.
>
> **[Conte seu projeto]**

(CTAs de 3.8, 4.8 e 6.8 revisados em 11/11/2026 para repetir a ideia de que a PXTO assume o caminho, já presente em 5.8. Sem promessa de resultado.)

> ⚠ **Constraint** (§26; Narrative §17.2): this page must not read as a creative
> agency offer. **No language about visual craft, creativity, brand experience or
> design awards.** Visual quality is a requirement, never the subject.

---

# 7. Projetos — `/projetos`

**Metadata** — `DRAFT`
Title: `Projetos — PXTO`
Meta description: `Projetos desenvolvidos pela PXTO: o problema que originou cada um, a abordagem escolhida e o que foi construído.`

---

## 7.1 Hero

Title and subtitle `FIXED` — §16. Intro `DRAFT`.

> # O que construímos.
>
> Soluções desenvolvidas para transformar ideias e problemas em produtos digitais
> funcionais.
>
> Cada projeto começou como um problema real. O que você encontra em cada um é o
> problema, o raciocínio por trás da abordagem e o que foi construído.

> ⚠ **Prohibited** (Narrative §9.6): any phrasing implying more projects exist —
> "alguns dos nossos projetos", "entre outros", "conheça alguns". **Never** pad
> the grid with placeholders or "em breve" cards.

## 7.2 Project cards

`DRAFT` — structure per Project Framework §18.

**Card: Gestão de pessoas**
> **Gestão de pessoas**
> Software
> Contratar uma pessoa parece uma tarefa só. São seis etapas, e depois ainda vêm folha, mudanças de cargo, benefícios e encerramento. Um sistema liga tudo isso em um cadastro só.

**Card: Casa Easier**
> **Casa Easier**
> Software
> Antes de comprar, a pessoa vê o móvel dentro da foto da própria sala.

**Card: Apagô**
> **Apagô**
> Automação
> Faltou luz: a pessoa avisa pelo Telegram, e um robô abre o chamado no site da distribuidora e devolve o protocolo.

**Card: AI Interior Designer** (fora das listagens desde 28/12/2026, a página continua no ar)
> **AI Interior Designer**
> Software
> A foto de um ambiente vira ponto de partida para decisões de design.

> **Category axis** follows the recommendation in Project Framework §2.4:
> capability first, technical nature second. **Not yet approved.** If PXTO keeps
> the PRD's original strings, the labels become
> `AI / Web App / Image Generation` and
> `AI / Computer Vision / Conversational Assistant` — and every card on the site
> will lead with "AI".

## 7.3 CTA

`DRAFT`

> ## Seu problema se parece com algum desses?
>
> Não precisa ser igual. A forma de trabalhar é a mesma.
>
> **[Fale com a PXTO]**

---

# 8. Casa Easier — `/projetos/furniture-visualization`

> **Reescrito em 24/12/2026**, a pedido do responsável, que informou que este
> projeto é o da Casa Easier e indicou o Instagram da loja como fonte.
> **Nível A, com nome.** Publicado em 24/12/2026
> (registro em `docs/projects/furniture-visualization.md`).
> **Contexto, Solução e Como funciona revistos em 28/12/2026:** o texto passou a
> seguir o relato do responsável sobre o que foi construído.

`DRAFT`, exceto o Problema, que mantém a substância `FIXED` do PRD §17.

> # Casa Easier
>
> Software. Simulação de ambientes / Geração de imagens
>
> Antes de comprar, a pessoa vê o móvel dentro da foto da própria sala.
>
> ## Contexto
>
> A Casa Easier é uma loja de móveis. O produto foi feito para a equipe comercial dela.
>
> ## Problema
>
> Permitir que usuários visualizem de maneira mais concreta como determinado móvel
> pode se encaixar em um ambiente. Ver o produto isolado e imaginar o produto no
> lugar são coisas diferentes.
>
> ## Solução
>
> Uma aplicação web simples, com inteligência artificial, que parte de duas imagens, a
> foto do ambiente e a foto do móvel, e gera uma terceira: o móvel aplicado naquele espaço.
>
> ## Como funciona
>
> A equipe comercial sobe a foto do ambiente e a foto do móvel. O sistema trata as duas
> e gera a imagem com o móvel no lugar.
>
> ## Capacidades aplicadas
>
> - Desenvolvimento de aplicações web
> - Inteligência artificial
> - Processamento de imagens
> - Geração de imagens
>
> ## Demonstração
>
> Um par de foto original e simulação, e o vídeo narrado de 42 segundos publicado no
> Instagram da PXTO, com legendas.

**Comparação no topo** (`CompareSlider`), legendas: `Antes: a foto original` e
`Depois: a simulação gerada por IA`.

**Desafio e Resultado: omitidos.** Nada documentado nem liberado.

**CTA** — `DRAFT`

> ## Tem uma ideia que precisa virar produto?
>
> **[Quero conversar sobre meu projeto]**

---

# 9. AI Interior Designer — `/projetos/ai-interior-designer`

> **Projeto próprio, sem cliente** (responsável, 24/12/2026).
> **No client narrative is constructed.** The copy below claims no engagement, no
> client, no commissioning context — only the problem, the approach and the
> capability.
> Publicado em 24/12/2026. O registro de runtime usa um texto mais curto que o
> desta seção: só Resumo, Problema, Solução e Capacidades.

**Metadata** — `DRAFT`
Title: `AI Interior Designer — PXTO`
Meta description: `Assistente que analisa imagens de ambientes e apoia decisões de design de interiores. O problema, a abordagem e o que foi construído.`

---

## 9.1 Hero

Summary `FIXED` in substance — §18.

> # AI Interior Designer
>
> Software · IA e análise visual
>
> Assistente inteligente capaz de analisar imagens de ambientes e auxiliar na
> criação de propostas de design de interiores.

## 9.2 Contexto

`DRAFT` — deliberately written **without** a client narrative.

> ## Contexto
>
> Projetar um ambiente começa quase sempre do mesmo jeito: uma foto do espaço e
> uma conversa. A foto carrega informação — dimensões aparentes, luz, o que já
> existe no lugar —, mas essa informação não está organizada de forma utilizável.
>
> O projeto nasceu dessa lacuna: transformar a imagem em ponto de partida
> estruturado para decisões de design.

## 9.3 Problema

Substance `FIXED` — §18.

> ## Problema
>
> Transformar uma fotografia de um ambiente em um ponto de partida para decisões
> de design.

## 9.4 Desafio

`DRAFT` + ⚠ **CONFIRMAR** — not documented in the PRD.

> ## Desafio
>
> Analisar uma imagem é uma coisa. Conversar sobre ela é outra.
>
> O assistente precisava interpretar o ambiente e, ao mesmo tempo, sustentar uma
> interação em que a pessoa refina o que quer ao longo da conversa — sem exigir
> que ela soubesse, de antemão, descrever tecnicamente o resultado desejado.

## 9.5 Solução

Substance `FIXED` — §18.

> ## Solução
>
> Um assistente que combina análise visual, inteligência artificial e interação
> conversacional para auxiliar na criação de um projeto.

## 9.6 Como funciona

`DRAFT` + ⚠ **CONFIRMAR**

> ## Como funciona
>
> **1 · Imagem do ambiente** — A pessoa envia a foto do espaço.
> **2 · Análise visual** — O assistente interpreta o ambiente a partir da imagem.
> **3 · Conversa** — A partir da análise, a interação refina o que se busca.
> **4 · Proposta** — O resultado apoia as decisões de design do ambiente.

## 9.7 Tecnologia / capacidades

Capabilities `FIXED` — §18's "Objetivo do case".

> ## Capacidades aplicadas
>
> - Inteligência artificial
> - Análise visual
> - Interfaces conversacionais
> - Desenvolvimento de assistentes
> - Geração de recomendações
> - Construção de experiências digitais

## 9.8 Resultado

> **OMITTED.** No results documented or cleared (§20).

## 9.9 Galeria / demonstração

> ⟦PLACEHOLDER⟧ — requires real assets from PXTO. No mockups, no stock imagery.

## 9.10 CTA

`DRAFT`

> ## Tem um problema que envolve interpretar informação?
>
> **[Quero conversar sobre meu projeto]**

---

# 9A. Apagô: `/projetos/apago`

> Escrito em 28/12/2026 a partir do repositório do projeto. A distribuidora não é
> nomeada. Registro em `docs/projects/apago.md`.

`DRAFT`

> # Apagô
>
> Automação. Bot no Telegram / Robô de navegador
>
> Faltou luz: a pessoa avisa pelo Telegram, e um robô abre o chamado no site da distribuidora e devolve o protocolo.
>
> ## Contexto
>
> Um projeto da própria PXTO, criado para registrar quedas de luz sem preencher o formulário à mão a cada vez.
>
> ## Problema
>
> Registrar uma falta de luz pelo site da distribuidora pede CPF, CEP, escolha da instalação, ponto de referência, telefone e descrição. São várias etapas, preenchidas justamente quando a casa está sem energia. E, sem anotar, ninguém sabe depois quantas quedas houve nem quanto tempo duraram.
>
> ## Desafio
>
> O formulário foi feito para uma pessoa, não para outro sistema. Os campos aparecem aos poucos, e alguns só aceitam o valor depois que a digitação termina. Um erro ali tem consequência: pode abrir um chamado repetido, ou deixar alguém contando com um chamado que não existe.
>
> ## Solução
>
> Um bot no Telegram para a pessoa e um robô de navegador para o formulário. O bot pergunta se falta luz só no imóvel ou na rua toda, e nada é enviado antes dessa resposta. Só pode haver uma queda aberta por vez, o que evita chamado repetido. Quando o robô não consegue confirmar o protocolo, ele avisa e pede para conferir antes de abrir outro.
>
> ## Como funciona
>
> A pessoa toca em Caiu e responde à pergunta. O horário fica registrado, e o robô abre o site da distribuidora, preenche o formulário e registra o chamado. A imagem da tela e o número do protocolo voltam para a mesma conversa. Quando a luz volta, outro toque encerra a queda. O relatório do mês soma as quedas e o tempo sem luz.
>
> ## Resultado
>
> O robô já registrou chamados no site da distribuidora e trouxe o protocolo de volta para a conversa.
>
> ## Capacidades aplicadas
>
> - Automação de navegador
> - Bot no Telegram
> - Integração entre serviços
> - Registro e relatório de ocorrências
>
> ## Demonstração
>
> Gravação de uma abertura real, sem som e com cortes na espera: o toque em Caiu, a pergunta, o protocolo recebido e o toque em Voltou. O número do protocolo foi coberto.

---

# 9B. Gestão de pessoas: `/projetos/gestao-de-pessoas`

> Escrito em 29/12/2026. A empresa é nomeada só nesta página. Registro em
> `docs/projects/gestao-de-pessoas.md`.

`DRAFT`

> # Gestão de pessoas
>
> Software. Sistema interno / Processos
>
> Contratar uma pessoa parece uma tarefa só. São seis etapas, e depois ainda vêm folha, mudanças de cargo, benefícios e encerramento. Um sistema liga tudo isso em um cadastro só.
>
> ## Contexto
>
> A PXTO desenvolveu o sistema para a Play9, um grupo de empresas. Ele acompanha a vida de cada pessoa na empresa, da proposta ao encerramento do contrato.
>
> ## Problema
>
> O processo vivia entre uma planilha e uma ferramenta genérica de tarefas. Nenhuma das duas foi feita para ele. Só a contratação tem seis etapas, e depois dela ainda vêm a folha, as mudanças de cargo, os benefícios e o encerramento.
>
> ## Desafio
>
> As partes dependem umas das outras: o que muda no contrato de uma pessoa precisa chegar na folha. E os dados são sensíveis, então não basta reunir tudo em uma tela. Cada perfil só pode ver o que precisa.
>
> ## Solução
>
> Um sistema desenhado a partir do processo, com um cadastro único da pessoa no centro. Contratação, vagas, folha, mudanças de cargo, benefícios e encerramento usam esse mesmo cadastro. O CPF aparece mascarado, e quem revela o número fica registrado.
>
> ## Como funciona
>
> A pessoa recebe um link, vê a proposta, aceita e envia os dados. A contratação segue por seis etapas, dos documentos até os acessos, cada uma com responsável e prazo. Depois disso, a ficha guarda o histórico, a mudança de cargo passa por aprovação, a folha é conferida e fechada todo mês, e o encerramento traz um cálculo sugerido. Os painéis avisam o que precisa de atenção.
>
> ## Capacidades aplicadas
>
> - Desenvolvimento de software sob medida
> - Modelagem de processo
> - Controle de acesso por perfil
> - Registro de atividades
>
> ## Demonstração
>
> Vídeo narrado, de 1 minuto e 40 segundos, com legendas: o processo inteiro, em telas de um ambiente de teste com dados fictícios.

---

# 10. Sobre — `/sobre`

> **This page cannot be completed.** Vision, founder visibility, the meaning of
> the name and the company model are all undecided (Brand Foundation §15). The
> copy below covers only what §27 authorises: why the company exists, how it
> thinks, how it works, and its principles. **No history, no team, no clients, no
> numbers — and none should be added without a decision.**

**Metadata** — `DRAFT`
Title: `Sobre — PXTO`
Meta description: `A PXTO é uma empresa de tecnologia que trabalha no espaço entre os sistemas: entender o problema, escolher a tecnologia certa e construir o que for necessário.`

---

## 10.1 Hero

`DRAFT`

> # A PXTO é uma empresa de tecnologia que trabalha no espaço entre os sistemas.
>
> Integração, automação, software e sites são os instrumentos. O trabalho é
> resolver o problema.

> **Structural rule** (§27): *"A PXTO é…"*, never *"Eu sou…"*. **No first-person
> singular anywhere on this page or on any other.**

## 10.2 Por que a PXTO existe

`DRAFT` — from Brand Foundation §2, §6.2.

> ## Por que existimos
>
> A maior parte das empresas não tem um problema de tecnologia. Tem um problema
> entre tecnologias.
>
> As ferramentas foram compradas uma a uma, cada uma resolvendo o seu próprio
> problema. O espaço entre elas não é responsabilidade de ninguém — e é a operação
> que acaba preenchendo esse espaço, com trabalho manual que ninguém planejou e
> ninguém mede.
>
> A PXTO existe porque esse espaço merece ser levado a sério. É onde a operação
> realmente acontece.

## 10.3 Como pensamos

`DRAFT` — from §5, §57.

> ## Como pensamos
>
> Tecnologia é meio, não fim. Nenhuma ferramenta tem valor por si só: o valor
> aparece quando ela resolve um problema concreto de quem trabalha com ela todos
> os dias.
>
> Por isso não começamos escolhendo tecnologia. Começamos entendendo o problema —
> e a escolha técnica passa a ser uma consequência, não um ponto de partida.
>
> As ferramentas vão mudar. A capacidade de entender um problema e construir a
> solução, não.
>
> Por isso o trabalho se organiza em torno do resultado que a operação precisa, e
> não em torno de horas ou de ferramentas.

(Último parágrafo acrescentado em 11/11/2026.)

## 10.4 Como trabalhamos

`DRAFT` — the five steps (§15), narrative form.

> ## Como trabalhamos
>
> **Entendemos** o problema, o contexto e o objetivo — inclusive as partes da
> operação que ninguém documentou.
> **Desenhamos** a abordagem: o que construir, o que conectar e o que não precisa
> existir.
> **Construímos** com a tecnologia mais adequada ao problema.
> **Integramos** ao que já existe, quando faz sentido.
> **Evoluímos** a solução conforme novas necessidades aparecem.
>
> Nem todo projeto passa por todas as etapas. A ordem é o que não muda.

## 10.5 Princípios

`DRAFT` — from Brand Foundation §5. Each is enforceable, not aspirational.

> ## Princípios
>
> **Evidência antes de afirmação**
> Só dizemos o que podemos sustentar. Não inflamos experiência, não inventamos
> números e não prometemos resultado que não podemos comprovar.
>
> **O problema antes da solução**
> Nenhuma proposta começa por tecnologia. Começa por entender o que está
> acontecendo.
>
> **Clareza antes de sofisticação**
> Se precisa de jargão para ser explicado, provavelmente não foi bem entendido.
>
> **O necessário, não o máximo**
> Construímos o que o problema exige, do jeito mais simples que se sustenta.
> Solução superdimensionada é cara de construir e mais cara de manter.
>
> **Discrição**
> Informação de cliente não é material de divulgação. Nome, dado e arquitetura só
> aparecem com autorização.
>
> **Durabilidade**
> Construímos para ser mantido e evoluído — não para ser refeito.

## 10.6 Projetos

`DRAFT`

> ## O que construímos
>
> A forma mais direta de entender como trabalhamos é ver o que já foi construído.
>
> **[Ver projetos]**

## 10.7 CTA

`DRAFT`

> ## Quer conversar sobre um problema específico?
>
> **[Fale com a PXTO]**

## 10.8 Sections deliberately not written

| Missing | Blocked by |
| --- | --- |
| History / origin story | No publishable history exists; inventing one is prohibited (§53) |
| Team | No team information; stock photography implies scale (Positioning §13.2) |
| Vision | Brand Foundation §15.1 — not defined |
| Meaning of the name "PXTO" | Brand Foundation §15.10 — not documented |
| Founder presence | Brand Foundation §15.6 — undecided |
| Clients, sectors served, numbers | Prohibited (§53) |

---

# 11. Contato — `/contato`

**Metadata** — `DRAFT`
Title: `Contato — PXTO`
Meta description: `Descreva o resultado que você precisa ou o problema que quer resolver. Não é preciso ter a especificação pronta nem saber qual tecnologia usar.`
(Revisado em 11/11/2026.)

---

## 11.1 Hero

`DRAFT`

> # Vamos conversar sobre o resultado que você precisa.

(Revisado em 11/11/2026. Antes: "Vamos conversar sobre o seu problema.")

## 11.2 Mensagem

`DRAFT` — the highest-leverage message on the page (Narrative §11.3).

> ## Descreva o resultado ou o problema. Não é preciso ter a solução.
>
> Você não precisa chegar com uma especificação pronta, um escopo fechado ou uma
> tecnologia definida. Entender o problema é a primeira etapa do nosso trabalho de
> qualquer forma.
>
> Conte o que não está funcionando, o que já foi tentado e o que precisaria
> acontecer. A partir daí a conversa fica concreta.

## 11.3 Formulário

Fields `FIXED` — §28. Labels, placeholders and helper text `DRAFT`.

| Campo | Label | Placeholder | Obrigatório |
| --- | --- | --- | --- |
| Nome | `Nome` | `Como podemos chamar você` | Sim |
| Empresa | `Empresa` | `Nome da empresa` | Não |
| E-mail | `E-mail` | `seu@email.com` | Sim |
| Telefone | `Telefone / WhatsApp` | `(00) 00000-0000` | Não |
| Necessidade | `O que você precisa?` | `Selecione` | Não |
| Mensagem | `Sua mensagem` | `Descreva o resultado que você precisa ou o problema que quer resolver` | Sim |

**Select options** — `FIXED` §28:
`Integração` · `Automação` · `Software` · `Site` · `Outro`

**Helper text under the select** — `DRAFT`
> Se não souber qual escolher, selecione "Outro". Descobrir isso é parte do
> trabalho.

**Helper text under the message field** — `DRAFT`
> Não precisa ser formal nem detalhado. O essencial é entender o que precisa
> acontecer na sua operação.

(Revisado em 11/11/2026. Antes: "...entender o que está acontecendo hoje.")

**Submit label** — `DRAFT`, per §29
> **[Enviar mensagem]**

**Privacy line** — ⟦PLACEHOLDER⟧
> Required if LGPD applies (§44). Wording must come from PXTO — a data-handling
> statement is a legal commitment and **must not be drafted here**.

## 11.4 Form states

`DRAFT` — required by §39.

| Estado | Copy |
| --- | --- |
| Loading | `Enviando...` |
| Success (heading) | `Mensagem recebida.` |
| Success (body) | `Obrigado pelo contato. Vamos ler com atenção e responder no seu e-mail.` |
| Error (general) | `Não foi possível enviar sua mensagem. Tente novamente em instantes ou escreva diretamente para` ⟦PLACEHOLDER — e-mail⟧ |
| Error (network) | `Verifique sua conexão e tente novamente.` |

> ⚠ **The success message deliberately promises no timeframe.** Once PXTO defines
> a response commitment (Narrative §18.6), the body becomes, for example:
> `Vamos ler com atenção e responder em até {prazo}.` **Do not add a timeframe
> before it is decided** — an unmet promise on the first interaction is worse than
> no promise.

## 11.5 Validation microcopy

`DRAFT` — §39.

| Campo | Mensagem |
| --- | --- |
| Nome vazio | `Informe seu nome.` |
| E-mail vazio | `Informe um e-mail para contato.` |
| E-mail inválido | `Esse e-mail parece incorreto. Confira e tente novamente.` |
| Telefone inválido | `Esse número parece incompleto.` |
| Mensagem vazia | `Descreva brevemente o que precisa resolver.` |
| Mensagem curta | `Escreva um pouco mais para entendermos o contexto.` |
| Nome longo demais | `Use até 120 caracteres no nome.` |
| Empresa longa demais | `Use até 160 caracteres no nome da empresa.` |
| E-mail longo demais | `Esse e-mail é longo demais.` |
| Telefone longo demais | `Esse número parece longo demais.` |
| Mensagem longa demais | `Use até 4000 caracteres. O restante a gente combina na conversa.` |
| Limite de envios atingido | `Recebemos várias mensagens deste dispositivo em pouco tempo. Tente novamente mais tarde.` |

> Tone rule: validation messages instruct, never scold. No "Erro!", no "Campo
> obrigatório!" in isolation, no exclamation marks.

## 11.6 Contato direto

`DRAFT` structure · ⟦PLACEHOLDER⟧ content — §28.

> ## Prefere falar direto?
>
> E-mail: ⟦PLACEHOLDER⟧
> WhatsApp / Telefone: ⟦PLACEHOLDER⟧

> ⚠ **Do not invent contact details.** If no channel exists yet, **omit this
> section** rather than publishing a non-functioning address. The PRD requires the
> block (§28); the channels must come from PXTO (SITEMAP §11.2).

---

# PART III — Microcopy library

`DRAFT`

## Accessibility strings

| Element | Copy |
| --- | --- |
| Skip link | `Pular para o conteúdo` |
| External link | `abre em nova aba` |
| Menu toggle | `Abrir menu de navegação` / `Fechar menu` |
| Logo link | `PXTO — página inicial` |
| Form select default | `Selecione` |

## Alt text rules

`DERIVED` — §35; Project Framework §12.

- Every image needs alt text describing **what it shows**, not "imagem de..."
- Project cover images: describe the interface or output shown
- Decorative images: empty alt (`alt=""`), never a placeholder string
- **Never include a client name in alt text** unless disclosure is cleared (§20)

## Loading and empty states

| Situation | Copy |
| --- | --- |
| Generic loading | `Carregando...` |
| Form submitting | `Enviando...` |

> **No "empty state" copy is provided for the projects grid.** If there are no
> published projects, the section is **omitted**, not rendered empty (Project
> Framework §19.4). An empty-state message would advertise the absence.

---

# PART IV — Review notes

## 1. Placeholders — must be filled or the section removed

| # | Placeholder | Blocks |
| --- | --- | --- |
| 1 | Direct e-mail address | Contato §11.6, footer, error state §11.4 |
| 2 | Phone / WhatsApp | Contato §11.6, footer |
| 3 | Privacy notice wording | Contato §11.3, footer |
| 4 | Response-time commitment | Contato success state §11.4 |
| 5 | Project gallery and demo assets | Both project pages |

## 2. Items marked ⚠ CONFIRMAR

| # | Item | Page |
| --- | --- | --- |
| 1 | US client reference and furniture-sector attribution | Furniture Visualization §8.2 |
| 2 | Desafio block content | Furniture Visualization §8.4 |
| 3 | Solução detail beyond the PRD's sentence | Furniture Visualization §8.5 |
| 4 | Como funciona step descriptions | Furniture Visualization §8.6 |
| 5 | Desafio block content | AI Interior Designer §9.4 |
| 6 | Como funciona step descriptions | AI Interior Designer §9.6 |
| 7 | "Este site" claim — only valid if the built site meets §35–§37 | Sites §6.5 |
| 8 | *Evoluímos* — implies undefined post-delivery commitment | Home §1.5, Sobre §10.4 |
| 9 | "Os últimos 20% são sempre o problema" — a rhetorical framing of the off-the-shelf fit problem, taken from the approved headline Direction D (Narrative §16). It is **not** a claim about PXTO's work, but a reader could read "20%" as a statistic. **PXTO's call:** keep it as an idiom, or replace with a figure-free version — e.g. *"O que falta é sempre a parte específica do seu negócio."* | Software §5.2 |

## 3. Sections deliberately omitted

| Section | Reason |
| --- | --- |
| Resultado — both projects | No results documented or cleared (§20) |
| Projetos relacionados — Integrações, Automação | No cleared project demonstrates these capabilities |
| Any social-proof region | No evidence exists; prohibited (§53) |
| Sobre — history, team, vision, name origin | Undecided or unavailable (§10.8) |

## 4. Approval dependencies

This draft assumes decisions that are not yet approved. If any changes, the
affected copy is rewritten:

| Assumption | If rejected |
| --- | --- |
| Positioning territory (Positioning §14) | Rewrite Home §1.3, Soluções §2.2, Sobre §10.1–§10.2 |
| Headline direction A/B/E (Narrative §16.1) | Rewrite Home §1.2–§1.3, Contato §11.1–§11.2 |
| Capability-first category axis (Project Framework §2.4) | Change every project card label |
| Diferenciais content (Narrative §7.3) | Rewrite Home §1.7 |
| Disclosure ladder A/B/C (Project Framework §15.2) | Rewrite Furniture Visualization §8.2 |

## 5. Verification against the prohibitions

Checked across every page in this document:

- [x] No client names
- [x] No client logos or logo regions
- [x] No testimonials or quotes
- [x] No metrics, percentages, or figures of any kind
- [x] No awards, certifications, partners
- [x] No revenue, team size, or project counts
- [x] No performance results
- [x] No years of experience or founding date
- [x] No superlatives ("melhor", "líder", "inovador", "referência", "pioneiro")
- [x] No prohibited PRD vocabulary ("revolucionário", "disruptivo",
      "transformação digital" as empty phrase)
- [x] No first-person singular anywhere
- [x] No prohibited CTA labels
- [x] No AI vocabulary in any hero, navigation item, or page-level metadata
      outside the two project pages and §24's permitted mention
- [x] No layout slot requiring social proof
