# Plano do Carrossel de Vídeos — Seção "Transformações Reais"

> **Objetivo:** Substituir o filtro e o grid atual da seção **Transformações Reais** (`app/components/TransformationsSection.tsx`) por um **carrossel profissional e elegante de vídeos**, com botões de **Voltar** e **Próximo**.

---

## 1. O que Muda na Seção

1. **Remoção total do filtro:**
   - Saem os botões/abas (`Todos`, `Acobreado`, `Strawberry Blonde`, `Ruivo Intenso`, `Ruivo Natural`) do topo da seção.
2. **Cabeçalho editorial alinhado aos controles:**
   - À esquerda: título *"Ruivos reais pensados para cada mulher."* + subtítulo.
   - À direita: **botões circulares elegantes de navegação (`←` Voltar e `→` Próximo)** com acabamento em Vinho/Rosé e hover em Cobre (`#A94E36`), sempre visíveis e fáceis de clicar no desktop e no mobile.
3. **Trilho de Carrossel Responsivo (Desktop, Tablet e Mobile):**
   - **Desktop:** exibe **3 vídeos lado a lado** em destaque com espaçamento editorial limpo.
   - **Tablet:** exibe **2 vídeos** por visualização.
   - **Mobile:** exibe **1 vídeo principal** com leve recorte do próximo card ao lado (convidando ao toque), suportando **deslize lateral suave (swipe)** com `scroll-snap` além dos botões **Voltar / Próximo**.
   - **Indicadores abaixo:** barrinhas/pontos discretos mostrando a posição atual no carrossel e permitindo pular direto para qualquer slide.

---

## 2. Design & Comportamento de Cada Card de Vídeo

- **Formato vertical (`3:4` ou `9:16` editorial):** perfeito para vídeos gravados no celular/Reels mostrando movimento, luz natural e brilho dos fios ruivos.
- **Moldura refinada:** cantos arredondados (`rounded-3xl`), borda sutil em Rosé (`#E9C9B8`) e sombra suave em Vinho.
- **Controles discretos no vídeo:**
  - Selo discreto no topo com a categoria do tom (ex.: `Acobreado`, `Strawberry Blonde`).
  - Controle elegante de **Play / Pause** e **Áudio (Mudo / Som)** para manter o visual limpo (sem aquela barra padrão cinza feia de navegador).
  - *Regra inteligente:* se um vídeo for reproduzido com som, os demais pausam/mutam automaticamente para nunca misturar áudios.
- **Informações persuasivas abaixo do vídeo:**
  - Linha `Antes:` em Cobre (`#A94E36`)
  - Nome do tom em fonte serifada (`Cormorant Garamond`)
  - Micro-história do resultado + link direto **`Quero um resultado assim →`** que já abre o WhatsApp citando aquela transformação.
- **Chamada final da seção mantida:** bloco inferior *"Quer descobrir qual desses tons valoriza mais o seu rosto?"* com botão direto para o WhatsApp.

---

## 3. Organização dos Arquivos & Segurança

- Os vídeos ficarão configurados em `app/data/salon.ts` apontando para `public/videos/transformacoes/` (ex.: `transformacao-1.mp4`, `transformacao-2.mp4`, etc.).
- Caso algum vídeo ainda esteja sendo adicionado ou falhe ao carregar, o card exibirá o visual editorial (`EditorialPlate`) como fallback elegante, sem quebrar o carrossel.

---

## 4. Confirme 3 Detalhes Antes de Eu Implementar

1. **Comportamento dos vídeos:**
   - **Opção A (Vitrine silenciosa — Recomendada):** os vídeos visíveis rodam automaticamente em loop sem som (`muted`, `playsInline`) mostrando o brilho do cabelo, com botão discreto para pausar ou ativar áudio se houver fala/música.
   - **Opção B (Clique para assistir):** os vídeos mostram a capa inicial (ou frame 0) com um botão central elegante de **Play**, e só tocam quando a visitante clicar.
2. **Navegação nas pontas do carrossel:**
   - Prefere que ao chegar no último vídeo o botão **Próximo** volte para o primeiro (**loop infinito**), ou pare no último desativando o botão?
3. **Quantidade de vídeos:**
   - Quantos vídeos de transformação você quer deixar previstos inicialmente no carrossel (ex.: 4, 5, 6) e já vai colocá-los em `public/videos/transformacoes/`?
