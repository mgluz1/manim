# Botões: estilo "sólido com sombra dura"

Botão com borda escura grossa, cantos arredondados e uma sombra **sem desfoque** deslocada para baixo e para a direita. Parece um adesivo em relevo. A ideia vem do Universo Narrado e foi adaptada para a paleta do Professor Manim (verde e roxo).

Origem no código: `site/src/index.css`, classe `.btn-solid`. Usado nos 4 botões de WhatsApp do site (`Header`, `Hero`, `Vagas`, `Final`).

## Como ele se comporta

| Estado | O que acontece |
|---|---|
| Parado | Sombra de 5 px |
| Passar o mouse | Sobe 2 px para cima e para a esquerda, sombra cresce para 7 px (o botão "levanta") |
| Clicar | Desce 4 px, sombra cai para 1 px (o botão "afunda") |
| Foco por teclado | Contorno de 3 px na cor de destaque, com 3 px de afastamento |

O efeito depende de duas coisas: a sombra tem blur `0`, e o botão se move na mesma direção em que a sombra encolhe. Transição de 160 ms com a curva `cubic-bezier(0.16, 1, 0.3, 1)` (expo.out), a mesma usada nas animações do site.

## Código para copiar

```css
.btn-solid {
  --shadow: #24113f; /* cor da sombra: o escuro da marca */
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  border: 2px solid #24113f; /* mesma cor da sombra */
  border-radius: 14px;
  box-shadow: 5px 5px 0 0 var(--shadow);
  font-weight: 700;
  letter-spacing: -0.01em;
  transition:
    transform 160ms cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 160ms cubic-bezier(0.16, 1, 0.3, 1);
}
.btn-solid:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 0 var(--shadow);
}
.btn-solid:active {
  transform: translate(4px, 4px);
  box-shadow: 1px 1px 0 0 var(--shadow);
}
.btn-solid:focus-visible {
  outline: 3px solid #8b53fe; /* cor de destaque */
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .btn-solid { transition-duration: 0.01ms; }
}
```

No HTML, só se escolhe o fundo e o tamanho. Com Tailwind:

```html
<a class="btn-solid bg-verde px-6 py-4 text-lg text-ink">Garanta sua vaga agora</a>
```

Sem Tailwind, acrescente `background`, `padding` e `color` na própria classe ou numa variação (`.btn-solid--verde`).

## Variações

**Tamanhos** (só muda o padding e a fonte):

| Tamanho | Classes | Onde usei |
|---|---|---|
| Pequeno | `px-4 py-2.5 text-[15px]` | Cabeçalho |
| Médio | `px-6 py-4 text-lg` | Hero, seção de vagas |
| Grande | `px-7 py-4 text-lg` | Chamada final |

**Sobre fundo escuro ou colorido** (como a seção roxa do final): a sombra escura some, então troque a cor dela para o papel:

```html
<a class="btn-solid bg-verde text-ink [--shadow:#fbf7ee] border-[#fbf7ee]">…</a>
```

**Botão secundário:** fundo branco ou do papel, mesma borda e sombra. Evite sombra nele se já houver um botão principal na mesma tela.

**Botão só com ícone ou link de texto:** não use `.btn-solid`. No site, "Ver como é a aula" é só texto com uma seta que desce no hover.

## O que trocar em cada projeto

| Item | Regra |
|---|---|
| Cor da borda e da sombra | O escuro quase preto **da marca** (aqui `#24113F`), nunca `#000` |
| Cor de fundo | A cor de destaque, **uma só por tela** |
| Cor do texto | Sempre o escuro. Evite branco sobre verde claro: perde contraste |
| Raio e sombra | 14 px e 5 px = simpático. Marca mais séria: 8 px e 3 px |
| Cor do foco | Uma cor que se destaque do fundo, não a mesma do botão |

## Cuidados

- **Contraste:** o texto escuro sobre `#4EF586` passa folgado; confira de novo se trocar o verde por outro tom.
- **Área de toque:** mantenha pelo menos 44 px de altura no celular (o tamanho pequeno já passa disso por causa do `py-2.5` mais a linha do texto).
- **Foco visível:** não remova o `:focus-visible`. A regra do site também aplica o contorno a links e botões comuns.
- **Movimento reduzido:** com `prefers-reduced-motion`, a transição é desligada e o botão só troca de posição.
- **Com GSAP:** o hover é CSS puro. Não anime `transform` ou `box-shadow` do mesmo botão com GSAP ou Motion, para não brigar com ele.
