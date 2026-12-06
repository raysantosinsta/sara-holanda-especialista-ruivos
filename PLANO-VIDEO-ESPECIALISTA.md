# Plano — Vídeo de Apresentação na Seção "Conheça a Especialista"

> **Objetivo:** Adaptar a seção **Conheça a Especialista** (`app/components/SpecialistSection.tsx`) para substituir a placa visual estática por um **vídeo de apresentação completo (full)** da Sara Holanda, mantendo a estética editorial em Vinho (`#511D24`), Rosé (`#E9C9B8`) e Cobre (`#A94E36`).

---

## 1. Como Entendi o "Vídeo Full" na Apresentação

Um vídeo de apresentação da especialista cumpre o papel de gerar **confiança humana e conexão imediata** (*"É essa profissional que eu quero para cuidar do meu cabelo"*). Para isso, o "full" se aplica em três frentes:

1. **Preenchimento visual completo (Full-Bleed):**
   - O vídeo ocupa **100% do seu espaço sem faixas pretas e sem textos/etiquetas cobrindo o rosto da Sara**.
2. **Reprodução completa com opção de Tela Cheia (Fullscreen):**
   - Como é um vídeo de apresentação (geralmente com fala/voz), o player terá opção de **expandir para tela cheia (Fullscreen)** além dos controles discretos de **Play/Pause**, **Áudio** e barra de progresso limpa.
3. **Proporção adaptada ao formato real do vídeo:**
   - Suporte para vídeo **vertical (9:16 / 3:4, estilo Reels)** ou **horizontal (16:9)**, sem distorcer nem cortar partes importantes.

---

## 2. Opções de Layout para Você Escolher

### Opção 1 — Layout Editorial Full-Width (Vídeo Protagonista em Destaque)
- O vídeo ocupa **toda a largura da seção** (ou um palco cinematográfico centralizado bem amplo em `w-full`), sem nenhum elemento sobreposto atrapalhando a imagem da Sara.
- Logo abaixo (ou em divisão limpa 50/50 de ponta a ponta da tela), entram o título *"Prazer, Sara Holanda..."*, a história, as 3 credenciais e o botão de agendamento no WhatsApp.
- **Indicado se:** o vídeo for **horizontal (16:9)** ou se você quiser dar protagonismo máximo à apresentação em tela larga.

### Opção 2 — Split Assimétrico Full-Height (Coluna de Vídeo Full + Coluna de Texto)
- Mantém a estrutura em duas colunas da seção Vinho atual (`#511D24`):
  - **Esquerda:** o vídeo ocupando **100% da altura/área da coluna** (sem moldura vazia em volta), perfeito para vídeo **vertical (9:16 / 3:4)**.
  - **Direita:** a história da Sara, credenciais e CTA do WhatsApp.
- **Indicado se:** o vídeo for **vertical** (gravado em pé, estilo Instagram/Reels) e você quiser que a pessoa leia a bio enquanto vê a Sara ao lado.

---

## 3. Como Vai Funcionar a Reprodução & Áudio

Como navegadores de celular e desktop **não permitem autoplay com som** sem interação da visitante, proponho um dos dois comportamentos abaixo:

- **Modo A (Recomendado — Preview mudo + Clique para assistir com som do início):**
  - O vídeo aparece rodando em loop silencioso chamando atenção visual.
  - Um botão elegante e claro (`▶ Assistir apresentação com som`) permite iniciar o vídeo **do 00:00 com áudio ligado** (e opção de tela cheia). Ao terminar, ele volta suavemente ou mantém controles disponíveis.
- **Modo B (Play manual direto com som):**
  - Exibe o vídeo parado no primeiro frame (capa) com botão central de **Play**; quando a visitante clica, ele roda do início ao fim com áudio e opção de tela cheia.

---

## 4. Organização Técnica & Fallback

- **Caminho do arquivo:** configuraremos em `app/data/salon.ts` apontando para `public/videos/apresentacao-sara.mp4` (você só precisa salvar o arquivo lá com esse nome ou me dizer o nome exato).
- **Fallback automático:** enquanto o vídeo não estiver na pasta (ou se houver erro de carregamento), a seção exibe o visual editorial atual sem quebrar o layout.

---

## 5. Confirme 3 Pontos Para Eu Implementar

1. **Formato do vídeo que você vai usar:** ele foi gravado na **vertical** (em pé, 9:16 / 3:4) ou na **horizontal** (deitado, 16:9)?
2. **Layout preferido:** prefere **Opção 1** (vídeo em largura total / palco amplo na seção) ou **Opção 2** (vídeo preenchendo 100% da coluna à esquerda + história à direita)?
3. **Modo de reprodução:** prefere **Modo A** (preview visual sem som + botão *"Assistir com som"*) ou **Modo B** (pausado esperando o Play para começar direto com som)?
