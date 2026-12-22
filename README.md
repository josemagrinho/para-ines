# Uma Pequena Surpresa para a Inês

Página de presente interativa e sem spoilers construída em torno de `Video Inês.mov`, para revelar uma viagem surpresa de inverno a Londres (21 a 26 de janeiro), incluindo o **Warner Bros. Studio Tour London — The Making of Harry Potter** e o **Mamma Mia! The Party**.

## Como funciona a revelação

1. **Envelope Selado** — 100% sem spoilers (incluindo pré-visualizações de WhatsApp/iMessage), com selo de cera interativo e bandeirolas de papel.
2. **Cartão de Antecipação** — Surge após abrir o selo, com três pistas misteriosas e lembrete para ligar o som.
3. **Palco de Cinema com Luzes Cintilantes** — Reproduz o vídeo (`assets/video-ines.mp4`) logo com som.
4. **Recordação Desbloqueada** — Desbloqueia automaticamente com confetes no final do vídeo, revelando:
   - Faixa **Guarda a Data (21 a 26 de Janeiro)**, contagem decrescente ao vivo e botão para guardar no calendário (`.ics`)
   - **Cartão de Embarque (Porta 1 — Londres)** interativo com carimbo de passaporte
   - Três cartões Polaroid com frames reais do vídeo (Londres, Warner Bros. Studio Tour e Mamma Mia! The Party)

## Deploy automático (GitHub Actions)

Qualquer push para a branch `main` aciona automaticamente o workflow [deploy.yml](.github/workflows/deploy.yml) e publica a versão mais recente no GitHub Pages.

## Domínio personalizado

Quando quiseres associar um domínio próprio, basta ir a **Settings → Pages → Custom domain** no repositório do GitHub e configurar os registos DNS.
