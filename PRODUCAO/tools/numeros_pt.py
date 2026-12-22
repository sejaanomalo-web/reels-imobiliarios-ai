"""Números falados × números reconhecidos. O reconhecedor devolve "26%" onde a voz disse "vinte e seis por cento";
sem converter, tomadas corretas pareciam erradas e a narração era gerada até 4 vezes (gasto de cota do Gemini)."""
import re

_U = "zero um dois tres quatro cinco seis sete oito nove dez onze doze treze quatorze quinze dezesseis dezessete dezoito dezenove".split()
_D = "_ _ vinte trinta quarenta cinquenta sessenta setenta oitenta noventa".split()
_C = "_ cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos".split()
_CANON = {"uma": "um", "duas": "dois", "catorze": "quatorze", "cresci": "creci", **{c[:-2] + "as": c for c in _C[2:]}}


def _ate999(n):
    if n == 100:
        return ["cem"]
    p = []
    if n >= 100:
        p.append([_C[n // 100]]); n %= 100
    if n >= 20:
        p.append([_D[n // 10]]); n %= 10
    if n:
        p.append([_U[n]])
    out = []
    for i, x in enumerate(p):
        out += (["e"] if i else []) + x
    return out


def extenso(n):
    """Inteiro 0–999.999.999 → lista de palavras sem acento."""
    if n == 0:
        return ["zero"]
    out = []
    for base, sing, plur in ((10 ** 6, "milhao", "milhoes"), (1000, "mil", "mil")):
        q, n = divmod(n, base)
        if q:
            out += ([] if base == 1000 and q == 1 else _ate999(q)) + [sing if q == 1 else plur]
    if n:
        out += (["e"] if out and (n < 100 or n % 100 == 0) else []) + _ate999(n)
    return out


def expandir(palavras):
    """[(palavra, tempo)] → mesma lista com os números por extenso; o tempo é repartido até a palavra seguinte."""
    out = []
    for i, (w, t) in enumerate(palavras):
        m = re.fullmatch(r"\W*?(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?(%?)\W*", w)
        if not m or len(m[1].replace(".", "")) > 9:
            out.append((w, t)); continue
        ws = extenso(int(m[1].replace(".", "")))
        if m[2]:
            ws += ["virgula"] + extenso(int(m[2]))
        if m[3]:
            ws += ["por", "cento"]
        fim = palavras[i + 1][1] if i + 1 < len(palavras) else t + 0.3 * len(ws)
        tot = sum(len(x) + 1 for x in ws); acc = 0
        for x in ws:
            out.append((x, t + max(0.0, fim - t) * acc / tot)); acc += len(x) + 1
    return out


def canon(k):
    """Gênero e variantes não contam como erro de leitura (uma/um, duas/dois, catorze/quatorze)."""
    return _CANON.get(k, k)
