# QA — ATIVO-D1217-21 · "Segura pra mim" (Esteira Editorial Diária · grade 17/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-17/ATIVO-D1217-21_segura_pra_mim.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, sem estatística; personagens ilustrativos.
- O corretor não tem poder de reservar o imóvel sem acordo com o proprietário: a fala e a tela dizem que quem decide é o proprietário, com o que está no papel.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1217-21/narration_source.wav`.
- Narração 30,8 s · 164 palavras/min · ASR 0,988 (83/84). Vídeo 33,1 s.
- **Pontos para ouvir:**
  - 'Segura pra mim até segunda?' com entonação de pedido.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 12.571 s (alvo 12.52 s); insight → seção c em 17.568 s (alvo 17.64 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 1.0 × mixagem 0.988 (queda 1.2 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -1.96 dBTP, LRA 3.20; narração -18.77 · trilha -27.11 · efeitos -39.52 LUFS; 20 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 33.15 s (timeline 33.13 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.20 LUFS · True peak ≤ -1 dBTP: -1.74 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 17.91 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: o checklist encostava na legenda → subiu (y 690) e foi para 60%; a etiqueta ORIENTE repetia o selo e o selo QUEM DECIDE repetia a etiqueta → etiqueta removida e selo trocado por A REGRA.
- Inteligibilidade: queda de 1,2 ponto com T05.
- motion_check 13,6%% parados, maior trecho 0,8 s; aviso de luminância em 1 quadro do fecho padrão (46 × 45).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. O PEDIDO — o cliente: SEGURA PRA MIM?; calendário SEGUNDA.
2. A PROMESSA — o corretor: SIM!; calendário SÁBADO.
3. NO SÁBADO — outro comprador com a pasta PROPOSTA; o proprietário aceita: carimbo VENDIDO.
4. A REGRA — balão PROMESSA com o sinal de proibido; QUEM DECIDE: O PROPRIETÁRIO; pasta NO PAPEL; COM O QUE ESTÁ NO PAPEL.
5. A VIRADA — a pasta PROPOSTA no holofote verde: É A PROPOSTA.
6. ORIENTE — PEDIU PARA SEGURAR?; checklist PROPOSTA POR ESCRITO: VALOR, PRAZO, CONDIÇÕES, AO PROPRIETÁRIO.
7. O CUSTO — PROMETEU O QUE NÃO CONTROLA; o cliente vai embora: PERDE O CLIENTE E A VENDA.
8. Fecho — CtaCartoon curto (campo SISTEMA, módulos, logo).

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1217-21 --source episodes/ATIVO-D1217-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1217-21 && bash tools/render_episode.sh ATIVO-D1217-21
```
