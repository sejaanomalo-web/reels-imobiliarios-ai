# QA — ATIVO-D1220-18 · "A vila de 1917" (Esteira Editorial Diária · grade 20/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-20/ATIVO-D1220-18_a_vila_de_1917.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PULL. Modelo: **Quarto modelo — Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Vila Maria Zélia (Belenzinho, São Paulo): vila operária do industrial Jorge Street para os trabalhadores da Companhia Nacional de Tecidos de Juta, inaugurada em 1917; tinha capela, farmácia, armazéns, escolas e creche (Gazeta SP; Atlas Obscura; Prefeitura de SP; teses da USP). A capela e parte das casas existem até hoje.
- A fala diz 'mais de cem anos' e só cita a vila. O raio de dez minutos é recomendação prática, sem estatística. Maquete ilustrativa (não reproduz a planta real da vila).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1220-18/narration_source.wav`.
- Narração 48,8 s · 148 palavras/min · ASR 0,975 (117/120). Vídeo 51,1 s.
- **Pontos para ouvir:**
  - 'mil novecentos e dezessete' e 'Maria Zélia'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 27.0 s (alvo 27.48 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.967 × mixagem 0.967 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -1.97 dBTP, LRA 2.90; narração -18.94 · trilha -26.24 · efeitos -41.44 LUFS; 23 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 51.14 s (timeline 51.13 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.16 LUFS · True peak ≤ -1 dBTP: -1.72 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 50.24 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada em 4 rodadas: câmera de abertura segurada na fábrica (antes saía do quadro), fábrica clareada, placas tiradas de cima do cabeçalho, câmera do anel afastada.
- sistema_visual_check: 1 aviso de luminância no fecho verde (padrão do CTA da maquete); 0 erro.
- motion_check 40,8% parados, maior trecho 1,9 s (plano-sequência lento da maquete).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — SÃO PAULO, 1917: a fábrica com a chaminé brota; ao lado, a VILA OPERÁRIA e os operários.
2. VILA MARIA ZÉLIA — escola, armazém e farmácia brotam; arcos de pontos ligam as casas: A POUCOS PASSOS.
3. MAIS DE 100 ANOS — a capela e as casas acendem: AINDA DE PÉ.
4. A VIRADA — a câmera anda até um prédio de hoje: A CASA; o anel de 10 MIN A PÉ se abre em volta.
5. NA VISITA — padaria, farmácia, escola e ponto de ônibus brotam no anel; corretor (gravata verde) e cliente fazem o caminho juntos.
6. O RESULTADO — tudo acende: TODOS OS DIAS.
7. Fecho — módulos que acendem, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1220-18 --source episodes/ATIVO-D1220-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1220-18 && bash tools/render_episode.sh ATIVO-D1220-18
```
