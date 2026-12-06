# Plano de Ajuste da Hero — Vídeo Introdutório + Redução de Opacidade + Efeito de Digitação

> **Objetivo:** Validar o comportamento exato da nova seção Hero antes de editar o código em `app/components/HeroSection.tsx`.

---

## 1. Fluxo da Experiência (Em 3 Momentos)

### Momento 1 — Vídeo em Tela Cheia (Sem Nenhum Texto)
- Assim que a visitante abre a página, a Hero exibe **apenas o vídeo** ocupando toda a área principal da dobra (`w-full`, altura cinematográfica responsiva, `object-cover`).
- O vídeo inicia automaticamente (`autoPlay`, `muted`, `playsInline`) — configuração necessária para rodar automaticamente no celular (iOS/Android) — e **sem `loop`**, para que ele toque do início até o encerramento.
- **Zero texto na tela:** o selo, a headline, o subtítulo, os botões de CTA e os diferenciais permanecem totalmente ocultos (`opacity-0`) enquanto o vídeo está sendo reproduzido.

### Momento 2 — Encerramento do Vídeo & Redução de Opacidade
- Quando o vídeo chega ao final (`onEnded`), ele **congela no último frame** (não reinicia).
- Uma transição suave (`transition-opacity duration-1000`) reduz a opacidade do vídeo (ex.: de `100%` para `25%–30%`), deixando-o translúcido como plano de fundo atmosférico.
- Por trás do vídeo translúcido fica uma base na paleta do salão (recomendado: **Vinho `#511D24`** com degradê sutil, garantindo alto contraste e leitura confortável para o texto sobreposto).

### Momento 3 — Texto Sobreposto com Efeito de Digitação (Typewriter)
- Logo após o vídeo baixar a opacidade, o **copywriting atual da Hero** começa a aparecer **sobreposto ao vídeo**, centralizado ou alinhado editorialmente, com efeito de máquina de escrever (letra por letra + cursor editorial discreto que some ao concluir):
  1. **Selo:** `Especialista em Ruivos • Atendimento Sob Medida`
  2. **Headline (efeito digitando):**
     > *"O ruivo que **ilumina o seu rosto**, desperta olhares e preserva a saúde dos seus fios."*
     *(mantendo o destaque em itálico/cor na expressão "ilumina o seu rosto")*
  3. **Subtítulo (efeito digitando na sequência ou fade-in logo após a headline):**
     > *"Coloração personalizada por visagismo, fórmulas exclusivas para o seu tom de pele e cuidado profundo para você conquistar um ruivo vibrante, elegante e cheio de brilho — sem abrir mão da maciez do seu cabelo."*
  4. **Ação imediata:** assim que o texto termina de aparecer, surgem suavemente os botões **`Agendar avaliação pelo WhatsApp`**, **`Ver transformações reais`** e a linha de diferenciais (`Diagnóstico Individualizado • Visagismo de Tom • Correção de Cor & Manutenção`).

---

## 2. Cuidados Técnicos & UX (Para Não Prejudicar a Conversão)

1. **Local do arquivo de vídeo:**
   - Criaremos a pasta `public/videos/` e configuraremos a Hero apontando para `/videos/hero-ruivo.mp4` (fácil de trocar em `app/data/salon.ts`).
2. **Proteção contra travamento / fallback:**
   - Se o arquivo de vídeo ainda não estiver na pasta, falhar ao carregar (`onError`), ou se o navegador estiver com preferência de movimento reduzido (`prefers-reduced-motion: reduce`), a Hero exibe automaticamente o estado final com todo o texto visível para nunca travar a página.
3. **Navbar durante o vídeo:**
   - A barra de navegação superior (`Navbar`) continua disponível para quem já quiser navegar direto para outras seções, enquanto o palco principal da Hero fica 100% limpo para o vídeo.
4. **Botão opcional de "Rever vídeo":**
   - Após o encerramento e exibição do texto, podemos deixar um link discreto (`↻ Rever vídeo`) caso a visitante queira assistir novamente.

---

## 3. Pontos Rápidos para Você Confirmar

Antes de eu codar a nova `HeroSection.tsx`, me confirme apenas estes 4 detalhes:

1. **Contraste de fundo quando o vídeo diminuir a opacidade:**
   - Prefere fundo **Vinho (`#511D24`) com textos em Off-white/Rosé** (visual mais cinematográfico e contraste forte sobre o vídeo) ou fundo **Off-white (`#F7F1E9`) com textos em Vinho**?
2. **Velocidade e alcance da digitação:**
   - Quer o efeito de digitação **na Headline e também no Subtítulo** (em sequência rápida), ou **digitando apenas a Headline** e o subtítulo + botões aparecendo suavemente logo em seguida?
3. **Tela durante o vídeo:**
   - Durante a reprodução do vídeo, prefere **zero elementos** na área do vídeo (100% limpo) ou um botão bem discreto no canto tipo *"Pular vídeo"*?
4. **Arquivo do vídeo:**
   - Você já tem o vídeo para colocar em `public/videos/hero-ruivo.mp4` (e sabe quantos segundos ele dura) ou vai adicionar o arquivo depois que eu deixar tudo pronto?
