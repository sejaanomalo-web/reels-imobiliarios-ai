# QA — ATIVO-D1221-10 · "Duas visitas na porta" (Esteira Editorial Diária · grade 21/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-21/ATIVO-D1221-10_duas_visitas_na_porta.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina; sem estatística; personagens ilustrativos. 'Uma hora' é recomendação de folga, não regra.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1221-10/narration_source.wav`.
- Narração 38,9 s · 170 palavras/min · ASR 0,977 (107/110). Vídeo 41,2 s.
- **Pontos para ouvir:**
  - 'interfone' e 'atrasado'.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 20.067 s (alvo 20.68 s); insight → seção c em 25.063 s (alvo 23.96 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.945 × mixagem 0.945 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.17 LUFS, TP -1.96 dBTP, LRA 4.10; narração -18.37 · trilha -26.93 · efeitos -39.91 LUFS; 23 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 41.24 s (timeline 41.23 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.19 LUFS · True peak ≤ -1 dBTP: -1.83 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 21.51 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; balões descidos para y 1170–1180 e o interfone para y 1360 (encostavam na legenda); '+20 MIN' deslocado para não cobrir VISITA 2.
- sistema_visual_check: 1 aviso de luminância no flash de 'inteiro' (intencional); 0 erro.
- motion_check 9,2% parados, maior trecho 0,7 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — 10:30, CLIENTE 1 AINDA NA SALA; o interfone toca (TRIIIM!): CLIENTE 2 NA PORTA.
2. O PROBLEMA — a agenda do sábado: 2 VISITAS, MESMO IMÓVEL, INTERVALO 30 MIN; o atraso de 20 min invade o segundo bloco.
3. NA SALA — os dois clientes juntos: UM OUVE O OUTRO, NINGUÉM À VONTADE, SAEM COM PRESSA.
4. A VIRADA — FOLGA, E NÃO SÓ HORÁRIO: o segundo bloco desce para 11:00.
5. NA PRÁTICA — checklist AGENDA DO IMÓVEL: 1 hora entre visitas, uma agenda por imóvel, horários já marcados → NUM LUGAR SÓ.
6. O RESULTADO — VISITA COM CALMA, O IMÓVEL INTEIRO (flash intencional).
7. Fecho — CtaCartoon: campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1221-10 --source episodes/ATIVO-D1221-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1221-10 && bash tools/render_episode.sh ATIVO-D1221-10
```
