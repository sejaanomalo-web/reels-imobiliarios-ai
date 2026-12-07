"""Lote D1222 — grade PRODUCAO/grade/2026-12-22.json (6 slots). Roteiros aprovados por delegação (24/11/2026) em
ROTEIROS/ESTEIRA/2026-12-22/, CTA curta vigente. Uso (a partir de PRODUCAO/): python3 lotes/D1222/mk_D1222.py [08|10|12|15|18|21 ...]"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from novo_episodio import build, fx  # noqa: E402

GRADE = "2026-12-22"
ROT = "ROTEIROS/ESTEIRA/2026-12-22/"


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
 "08": dict(ep="ATIVO-D1222-08", out="ATIVO_D1222_08", fn="ATIVO-D1222-08_a_casa_que_nao_existe_no_papel.md", tit="A casa que não existe no papel", formato="planta-tecnica", slot="08:00", trilha="T04",
   S=[("hook", "E se a casa que o seu cliente quer comprar não existisse no papel?", "E se a *casa* | que o seu cliente | quer *comprar* | não *existisse* | no *papel?*"),
      ("matricula", "Às vezes, o terreno está na matrícula, mas a casa construída em cima dele nunca foi averbada no cartório.", "Às vezes, | o *terreno* | está na *matrícula,* | mas a *casa* construída | em cima dele | nunca foi *averbada* | no *cartório.*"),
      ("banco", "Para o banco, vale o que está registrado. Sem a construção averbada, o financiamento pode travar, e às vezes no meio da negociação.", "Para o *banco,* | vale o que está | *registrado.* | Sem a construção *averbada,* | o *financiamento* | pode *travar,* | e às vezes | no meio | da *negociação.*"),
      ("virada", "O problema não aparece na visita. Aparece na análise do banco.", "O problema | não aparece | na *visita.* | Aparece | na *análise* | do banco."),
      ("acao", "Antes de anunciar, peça a matrícula atualizada e compare com o imóvel: a construção está averbada? A área bate com o que foi construído?", "Antes de *anunciar,* | peça a *matrícula* | *atualizada* | e *compare* | com o imóvel: | a construção | está *averbada?* | A *área* bate | com o que | foi *construído?*"),
      ("desfecho", "Casa boa é a que existe no terreno e no papel.", "Casa *boa* | é a que existe | no *terreno* | e no *papel.*")],
   M=[("h_casa", 1, "casa"), ("h_comprar", 1, "comprar"), ("h_existisse", 1, "existisse"), ("h_papel", 1, "papel"), ("m_terreno", 2, "terreno"), ("m_matricula", 2, "matrícula"), ("m_casa", 2, "casa"), ("m_averbada", 2, "averbada"), ("m_cartorio", 2, "cartório"),
      ("b_banco", 3, "banco"), ("b_registrado", 3, "registrado"), ("b_averbada", 3, "averbada"), ("b_financiamento", 3, "financiamento"), ("b_travar", 3, "travar"), ("b_negociacao", 3, "negociação"),
      ("v_visita", 4, "visita"), ("v_analise", 4, "análise"), ("a_anunciar", 5, "anunciar"), ("a_matricula", 5, "matrícula"), ("a_atualizada", 5, "atualizada"), ("a_compare", 5, "compare"), ("a_averbada", 5, "averbada"), ("a_area", 5, "área"), ("a_construido", 5, "construído"),
      ("d_boa", 6, "boa"), ("d_terreno", 6, "terreno"), ("d_papel", 6, "papel")],
   anc={"virada": "cue:v_visita", "insight": "cue:a_matricula", "resolucao": "cue:d_papel"}, pron={}),
 "10": dict(ep="ATIVO-D1222-10", out="ATIVO_D1222_10", fn="ATIVO-D1222-10_o_minimo_do_dono.md", tit="O mínimo do dono", formato="cartoon-explicativo", slot="10:00", trilha="T05",
   S=[("hook", "Qual é o mínimo que o dono aceita? Todo corretor já ouviu essa pergunta numa visita.", "Qual é o *mínimo* | que o *dono* aceita? | Todo *corretor* | já *ouviu* | essa pergunta | numa *visita.*"),
      ("preco", "Se você responde, esse número vira o preço. Ninguém oferece um real acima do mínimo.", "Se você *responde,* | esse *número* | vira o *preço.* | *Ninguém* oferece | um real *acima* | do mínimo."),
      ("confianca", "E o dono confiou esse valor a você. Contar sem autorização quebra essa confiança.", "E o dono | *confiou* esse valor | a você. | Contar | sem *autorização* | *quebra* | essa *confiança.*"),
      ("virada", "Você não precisa dizer o mínimo para manter a negociação viva.", "Você não *precisa* | dizer o mínimo | para manter | a negociação *viva.*"),
      ("acao", "Responda assim: me faça uma proposta por escrito, que eu levo agora para o proprietário.", "*Responda* assim: | me faça | uma *proposta* | por *escrito,* | que eu *levo* agora | para o *proprietário.*"),
      ("desfecho", "Quem guarda o número do dono ganha a confiança dos dois lados.", "Quem *guarda* | o número do dono | ganha a *confiança* | dos *dois lados.*")],
   M=[("h_minimo", 1, "mínimo"), ("h_dono", 1, "dono"), ("h_corretor", 1, "corretor"), ("h_ouviu", 1, "ouviu"), ("h_visita", 1, "visita"), ("p_responde", 2, "responde"), ("p_numero", 2, "número"), ("p_preco", 2, "preço"), ("p_ninguem", 2, "Ninguém"), ("p_acima", 2, "acima"),
      ("c_confiou", 3, "confiou"), ("c_autorizacao", 3, "autorização"), ("c_quebra", 3, "quebra"), ("c_confianca", 3, "confiança"), ("v_precisa", 4, "precisa"), ("v_viva", 4, "viva"),
      ("a_responda", 5, "Responda"), ("a_proposta", 5, "proposta"), ("a_escrito", 5, "escrito"), ("a_levo", 5, "levo"), ("a_proprietario", 5, "proprietário"), ("d_guarda", 6, "guarda"), ("d_confianca", 6, "confiança"), ("d_lados", 6, "lados")],
   anc={"virada": "cue:v_precisa", "insight": "cue:a_proposta", "resolucao": "cue:d_lados"}, pron={}),
 "12": dict(ep="ATIVO-D1222-12", out="ATIVO_D1222_12", fn="ATIVO-D1222-12_os_dezoito_segundos.md", tit="Os dezoito segundos", formato="pictograma-cinematografico", slot="12:00", trilha="T01",
   S=[("hook", "Em 1984, dois pesquisadores cronometraram consultas médicas. O paciente começava a falar, e era interrompido, em média, aos dezoito segundos.", "Em *1984,* | dois *pesquisadores* | *cronometraram* | consultas *médicas.* | O *paciente* | começava a *falar,* | e era *interrompido,* | em média, | aos *dezoito segundos.*"),
      ("fala", "Na maioria das consultas, o paciente nem chegou a terminar a primeira fala.", "Na *maioria* | das consultas, | o paciente | nem chegou | a *terminar* | a primeira *fala.*"),
      ("alerta", "E os próprios autores alertam: quem é interrompido cedo pode deixar de contar justamente o que importava.", "E os próprios *autores* | *alertam:* | quem é interrompido *cedo* | pode deixar | de *contar* | justamente | o que *importava.*"),
      ("virada", "Na primeira conversa com o cliente, acontece a mesma coisa.", "Na *primeira conversa* | com o *cliente,* | acontece | a *mesma* coisa."),
      ("acao", "Ele começa a contar o que procura, e a gente já pula para o imóvel. Deixe terminar. E antes de responder, pergunte: tem mais alguma coisa?", "Ele começa a *contar* | o que *procura,* | e a gente já *pula* | para o imóvel. | Deixe *terminar.* | E antes de responder, | *pergunte:* | tem *mais* | alguma *coisa?*"),
      ("desfecho", "Às vezes, o detalhe que decide a compra vem no fim da fala.", "Às vezes, | o *detalhe* | que *decide* a compra | vem no *fim* | da fala.")],
   M=[("h_1984", 1, "1984"), ("h_pesquisadores", 1, "pesquisadores"), ("h_cronometraram", 1, "cronometraram"), ("h_paciente", 1, "paciente"), ("h_falar", 1, "falar"), ("h_interrompido", 1, "interrompido"), ("h_dezoito", 1, "dezoito"),
      ("f_maioria", 2, "maioria"), ("f_terminar", 2, "terminar"), ("f_fala", 2, "fala"), ("l_autores", 3, "autores"), ("l_cedo", 3, "cedo"), ("l_contar", 3, "contar"), ("l_importava", 3, "importava"),
      ("v_primeira", 4, "primeira"), ("v_cliente", 4, "cliente"), ("v_mesma", 4, "mesma"), ("a_contar", 5, "contar"), ("a_procura", 5, "procura"), ("a_pula", 5, "pula"), ("a_terminar", 5, "terminar"), ("a_pergunte", 5, "pergunte"), ("a_coisa", 5, "coisa"),
      ("d_detalhe", 6, "detalhe"), ("d_decide", 6, "decide"), ("d_fim", 6, "fim")],
   anc={"virada": "cue:v_primeira", "insight": "cue:a_terminar", "resolucao": "cue:d_fim"}, pron={"1984": "mil novecentos e oitenta e quatro"}),
 "15": dict(ep="ATIVO-D1222-15", out="ATIVO_D1222_15", fn="ATIVO-D1222-15_a_nota_na_calcada.md", tit="A nota na calçada", formato="maquete-3d", slot="15:00", trilha="T03",
   S=[("hook", "Depois da quarta visita do dia, o cliente já não lembra qual era a casa da cozinha grande.", "Depois da *quarta* visita | do dia, | o cliente | já não *lembra* | qual era a casa | da *cozinha grande.*"),
      ("memoria", "As casas se misturam na memória. À noite, ele compara lembranças borradas.", "As casas | se *misturam* | na *memória.* | À *noite,* | ele compara | lembranças *borradas.*"),
      ("ritual", "Então crie um ritual: na calçada, logo ao sair de cada imóvel, peça uma nota de zero a dez.", "Então crie | um *ritual:* | na *calçada,* | logo ao *sair* | de cada imóvel, | peça uma *nota* | de *zero a dez.*"),
      ("virada", "A nota sozinha não basta. Peça o motivo.", "A nota *sozinha* | não *basta.* | Peça o *motivo.*"),
      ("acao", "Sete, porque a sala é escura. Nove, por causa do quintal. Anote os dois, ali mesmo.", "*Sete,* | porque a sala | é *escura.* | *Nove,* | por causa | do *quintal.* | *Anote* os dois, | ali *mesmo.*"),
      ("desfecho", "No fim do dia, a melhor casa já está escrita, e com o motivo.", "No fim do dia, | a *melhor* casa | já está *escrita,* | e com o *motivo.*")],
   M=[("h_quarta", 1, "quarta"), ("h_lembra", 1, "lembra"), ("h_cozinha", 1, "cozinha"), ("m_misturam", 2, "misturam"), ("m_memoria", 2, "memória"), ("m_noite", 2, "noite"), ("m_borradas", 2, "borradas"),
      ("r_ritual", 3, "ritual"), ("r_calcada", 3, "calçada"), ("r_sair", 3, "sair"), ("r_nota", 3, "nota"), ("r_zero", 3, "zero"), ("v_sozinha", 4, "sozinha"), ("v_basta", 4, "basta"), ("v_motivo", 4, "motivo"),
      ("a_sete", 5, "Sete"), ("a_escura", 5, "escura"), ("a_nove", 5, "Nove"), ("a_quintal", 5, "quintal"), ("a_anote", 5, "Anote"), ("a_mesmo", 5, "mesmo"), ("d_melhor", 6, "melhor"), ("d_escrita", 6, "escrita"), ("d_motivo", 6, "motivo")],
   anc={"virada": "cue:v_motivo", "insight": "cue:r_ritual", "resolucao": "cue:d_motivo"}, pron={}),
 "18": dict(ep="ATIVO-D1222-18", out="ATIVO_D1222_18", fn="ATIVO-D1222-18_o_anuncio_de_pompeia.md", tit="O anúncio de Pompeia", formato="planta-tecnica", slot="18:00", trilha="T02",
   S=[("hook", "Num muro de Pompeia, há quase dois mil anos, alguém pintou um anúncio de aluguel.", "Num *muro* | de *Pompeia,* | há quase *dois mil anos,* | alguém *pintou* | um *anúncio* | de *aluguel.*"),
      ("oque", "Ele dizia o que estava disponível: lojas com sobreloja, apartamentos de alto padrão e uma casa.", "Ele dizia | *o que* estava | *disponível:* | *lojas* | com sobreloja, | *apartamentos* | de alto padrão | e uma *casa.*"),
      ("quem", "Dizia com quem falar: um homem chamado Primus. E dizia quando: a partir de primeiro de julho.", "Dizia | com *quem* falar: | um homem chamado | *Primus.* | E dizia *quando:* | a partir | de *primeiro de julho.*"),
      ("virada", "Tem anúncio de hoje que esquece justamente o quando.", "Tem anúncio | de *hoje* | que *esquece* | justamente | o *quando.*"),
      ("acao", "Coloque a data de disponibilidade: livre a partir de tal dia. O cliente que precisa se mudar naquele mês sabe na hora se o imóvel serve.", "Coloque a *data* | de *disponibilidade:* | *livre* a partir | de tal dia. | O cliente | que precisa se *mudar* | naquele *mês* | sabe na *hora* | se o imóvel *serve.*"),
      ("desfecho", "Há quase dois mil anos, o anúncio já dizia o quê, com quem e quando.", "Há quase | dois mil anos, | o anúncio já dizia | *o quê,* | com *quem* | e *quando.*")],
   M=[("h_muro", 1, "muro"), ("h_pompeia", 1, "Pompeia"), ("h_dois", 1, "dois"), ("h_pintou", 1, "pintou"), ("h_anuncio", 1, "anúncio"), ("h_aluguel", 1, "aluguel"),
      ("o_disponivel", 2, "disponível"), ("o_lojas", 2, "lojas"), ("o_apartamentos", 2, "apartamentos"), ("o_casa", 2, "casa"), ("q_quem", 3, "quem"), ("q_primus", 3, "Primus"), ("q_quando", 3, "quando"), ("q_julho", 3, "julho"),
      ("v_hoje", 4, "hoje"), ("v_esquece", 4, "esquece"), ("v_quando", 4, "quando"), ("a_data", 5, "data"), ("a_disponibilidade", 5, "disponibilidade"), ("a_livre", 5, "livre"), ("a_mudar", 5, "mudar"), ("a_mes", 5, "mês"), ("a_serve", 5, "serve"),
      ("d_que", 6, "quê"), ("d_quem", 6, "quem"), ("d_quando", 6, "quando")],
   anc={"virada": "cue:v_esquece", "insight": "cue:a_data", "resolucao": "cue:d_quando"}, pron={"Primus": "Prímus"}),
 "21": dict(ep="ATIVO-D1222-21", out="ATIVO_D1222_21", fn="ATIVO-D1222-21_choveu_no_dia_da_visita.md", tit="Choveu no dia da visita", formato="cartoon-explicativo", slot="21:00", trilha="T01",
   S=[("hook", "Choveu no dia da visita. O primeiro impulso é remarcar.", "*Choveu* | no dia da *visita.* | O primeiro *impulso* | é *remarcar.*"),
      ("teste", "Não remarque. A chuva é o melhor teste que o imóvel pode ter.", "Não *remarque.* | A *chuva* | é o *melhor teste* | que o imóvel | pode ter."),
      ("sinais", "Ela mostra a goteira no teto, a mancha de infiltração na parede, o ralo que não dá conta, e a rua que alaga na esquina.", "Ela *mostra* | a *goteira* no teto, | a mancha de *infiltração* | na parede, | o *ralo* | que não dá conta, | e a *rua* que *alaga* | na esquina."),
      ("virada", "No sol, o cliente vê o imóvel bonito. Na chuva, ele vê o imóvel de verdade.", "No *sol,* | o cliente vê | o imóvel *bonito.* | Na *chuva,* | ele vê o imóvel | de *verdade.*"),
      ("acao", "Avise o cliente: vamos aproveitar a chuva. E na visita, olhe com ele o teto, os cantos das paredes, os ralos e a calçada.", "*Avise* o cliente: | vamos *aproveitar* | a chuva. | E na visita, | olhe com ele | o *teto,* | os *cantos* das paredes, | os *ralos* | e a *calçada.*"),
      ("desfecho", "Quem visitou na chuva não leva susto no primeiro temporal.", "Quem visitou | na *chuva* | não leva *susto* | no primeiro *temporal.*")],
   M=[("h_choveu", 1, "Choveu"), ("h_visita", 1, "visita"), ("h_impulso", 1, "impulso"), ("h_remarcar", 1, "remarcar"), ("t_remarque", 2, "remarque"), ("t_chuva", 2, "chuva"), ("t_teste", 2, "teste"),
      ("s_mostra", 3, "mostra"), ("s_goteira", 3, "goteira"), ("s_infiltracao", 3, "infiltração"), ("s_ralo", 3, "ralo"), ("s_rua", 3, "rua"), ("s_alaga", 3, "alaga"),
      ("v_sol", 4, "sol"), ("v_bonito", 4, "bonito"), ("v_chuva", 4, "chuva"), ("v_verdade", 4, "verdade"), ("a_avise", 5, "Avise"), ("a_aproveitar", 5, "aproveitar"), ("a_teto", 5, "teto"), ("a_cantos", 5, "cantos"), ("a_ralos", 5, "ralos"), ("a_calcada", 5, "calçada"),
      ("d_chuva", 6, "chuva"), ("d_susto", 6, "susto"), ("d_temporal", 6, "temporal")],
   anc={"virada": "cue:v_sol", "insight": "cue:a_avise", "resolucao": "cue:d_temporal"}, pron={}),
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
    build(d["ep"], d["out"], "D1222", ROT + d["fn"], d["tit"], d["S"], L, sfx, prog(d["M"][1][0], viradas[0], d["M"][-1][0]), {}, diag, apur, lead,
          formato=d["formato"], grade=GRADE, slot=d["slot"], cta_curta=True, trilha=d["trilha"], ancoras=d["anc"])
    ajusta(d["ep"], pron=d["pron"])


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EPS):
        faz(a)
