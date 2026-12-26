"""Chiado de metadados (C2PA lido como som) no fim da fala: detecta e limpa sem mexer na imagem nem no resto do som.

Defeito de 20/11 a 26/12/2026: o Gemini anexa um bloco C2PA ao WAV e o leitor antigo o tratava como áudio (~0,15 s, 7–10 dB acima da voz).
Uso:  python3 tools/chiado.py --medir video.mp4 …            # sai com 1 se houver chiado
      python3 tools/chiado.py --narracao EP …                # limpa public/<EP>/narration.wav (antes de build_audio.py)
      python3 tools/chiado.py --trocar video.mp4 …           # troca SÓ o áudio do MP4 (vídeo copiado), com conferência
"""
import os, re, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000


def ler(p, canais=2):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-vn", "-ac", str(canais), "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, canais).astype(np.float64)


def gravar(p, x):
    x = np.clip(np.atleast_2d(x.T).T, -1, 1)
    with wave.open(p, "wb") as w:
        w.setnchannels(x.shape[1]); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())


def quadros(x):
    """Índices de 10 ms com ruído branco forte (o chiado tem RMS ~0,48; um “s” natural fica bem abaixo de 0,3)."""
    m = x.mean(1); n = len(m) // 480; y = m[:n * 480].reshape(n, 480)
    r = np.sqrt((y ** 2).mean(1)); E = np.abs(np.fft.rfft(y * np.hanning(480), axis=1))[:, 2:110] ** 2 + 1e-12
    return np.where((np.exp(np.log(E).mean(1)) / E.mean(1) > 0.3) & (r > 0.28))[0]


def janela(x):
    """(início, fim) em amostras do chiado, ou None."""
    q = quadros(x)
    if len(q) < 3:
        return None
    q = q[q > q[-1] - 40]
    m = np.abs(x).max(1); a, b = max(0, (q[0] - 2) * 480), min(len(m), (q[-1] + 3) * 480)
    alto = np.where(m[a:b] > 0.35 * m[a:b].max())[0]
    # a partir do primeiro salto brusco (o chiado começa de uma amostra para a outra)
    return a + int(alto[0]) - 24, a + int(alto[-1]) + 48


def limpar_narracao(ep):
    p = os.path.join(ROOT, "public", ep, "narration.wav"); x = ler(p, 1); j = janela(x)
    if j is None:
        return None
    x[j[0]:j[1]] = 0
    gravar(p, x)
    return j


def tirar_da_mix(m, n, j):
    """Subtrai da mixagem a parte da narração que cai na janela (a mixagem é soma linear + ganho): sobra trilha + efeitos."""
    a, b = j[0] - 200, j[1] + 200
    X = np.stack([np.roll(n, k)[a:b] for k in range(-12, 13)], 1); out = m.copy()
    for ch in range(m.shape[1]):
        c, *_ = np.linalg.lstsq(X, m[a:b, ch], rcond=None); out[a:b, ch] = m[a:b, ch] - X @ c
    f = np.minimum(1, np.minimum(np.arange(b - a), np.arange(b - a)[::-1]) / 96)[:, None]
    out[a:b] = m[a:b] * (1 - f) + out[a:b] * f
    return out


def preencher(m, j):
    """Sem a narração separada: cobre a janela com a própria trilha logo depois dela, espelhada (emenda contínua)."""
    a, b = j; L = b - a; dep = m[b + 240:b + 240 + L][::-1].copy()
    out = m.copy(); f = np.minimum(1, np.arange(L) / 240)[:, None]; out[a:b] = dep * f
    g = np.linspace(0, 1, 240)[:, None]; out[b:b + 240] = m[b + 240:b + 480][::-1] * (1 - g) + m[b:b + 240] * g
    return out


def pico_lufs(p):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-i", p, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])


def md5_video(p):
    return subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-map", "0:v", "-c", "copy", "-f", "md5", "-"], capture_output=True, text=True).stdout.strip()


def trocar(mp4):
    nome = os.path.basename(mp4)[:-4]; ep = nome.replace("_FINAL", "").replace("_", "-"); orig = ler(mp4); j = janela(orig)
    if j is None:
        return mp4, "limpo", ""
    if not 0.08 <= (j[1] - j[0]) / SR <= 0.30:
        return mp4, "REVISAR", f"janela {(j[1] - j[0]) / SR:.2f} s"
    pub = os.path.join(ROOT, "public", ep); modo = "preenchido"; base = orig
    if os.path.exists(os.path.join(pub, "mix.wav")) and os.path.exists(os.path.join(pub, "narration.wav")):
        m, n = ler(os.path.join(pub, "mix.wav")), ler(os.path.join(pub, "narration.wav"), 1)
        k = janela(m); L = min(len(m), len(orig)); fora = np.ones(L, bool); fora[max(0, j[0] - 9600):j[1] + 9600] = False
        # só usa a mixagem do disco se for mesmo a deste vídeo
        if k and abs(len(m) - len(orig)) < 2400 and np.sqrt(((m[:L] - orig[:L])[fora] ** 2).mean()) < 0.1 * np.sqrt((m[:L][fora] ** 2).mean()):
            n1 = np.pad(n[:, 0], (0, max(0, len(m) - len(n))))[:len(m)]; base = tirar_da_mix(m, n1, k); modo = "subtraido"
    if modo == "preenchido":
        base = preencher(orig, j)
    with tempfile.TemporaryDirectory() as d:
        w, novo = os.path.join(d, "a.wav"), os.path.join(d, "v.mp4"); gravar(w, base)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-i", w, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", novo], check=True)
        y = ler(novo); lu, pk = pico_lufs(novo); L = min(len(y), len(orig)); fora = np.ones(L, bool); fora[max(0, j[0] - 2400):j[1] + 2400] = False
        dif = 20 * np.log10(np.sqrt(((y[:L] - orig[:L])[fora] ** 2).mean()) / np.sqrt((orig[:L][fora] ** 2).mean()) + 1e-9)
        erros = [t for t, ruim in (("chiado", janela(y) is not None), ("pico", pk > -1.0), ("loudness", not -16.3 <= lu <= -13.7), ("imagem", md5_video(novo) != md5_video(mp4)),
                                   ("duracao", abs(len(y) - len(orig)) > 2400), ("som_fora", dif > -20)) if ruim]
        inf = f"{modo} {j[0] / SR:.2f}-{j[1] / SR:.2f}s {lu} LUFS {pk} dB dif_fora {dif:.0f} dB"
        if erros:
            return mp4, "REPROVADO " + ",".join(erros), inf
        with open(novo, "rb") as f:
            b = f.read()
        with open(mp4, "wb") as f:
            f.write(b)
    return mp4, "TROCADO", inf


if __name__ == "__main__":
    op, al = sys.argv[1], sys.argv[2:]; ruim = 0
    if op == "--narracao":
        for ep in al:
            print(ep, limpar_narracao(ep) or "sem chiado")
    elif op == "--medir":
        with ThreadPoolExecutor(3) as ex:
            for p, j in zip(al, ex.map(lambda p: janela(ler(p)), al)):
                if j:
                    ruim += 1; print("CHIADO", p, [round(v / SR, 2) for v in j])
        print(f"{len(al)} vídeos, {ruim} com chiado")
    elif op == "--trocar":
        with ThreadPoolExecutor(3) as ex:
            for r in ex.map(trocar, al):
                print(*r, flush=True); ruim += r[1] not in ("limpo", "TROCADO")
    sys.exit(1 if ruim else 0)
