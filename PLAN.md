# PLAN.md: Site Professor √Manim

> Memória do projeto entre sessões. Skill: `site-premium-animado`.

## Modo
**Pitch / teste de viabilidade.** O objetivo é testar se a arte de divulgação rende um site premium. CTAs apontam para o WhatsApp real da arte, mas o preview é privado até o professor aprovar o uso de nome, foto e logo.

## Fase atual
**Fase 6, ciclo 2 concluído. Aguardando assets oficiais e aprovação do Miguel.** Fase 2 (3 direções) foi comprimida porque o pedido era um teste rápido. A direção construída está abaixo; as outras duas ficam registradas como alternativa.

## Briefing (da arte de divulgação)
- Título: "Descomplicando a Matemática". CTA: "Garanta sua vaga agora!"
- Preparatório Pré-Vestibular, aulas presenciais
- 3 horas de teoria e exercícios + 1 hora de plantão de dúvidas
- "O seu futuro me interessa!"
- "Apenas 20 vagas por turma"
- Logo "Professor √Manim"
- Instagram /matematica.professormanin · WhatsApp (62) 9 9236-4060 · www.professormanin.com
- Cores: roxo, verde, laranja. Foto: professor de camisa lilás segurando um livro.

## Discovery: o que foi aberto de verdade
| Fonte | Resultado |
|---|---|
| universonarrado.com.br | Aberto via Firecrawl (screenshot de página inteira + conteúdo). Analisado. |
| www.professormanin.com | **Falhou:** o domínio não resolve (DNS). Site fora do ar ou ainda não registrado. |
| instagram.com/matematica.professormanin | **Falhou:** perfil não encontrado/indexado. |
| instagram.com/professor_manim | Bio lida: "Mestre em matemática para vestibulares e concursos · Transformando dúvidas em aprovações · Aulas presenciais em Goiânia - GO". 3,3 mil seguidores. **Imagens bloqueadas** (CDN do Instagram não acessível daqui). |
| Arte de divulgação | Não veio anexada; só o texto descrito no pedido. |

**Consequência:** nenhum asset oficial foi baixado. A logo foi redesenhada como tipografia vetorial ("Professor" + radical √ desenhado sobre "Manim"), e a foto tem um slot pronto: colocar o arquivo em `site/public/professor.png` (de preferência recortado, fundo transparente) e ele aparece sozinho.

## Referência: Universo Narrado (técnicas anotadas)
1. **Marca-texto atrás de palavras-chave** do título (mancha mint irregular). → usar em verde.
2. **Botão com sombra sólida deslocada** (4px 4px 0 navy): neo-brutalismo leve, tátil. → CTA laranja com sombra roxa.
3. **Polaroids com fita adesiva colorida**, levemente rotacionadas (aprovados, unidade). → foto do professor.
4. **Faixa de números grandes em serifa** com legenda pequena (+1 milhão, 2.000…). → 3h / 1h / 20 vagas / presencial.
5. **Contornos finos navy + raio 14px** nos cards; fundo branco limpo, muito respiro.
6. **Narrativa em primeira pessoa / história** (linha do tempo). → seção do professor (precisa de conteúdo dele).
7. Tom: inteligente, leve, com humor ("o físico quase foi rs").

## Conceito
- **Ideia central:** *o site descomplica a matemática enquanto você rola.* Caderno quadriculado, expressões que se simplificam, o radical √ da logo como gesto gráfico recorrente.
- **Momento de assinatura:** seção fixada (pin) em que a fração **(x² − 9)/(x − 3)** é fatorada, os termos **(x − 3)** são riscados em laranja e ela colapsa em **x + 3**, e depois vira a "equação da aula": **3h + 1h = 4h**. Tudo ligado ao scroll (scrub).
- **Ritmo:** Hero (impacto 1) → faixa de números (calmo) → equação (impacto 2, assinatura) → "O seu futuro me interessa!" em fundo roxo com radical desenhando (impacto 3) → 20 cadeiras (calmo, prova) → professor (calmo) → CTA final laranja (impacto 4).

### Direções alternativas (não construídas)
- **B: Lousa viva:** fundo escuro de quadro-negro, giz animado (traços SVG), professor recortado escrevendo. Mais teatral, depende muito de foto recortada boa.
- **C: Tipografia como imagem:** "DESCOMPLICANDO" gigante em máscara, letras que se reorganizam ao cursor como termos de uma equação. Menos dependente de foto.

## Direção de arte
- Cores: papel creme `#FBF7EE` com grade quadriculada; tinta roxo-noite `#24113F`; roxo marca `#6A3BD1`; lilás `#CDBAF5` (eco da camisa); verde `#1FBF75` (marca-texto `#86EBB4`); laranja `#FF6A13` só para CTA e riscos.
- Tipos: Bricolage Grotesque (display, pesado, tracking negativo), Fraunces itálico (variáveis matemáticas e números), Instrument Sans (texto).
- Componentes: botão com sombra sólida, polaroid com fita, chips matemáticos flutuantes.

## Partitura de movimento
| Seção | Gatilho | O que se move | Duração / easing | Função |
|---|---|---|---|---|
| Hero | load | Linhas do H1 sobem dentro de máscara (SplitText), marca-texto pinta (scaleX), radical desenha (DrawSVG), cartão da foto sobe girando, chips aparecem com stagger | 0,9 s expo.out, stagger 60 ms; total ~2 s | Guiar o olhar: título → CTA → professor |
| Hero | mouse | Chips com parallax em 3 profundidades | quickTo 0,6 s | Profundidade, vida |
| Hero | ambiente | Chips flutuam (yoyo) | 3–5 s sine.inOut | Movimento sutil |
| Marquee | contínuo | Faixa de símbolos | linear (decorativo) | Transição |
| Números | entrar | Contagem de 0 ao valor | 1,2 s power3.out | Dar peso aos fatos |
| Equação | scroll scrub (pin) | Fatoração → riscos laranja → colapso → x + 3 → 3h + 1h = 4h | scrub 0,6 | **Assinatura**: mostrar "descomplicar" |
| Futuro | scroll scrub | Radical desenha sobre "futuro"; palavras acendem | scrub | Emoção |
| 20 vagas | entrar | 20 cadeiras preenchem em sequência | stagger 40 ms back.out | Escassez real |
| CTA | hover | Botão afunda na sombra | 150 ms | Tátil |

`prefers-reduced-motion`: tudo aparece no estado final, sem pin.

## Atualização: fotos reais e paleta roxo + verde
- Fotos do post de @matematica.professormanim (zip enviado pelo Miguel) em `site/public/fotos/` (WebP): retrato com livro (hero), aula no quadro ("O seu futuro"), sala vazia com cadeiras roxas e verdes ("20 vagas"), recepção com logo na porta de vidro (professor).
- Confirmado pela placa da recepção: **Prof. Ms. Dilermano H. de Arruda** (mestre). Handle correto: **@matematica.professormanim**.
- Paleta oficial (arte enviada): roxo **#8B53FE**, verde **#4EF586**. Laranja removido. Texto pequeno roxo usa #5D2EE0 por contraste.
- Formas da arte viraram elementos gráficos: bloco roxo, anel roxo, grade 3×3 de pontos verdes.
- Logo refeita como na placa: "PROFESSOR" + √ roxo sobre o "M" + "ANIM". O vetor oficial ainda é pendência.
- README do zip: "não republicar sem autorização". O preview na Netlify é público: confirmar autorização ou pôr senha.
- Nota "Fidelidade à marca" sobe de 2 para **4** (falta só o vetor oficial da logo).

## Notas da rubrica

### Ciclo 1 (protótipo inicial)
Problemas: foto do hero espremida no desktop (o título ocupava a coluna), título cortado no mobile, overflow horizontal no mobile (scrollWidth 457 px em 390 px), legenda da equação estreita demais, crossfade de legendas sobreposto, cadeiras verdes aleatórias sugerindo "ocupadas" sem fonte.

### Ciclo 2 (após correções), com screenshots em 1440/1280/390 e vídeos em `docs/preview/`
| Critério | Nota | Por quê |
|---|---|---|
| Ideia | 4 | "Descomplicar" vira gesto visual (radical, fatoração, caderno). Falta levar a ideia pra seção do professor. |
| Momento de assinatura | 4 | Fração que se fatora, é riscada e colapsa em x + 3, depois vira 3h + 1h = 4h. Dá vontade de gravar a tela. Para 5: som/tátil, giz desenhando os números. |
| Fidelidade à marca | **2** | Sem logo e foto oficiais. Cores e frases da arte estão lá, mas o professor não aparece. **Maior limitador.** |
| Tipografia e composição | 4 | Contraste forte de escala, Fraunces itálico como "voz matemática". Seção do professor ainda é a mais "template". |
| Qualidade do movimento | 4 | Intro com máscara em ~2 s, scrub com etapas sobrepostas, easing expo. Falta revisar o ritmo com o review-animations. |
| Acabamento | 3 | Responsivo sem overflow, reduced-motion ok, console sem erros. Falta estado de foco revisado, OG image e favicon da logo real. |
| Performance e acessibilidade | não medido | JS 126 kB gzip; Fraunces "full-italic" pesa ~150 kB (trocar por subset). Lighthouse ainda não rodado. |

**Conclusão do teste:** a arte rende um site premium. O conceito e a assinatura se sustentam sem nenhum asset; o que separa isto de um 5 é **foto recortada de boa qualidade + logo vetorial oficial** (e depoimentos/aprovações reais).

## [CONFIRMAR] (depende do professor / Miguel)
- [ ] **Logo oficial** (SVG/PNG) e **foto oficial** recortada → `site/public/professor.png`
- [ ] Handle correto do Instagram: a arte diz `matematica.professormanin`; o perfil encontrado é `@professor_manim`
- [ ] Domínio: `professormanin.com` (com N) não resolve. Será `professormanim.com`?
- [ ] Endereço da unidade em Goiânia, dias e horários das turmas, início das aulas, valor
- [ ] Formação do professor ("Mestre em matemática" na bio é título acadêmico ou expressão?), anos de experiência, aprovações
- [ ] Depoimentos de alunos (com autorização)
- [ ] Se "4h por aula" está correto (3h teoria/exercícios + 1h plantão no mesmo encontro)

## Pendências técnicas
- Skills de design da Fase 0 (taste, impeccable, review-animations…) **não instaladas nesta sessão**; o protótipo foi feito com GSAP + crítica visual própria via Playwright.
- Lighthouse e polimento final (Fase 6) após receber os assets.
