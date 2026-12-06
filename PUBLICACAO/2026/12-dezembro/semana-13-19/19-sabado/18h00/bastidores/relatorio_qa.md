# QA — ATIVO-D1219-18 · "A placa na fachada" (Esteira Editorial Diária · grade 19/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-19/ATIVO-D1219-18_a_placa_na_fachada.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PULL. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Grande Incêndio de Londres, setembro de 1666: queimou por dias e destruiu cerca de 13 mil casas ('milhares' na fala).
- Em 1680 surgiu o Fire Office, uma das primeiras seguradoras contra incêndio; as seguradoras marcavam as casas seguradas com placas de metal (fire marks) e mantinham brigadas próprias (Museum of London; London Fire Brigade Museum). Sem nome do fundador nem números na fala.
- Lei 8.245/1991, art. 22, VIII: cabe ao locador pagar o prêmio do seguro complementar contra fogo, salvo disposição expressa em contrário no contrato ('a não ser que o contrato diga outra coisa').

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1219-18/narration_source.wav`.
- Narração 38,7 s · 164 palavras/min · ASR 0,981 (104/106). Vídeo 41,1 s.
- **Pontos para ouvir:**
  - 'mil seiscentos e sessenta e seis' (pronúncia guiada).

## Som
- Trilha **T04** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 17.455 s (alvo 19.4 s); insight → seção a2 em 21.818 s (alvo 22.6 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.972 × mixagem 0.943 (queda 2.9 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.20 LUFS, TP -1.97 dBTP, LRA 2.80; narração -19.41 · trilha -28.96 · efeitos -39.14 LUFS; 21 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 41.07 s (timeline 41.07 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.21 LUFS · True peak ≤ -1 dBTP: -1.77 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 13.7 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: as pílulas da brigada encostavam na legenda → y 1215; SALVO CONTRATO e QUEM PAGA? se sobrepunham a SEGURO CONTRA FOGO → descidas para y 1200, centradas sob o contrato.
- motion_check 50,2% parados (noir lento), maior trecho 1,0 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — LONDRES, 1666: a rua de sobrados em linha fina; as chamas sobem em vermelho (MILHARES DE CASAS) e tudo vira cinza tracejado.
2. NASCE O SEGURO — um sobrado reconstruído; o documento acende: SEGURO CONTRA INCÊNDIO.
3. UMA PLACA NA FACHADA — a placa acende em verde (PLACA DE METAL); a brigada chega (BRIGADA DA SEGURADORA, SABIA ONDE).
4. A VIRADA — a placa sozinha no escuro: QUEM COBRE ESTA CASA? (AINDA EXISTE).
5. NO ALUGUEL, ESCREVA QUEM PAGA — o contrato com a linha SEGURO CONTRA FOGO, LEI 8.245, ART. 22, o PROPRIETÁRIO em verde, SALVO CONTRATO, QUEM PAGA? e a linha que se escreve.
6. COMBINADO NO PAPEL — as duas assinaturas e as duas figuras em verde: SEM BRIGA DEPOIS.
7. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1219-18 --source episodes/ATIVO-D1219-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1219-18 && bash tools/render_episode.sh ATIVO-D1219-18
```
