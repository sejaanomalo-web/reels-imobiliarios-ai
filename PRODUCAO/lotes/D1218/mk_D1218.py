"""Lote D1218 — grade PRODUCAO/grade/2026-12-18.json (6 slots). Roteiros aprovados por delegação (24/11/2026) em
ROTEIROS/ESTEIRA/2026-12-18/, CTA curta vigente. Uso (a partir de PRODUCAO/): python3 lotes/D1218/mk_D1218.py [08|10|12|15|18|21 ...]"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from novo_episodio import build, fx  # noqa: E402

GRADE = "2026-12-18"
ROT = "ROTEIROS/ESTEIRA/2026-12-18/"


def ajusta(ep_id, pron=None):
    p = os.path.join("episodes", ep_id, "episode.json"); e = json.load(open(p))
    if pron:
        e["pronunciation"].update(pron)
    json.dump(e, open(p, "w"), ensure_ascii=False, indent=1)


def prog(a, b, c):
    return [{"at": 0, "notes": [26, 38, 45, 50, 54], "root": 38, "dens": 1, "bright": 0.5, "label": "abertura"},
            {"at": f"cue:{a}", "notes": [31, 43, 50, 55, 59], "root": 43, "dens": 2, "bright": 0.55, "label": "desenvolvimento"},
            {"at": f"cue:{b}", "notes": [33, 45, 52, 57, 60], "root": 45, "dens": 1, "bright": 0.45, "label": "virada"},
            {"at": f"cue:{c}", "notes": [29, 41, 48, 53, 57], "root": 41, "dens": 2, "bright": 0.6, "label": "desfecho"}]


def L_auto(S, marcas):
    """marcas: [(cue, seg_idx(1-based), palavra)]."""
    return [(c, f"s{i}", w) for c, i, w in marcas]


EPS = {
 "08": dict(ep="ATIVO-D1218-08", out="ATIVO_D1218_08", fn="ATIVO-D1218-08_a_assinatura_que_faltou.md", tit="A assinatura que faltou", formato="pictograma-cinematografico", slot="08:00", trilha="T05",
   S=[("hook", "E se o vendedor assinasse a venda sozinho, e o cônjuge dele não?", "E se o *vendedor* | assinasse a venda | *sozinho,* | e o *cônjuge* dele | não?"),
      ("lei", "Pela lei, quem é casado precisa da autorização do cônjuge para vender um imóvel, salvo no regime de separação absoluta de bens.", "Pela *lei,* | quem é *casado* | precisa da *autorização* | do cônjuge | para vender um imóvel, | salvo no regime | de *separação absoluta* | de bens."),
      ("anulada", "Sem essa assinatura, a venda pode ser anulada depois.", "Sem essa *assinatura,* | a venda | pode ser *anulada* | depois."),
      ("virada", "Antes do preço, vem o estado civil.", "Antes do *preço,* | vem o *estado civil.*"),
      ("acao", "No primeiro contato com o vendedor, pergunte se ele é casado, em qual regime, e peça a certidão de casamento.", "No *primeiro contato* | com o vendedor, | pergunte se ele é *casado,* | em qual *regime,* | e peça a *certidão* | de casamento."),
      ("desfecho", "Duas assinaturas no começo evitam um processo no fim.", "*Duas assinaturas* | no começo | evitam um *processo* | no fim.")],
   M=[("h_vendedor", 1, "vendedor"), ("h_sozinho", 1, "sozinho"), ("h_conjuge", 1, "cônjuge"), ("l_lei", 2, "lei"), ("l_casado", 2, "casado"), ("l_autorizacao", 2, "autorização"), ("l_separacao", 2, "separação"),
      ("n_assinatura", 3, "assinatura"), ("n_anulada", 3, "anulada"), ("v_preco", 4, "preço"), ("v_estado", 4, "estado"), ("a_contato", 5, "contato"), ("a_casado", 5, "casado"), ("a_regime", 5, "regime"), ("a_certidao", 5, "certidão"),
      ("d_duas", 6, "Duas"), ("d_processo", 6, "processo")],
   anc={"virada": "cue:v_preco", "insight": "cue:a_contato", "resolucao": "cue:d_processo"}, pron={}),
 "10": dict(ep="ATIVO-D1218-10", out="ATIVO_D1218_10", fn="ATIVO-D1218-10_a_vaga_presa.md", tit="A vaga presa", formato="maquete-3d", slot="10:00", trilha="T03",
   S=[("hook", "Tem vaga para dois carros? Tem, respondeu o corretor.", "Tem vaga | para *dois carros?* | *Tem,* | respondeu o corretor."),
      ("mudanca", "No dia da mudança, o cliente descobriu: um carro prendia o outro.", "No dia da *mudança,* | o cliente *descobriu:* | um carro | *prendia* o outro."),
      ("manha", "Toda manhã, alguém tinha que descer para manobrar.", "Toda *manhã,* | alguém tinha que *descer* | para *manobrar.*"),
      ("virada", "Vaga não é só número. É como os carros entram e saem.", "Vaga não é só *número.* | É como os carros | *entram* e *saem.*"),
      ("acao", "Antes de anunciar, confira se a vaga é livre ou presa, coberta ou descoberta, e escreva isso no anúncio.", "Antes de *anunciar,* | confira se a vaga | é *livre* ou *presa,* | *coberta* ou descoberta, | e *escreva* isso | no anúncio."),
      ("desfecho", "O cliente decide sabendo, e não descobre na mudança.", "O cliente decide | *sabendo,* | e não descobre | na *mudança.*")],
   M=[("h_dois", 1, "dois"), ("h_carros", 1, "carros"), ("h_respondeu", 1, "respondeu"), ("m_mudanca", 2, "mudança"), ("m_descobriu", 2, "descobriu"), ("m_prendia", 2, "prendia"), ("t_manha", 3, "manhã"), ("t_descer", 3, "descer"), ("t_manobrar", 3, "manobrar"),
      ("v_numero", 4, "número"), ("v_entram", 4, "entram"), ("v_saem", 4, "saem"), ("a_anunciar", 5, "anunciar"), ("a_livre", 5, "livre"), ("a_presa", 5, "presa"), ("a_coberta", 5, "coberta"), ("a_escreva", 5, "escreva"),
      ("d_sabendo", 6, "sabendo"), ("d_mudanca", 6, "mudança")],
   anc={"virada": "cue:v_numero", "insight": "cue:a_anunciar", "resolucao": "cue:d_mudanca"}, pron={}),
 "12": dict(ep="ATIVO-D1218-12", out="ATIVO_D1218_12", fn="ATIVO-D1218-12_explica_com_as_suas_palavras.md", tit="Explica com as suas palavras", formato="cartoon-explicativo", slot="12:00", trilha="T01",
   S=[("hook", "Pergunte: você entendeu? Quase todo mundo diz que sim.", "Pergunte: | você *entendeu?* | Quase *todo mundo* | diz que *sim.*"),
      ("saude", "Na saúde, isso é tão conhecido que existe um método contra: o paciente diz sim, mesmo sem ter entendido.", "Na *saúde,* | isso é tão conhecido | que existe um *método* contra: | o *paciente* diz sim, | mesmo sem ter *entendido.*"),
      ("medico", "Em vez de perguntar se entendeu, o médico pede que ele explique, com as próprias palavras, o que vai fazer.", "Em vez de perguntar | se entendeu, | o *médico* pede | que ele *explique,* | com as *próprias palavras,* | o que vai fazer."),
      ("virada", "Quem explica mostra o que entendeu.", "Quem *explica* | *mostra* | o que entendeu."),
      ("acao", "Antes da proposta, peça ao cliente: me conta como você entendeu o valor, a entrada e as parcelas.", "Antes da *proposta,* | peça ao cliente: | me *conta* | como você entendeu | o *valor,* | a *entrada* | e as *parcelas.*"),
      ("desfecho", "O erro aparece na conversa, e não na assinatura.", "O *erro* aparece | na *conversa,* | e não na *assinatura.*")],
   M=[("h_entendeu", 1, "entendeu"), ("h_todo", 1, "todo"), ("h_sim", 1, "sim"), ("s_saude", 2, "saúde"), ("s_metodo", 2, "método"), ("s_paciente", 2, "paciente"), ("m_medico", 3, "médico"), ("m_explique", 3, "explique"), ("m_proprias", 3, "próprias"),
      ("v_explica", 4, "explica"), ("v_mostra", 4, "mostra"), ("a_proposta", 5, "proposta"), ("a_conta", 5, "conta"), ("a_valor", 5, "valor"), ("a_entrada", 5, "entrada"), ("a_parcelas", 5, "parcelas"),
      ("d_erro", 6, "erro"), ("d_conversa", 6, "conversa"), ("d_assinatura", 6, "assinatura")],
   anc={"virada": "cue:v_explica", "insight": "cue:a_proposta", "resolucao": "cue:d_assinatura"}, pron={}),
 "15": dict(ep="ATIVO-D1218-15", out="ATIVO_D1218_15", fn="ATIVO-D1218-15_do_que_voce_vai_sentir_falta.md", tit="Do que você vai sentir falta?", formato="planta-tecnica", slot="15:00", trilha="T02",
   S=[("hook", "Pergunte ao proprietário: do que você vai sentir falta nesta casa?", "Pergunte ao *proprietário:* | do que você vai | *sentir falta* | nesta *casa?*"),
      ("sol", "Ele não vai falar da metragem. Vai falar do sol na cozinha de manhã, ou da rua silenciosa à noite.", "Ele não vai falar | da *metragem.* | Vai falar do *sol* | na *cozinha* de manhã, | ou da rua *silenciosa* | à noite."),
      ("foto", "Isso não aparece na foto. Só quem morou sabe.", "Isso não aparece | na *foto.* | Só quem *morou* sabe."),
      ("virada", "Quem morou conhece o que a planta não mostra.", "Quem morou *conhece* | o que a *planta* | não mostra."),
      ("acao", "Use a resposta dele na primeira linha do anúncio e, na visita, leve o cliente até esse lugar.", "Use a *resposta* dele | na *primeira linha* | do anúncio | e, na *visita,* | leve o cliente | até esse *lugar.*"),
      ("desfecho", "O cliente começa a querer o que o dono não queria deixar.", "O cliente começa | a *querer* | o que o dono | não queria *deixar.*")],
   M=[("h_proprietario", 1, "proprietário"), ("h_falta", 1, "falta"), ("h_casa", 1, "casa"), ("m_metragem", 2, "metragem"), ("m_sol", 2, "sol"), ("m_cozinha", 2, "cozinha"), ("m_silenciosa", 2, "silenciosa"), ("f_foto", 3, "foto"), ("f_morou", 3, "morou"),
      ("v_conhece", 4, "conhece"), ("v_planta", 4, "planta"), ("a_resposta", 5, "resposta"), ("a_primeira", 5, "primeira"), ("a_visita", 5, "visita"), ("a_lugar", 5, "lugar"), ("d_querer", 6, "querer"), ("d_deixar", 6, "deixar")],
   anc={"virada": "cue:v_conhece", "insight": "cue:a_resposta", "resolucao": "cue:d_deixar"}, pron={}),
 "18": dict(ep="ATIVO-D1218-18", out="ATIVO_D1218_18", fn="ATIVO-D1218-18_a_lei_do_construtor.md", tit="A lei do construtor", formato="maquete-3d", slot="18:00", trilha="T03",
   S=[("hook", "Há quase quatro mil anos, uma lei dizia: se a casa cair e matar o dono, o construtor morre.", "Há quase *quatro mil anos,* | uma *lei* dizia: | se a casa *cair* | e matar o dono, | o construtor *morre.*"),
      ("origem", "Era o código de Hamurabi, na Babilônia. Proteger quem compra é uma ideia muito antiga.", "Era o código | de *Hamurabi,* | na *Babilônia.* | *Proteger* quem compra | é uma ideia | muito *antiga.*"),
      ("hoje", "Hoje, no Brasil, a lei faz o construtor responder por cinco anos pela solidez e segurança da obra.", "Hoje, no *Brasil,* | a lei faz o construtor | *responder* | por *cinco anos* | pela *solidez* e segurança | da obra."),
      ("virada", "Direito que ninguém conhece não protege ninguém.", "*Direito* que ninguém *conhece* | não protege *ninguém.*"),
      ("acao", "Na venda de imóvel novo, entregue ao comprador o manual do proprietário, com os prazos de cada parte da obra.", "Na venda | de imóvel *novo,* | entregue ao comprador | o *manual* do proprietário, | com os *prazos* | de cada parte da obra."),
      ("desfecho", "Quem tem o papel na mão sabe o que pode cobrar.", "Quem tem o *papel* | na mão | sabe o que | pode *cobrar.*")],
   M=[("h_quatro", 1, "quatro"), ("h_lei", 1, "lei"), ("h_cair", 1, "cair"), ("h_morre", 1, "morre"), ("o_hamurabi", 2, "Hamurabi"), ("o_babilonia", 2, "Babilônia"), ("o_proteger", 2, "Proteger"), ("o_antiga", 2, "antiga"),
      ("b_brasil", 3, "Brasil"), ("b_responder", 3, "responder"), ("b_cinco", 3, "cinco"), ("b_solidez", 3, "solidez"), ("v_direito", 4, "Direito"), ("v_conhece", 4, "conhece"),
      ("a_novo", 5, "novo"), ("a_manual", 5, "manual"), ("a_prazos", 5, "prazos"), ("d_papel", 6, "papel"), ("d_cobrar", 6, "cobrar")],
   anc={"virada": "cue:v_direito", "insight": "cue:a_manual", "resolucao": "cue:d_cobrar"}, pron={}),
 "21": dict(ep="ATIVO-D1218-21", out="ATIVO_D1218_21", fn="ATIVO-D1218-21_o_condominio_chutado.md", tit="O condomínio chutado", formato="cartoon-explicativo", slot="21:00", trilha="T05",
   S=[("hook", "Quanto é o condomínio? Uns seiscentos, disse o corretor.", "Quanto é o *condomínio?* | Uns *seiscentos,* | disse o corretor."),
      ("boleto", "Na proposta, o boleto mostrou novecentos. O cliente refez a conta, e desistiu.", "Na proposta, | o *boleto* mostrou | *novecentos.* | O cliente | *refez* a conta, | e *desistiu.*"),
      ("confianca", "Não foram os trezentos. Ele não sabia mais em que número confiar.", "Não foram | os *trezentos.* | Ele não sabia mais | em que número | *confiar.*"),
      ("virada", "Um chute errado custa mais que um não sei.", "Um *chute* errado | custa mais | que um *não sei.*"),
      ("acao", "Quando não souber, diga: não sei, te respondo até as seis da tarde. E peça o último boleto ao proprietário.", "Quando não souber, | diga: *não sei,* | te *respondo* | até as *seis da tarde.* | E peça o último *boleto* | ao proprietário."),
      ("desfecho", "Prazo cumprido vale mais que resposta rápida.", "*Prazo* cumprido | vale mais | que resposta *rápida.*")],
   M=[("h_condominio", 1, "condomínio"), ("h_seiscentos", 1, "seiscentos"), ("b_boleto", 2, "boleto"), ("b_novecentos", 2, "novecentos"), ("b_refez", 2, "refez"), ("b_desistiu", 2, "desistiu"), ("t_trezentos", 3, "trezentos"), ("t_confiar", 3, "confiar"),
      ("v_chute", 4, "chute"), ("v_sei", 4, "sei"), ("a_sei", 5, "sei"), ("a_respondo", 5, "respondo"), ("a_seis", 5, "seis"), ("a_boleto", 5, "boleto"), ("d_prazo", 6, "Prazo"), ("d_rapida", 6, "rápida")],
   anc={"virada": "cue:v_chute", "insight": "cue:a_respondo", "resolucao": "cue:d_rapida"}, pron={}),
}

SFX = {"cartoon-explicativo": ["pop", "pop", "block", "impact", "pop", "click", "pop", "pop"], "planta-tecnica": ["pin", "tick", "click", "whoosh_fold", "pin", "tick", "shimmer"],
       "maquete-3d": ["pop", "pin", "tick", "whoosh_fold", "pin", "click", "shimmer"], "pictograma-cinematografico": ["swish", "pin", "hollow", "whoosh_fold", "pin", "impact", "shimmer"]}


def faz(k):
    d = EPS[k]
    L = L_auto(d["S"], d["M"])
    sons = SFX[d["formato"]]
    sfx = [fx(c, -0.05 if i % 3 == 0 else 0.0, sons[i % len(sons)], -28 + (i % 2), pitch=(i % 4) * 2 - 2) for i, (c, _, _) in enumerate(d["M"]) if i % 2 == 0]
    viradas = [c for c, _, _ in d["M"] if c.startswith("v_")]
    diag = dict(publico_situacao="corretor de imóveis", territorio="ver grade", funcao="C2 + C3", crenca_questionada="ver roteiro", hipotese="ver roteiro")
    apur = dict(fato="ver Parte A do roteiro", verificado_em="2026-11-26", fontes=[], ressalvas="ver roteiro")
    lead = {s[0]: 0.35 for s in d["S"][1:]}
    lead["cta"] = 0.3
    build(d["ep"], d["out"], "D1218", ROT + d["fn"], d["tit"], d["S"], L, sfx, prog(d["M"][1][0], viradas[0], d["M"][-1][0]), {}, diag, apur, lead,
          formato=d["formato"], grade=GRADE, slot=d["slot"], cta_curta=True, trilha=d["trilha"], ancoras=d["anc"])
    ajusta(d["ep"], pron=d["pron"])


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EPS):
        faz(a)
