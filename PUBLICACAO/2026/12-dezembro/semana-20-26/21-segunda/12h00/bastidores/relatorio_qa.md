# QA — ATIVO-D1221-12 · "O imóvel diferente" (Esteira Editorial Diária · grade 21/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-21/ATIVO-D1221-12_o_imovel_diferente.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hedwig von Restorff, 'Über die Wirkung von Bereichsbildungen im Spurenfeld', Psychologische Forschung, 1933 (efeito do isolamento / efeito Von Restorff).
- A fala diz 'pesquisadora alemã' e não descreve o protocolo em detalhe. Exemplos de marca (varanda com sol da tarde, do lado do parque) são ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1221-12/narration_source.wav`.
- Narração 42,1 s · 168 palavras/min · ASR 0,937 (111/118). Vídeo 44,5 s.
- **Pontos para ouvir:**
  - 'Hedwig von Restorff' (pronúncia 'Rédvig fon Réstorf') e 'mil novecentos e trinta e três'.

## Som
- Trilha **T03** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 20.54 s (alvo 20.12 s); insight → seção drop em 24.54 s (alvo 24.52 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.915 × mixagem 0.924 (queda -0.9 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -1.98 dBTP, LRA 3.80; narração -18.79 · trilha -25.89 · efeitos -39.45 LUFS; 21 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 44.48 s (timeline 44.47 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.05 LUFS · True peak ≤ -1 dBTP: -1.75 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 14.51 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; vazio em ~19,6 s corrigido (casas e título antecipados) e pílulas da cena das cinco casas subidas para y 790 (cobriam a figura).
- sistema_visual_check --quadros: 0 erro, 0 aviso.
- motion_check 47,1% parados, maior trecho 2,5 s (ritmo noir de leitura).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — 1933, UMA PESQUISADORA ALEMÃ: a lista de itens; um item acende diferente.
2. HEDWIG VON RESTORFF — O DIFERENTE FICA NA MEMÓRIA; EFEITO VON RESTORFF.
3. AGORA, O SEU CLIENTE — 5 VISITAS NO SÁBADO: cinco casas em linha.
4. À NOITE, VIRARAM UM SÓ — as cinco casas se fundem em uma.
5. NO RESUMO DA VISITA, UMA MARCA — cada casa ganha um ícone (varanda com sol da tarde, do lado do parque…): UMA MARCA POR IMÓVEL.
6. O CLIENTE ESCOLHE O QUE LEMBRA — a casa do centro acende.
7. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1221-12 --source episodes/ATIVO-D1221-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1221-12 && bash tools/render_episode.sh ATIVO-D1221-12
```
