# -*- coding: utf-8 -*-
"""Build the review version of the Alvaro Comin interview (questions rewritten to fit his answers).

Usage: python build_revisao.py <output.docx>
Answers are read from the .docx he sent; only the corrections listed in CORRECOES are applied,
each one asserted to occur exactly once. Also writes a Markdown copy next to the output.
Never overwrites an existing file.
"""
import os
import re
import sys
import zipfile
from docx import Document
from docx.shared import Pt, Cm, Inches, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

HERE = os.path.dirname(os.path.abspath(__file__))
LOGO = os.path.join(HERE, "..", "..", "..", "..", "crocodrila-bastidores",
                    "arquivos para formulário de entrevista", "logo-crocodrila.png")
RESPOSTAS = os.path.join(HERE, "Crocodrila - O outro lado da tela - Respostas de Alvaro Comin.docx")
OUT = sys.argv[1]
OUT_MD = os.path.splitext(OUT)[0] + ".md"

NAVY = RGBColor(0x17, 0x2A, 0x43)
SLATE = RGBColor(0x5A, 0x68, 0x7C)
TERRA = RGBColor(0xC0, 0x55, 0x2E)
RULE = "D8DEE6"
TEXT = RGBColor(0x1E, 0x1E, 0x1E)


# ---------- helpers (same layout as the series' forms) ----------
def set_font(run, name, size, bold=False, italic=False, color=None, spacing_pt=None):
    run.font.name = name
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.append(rfonts)
    for k in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        rfonts.set(qn(k), name)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.italic = italic
    if color is not None:
        run.font.color.rgb = color
    if spacing_pt is not None:
        sp = OxmlElement("w:spacing")
        sp.set(qn("w:val"), str(int(spacing_pt * 20)))
        rpr.append(sp)


def spacing(p, before=0, after=0, line=None):
    pf = p.paragraph_format
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    if line:
        pf.line_spacing = line


def keep(p, with_next=True, together=True):
    p.paragraph_format.keep_with_next = with_next
    p.paragraph_format.keep_together = together


def bottom_border(p, size_eighths, color):
    ppr = p._element.get_or_add_pPr()
    pbdr = OxmlElement("w:pBdr")
    b = OxmlElement("w:bottom")
    b.set(qn("w:val"), "single")
    b.set(qn("w:sz"), str(size_eighths))
    b.set(qn("w:space"), "1")
    b.set(qn("w:color"), color)
    pbdr.append(b)
    ppr.append(pbdr)


def rule(doc, size_eighths, color, before, after):
    p = doc.add_paragraph()
    spacing(p, before, after)
    set_font(p.add_run(""), "Calibri", 2)
    bottom_border(p, size_eighths, color)
    return p


def add_rich(p, text, name, size, color, base_italic=False):
    """Text with *italic* segments marked by asterisks."""
    for i, part in enumerate(text.split("*")):
        if part:
            set_font(p.add_run(part), name, size, italic=(base_italic or i % 2 == 1), color=color)


def field(run, instr):
    f1 = OxmlElement("w:fldChar")
    f1.set(qn("w:fldCharType"), "begin")
    it = OxmlElement("w:instrText")
    it.set(qn("xml:space"), "preserve")
    it.text = instr
    f2 = OxmlElement("w:fldChar")
    f2.set(qn("w:fldCharType"), "separate")
    t = OxmlElement("w:t")
    t.text = "1"
    f3 = OxmlElement("w:fldChar")
    f3.set(qn("w:fldCharType"), "end")
    for el in (f1, it, f2, t, f3):
        run._element.append(el)


# ---------- answers, read from his file ----------
def paragraphs_of(path):
    xml = zipfile.ZipFile(path).read("word/document.xml").decode("utf-8")
    out = []
    for p in re.findall(r"<w:p[ >].*?</w:p>", xml, re.S):
        t = "".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", p))
        t = t.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")
        if t.strip():
            out.append(re.sub(r" {2,}", " ", t).strip())
    return out


PARAS = paragraphs_of(RESPOSTAS)


def answer_after(question_start, skip_prefix=None):
    """Paragraphs between the 'Resposta' marker following a question and the next question."""
    qi = next(i for i, t in enumerate(PARAS) if re.sub(r"^\d+\.\s*", "", t).startswith(question_start))
    assert PARAS[qi + 1] == "Resposta", PARAS[qi + 1]
    ans = []
    for t in PARAS[qi + 2:]:
        if re.match(r"^\d+\.\s", t) or t == "Resposta":
            break
        if skip_prefix and t.startswith(skip_prefix):
            continue
        ans.append(t)
    assert ans, question_start
    return ans


ORIG = {
    1: answer_after("A sociologia veio pela História"),
    2: answer_after("Em 2020, um texto seu"),
    3: answer_after("Em 2020 nasceu", skip_prefix="[Obs:"),  # the note became part of question 3
    4: answer_after("Na leitura dominante"),
    5: answer_after("Em 2011, com Rogério Barbosa"),
}

# Typing and agreement only; content untouched. (answer, old, new)
CORRECOES = [
    (1, "baixos e mantém regimes", "baixos e mantêm regimes"),
    (2, "isto é do impacto", "isto é, do impacto"),
    (2, "e pessimista (armagedon à vista)", "e pessimistas (Armagedom à vista)"),
    (4, "dos norte-americanos conviveu, proveitosamente", "dos norte-americanos conviveram, proveitosamente"),
    (4, "ricas também tem o seu quinhão", "ricas também têm o seu quinhão"),
    (4, "intrinsicamente", "intrinsecamente"),
    (4, "homogêneo, por que há modelos", "homogêneo, porque há modelos"),
    (4, "tão grande que diluem os efeitos", "tão grande que dilui os efeitos"),
    (5, "muitos novas profissões e empregos venham ser criados", "muitas novas profissões e empregos venham a ser criados"),
    (5, "largada no mar, por que o perfil", "largada no mar, porque o perfil"),
    # Autor et al. (QJE, 2024): ~6 in 10 current US jobs did not exist in 1940 (not 50-60 years ago)
    (5, "não existiam há 50 ou 60 anos atrás", "não existiam em 1940"),
]

RESP = {k: list(v) for k, v in ORIG.items()}
for n, old, new in CORRECOES:
    hits = [i for i, t in enumerate(RESP[n]) if old in t]
    assert len(hits) == 1 and RESP[n][hits[0]].count(old) == 1, (n, old)
    RESP[n][hits[0]] = RESP[n][hits[0]].replace(old, new)

# ---------- content ----------
NOME = "Alvaro Comin"
TITULO = "É impossível regular o que não se conhece"
OLHO = ("Sociólogo, professor da USP e ex-presidente do Cebrap, estuda há mais de três décadas o "
        "mercado de trabalho brasileiro e, agora, o que a inteligência artificial faz com ele. Sobre "
        "aplicativos, segredos de plataforma e as carreiras que a automação alcança primeiro.")

INTRO1 = ("A carreira de Alvaro Comin se confunde com a do Cebrap, o Centro Brasileiro de Análise e "
          "Planejamento, onde entrou no fim dos anos 1980 e foi diretor científico (2000-2005), "
          "presidente (2005-2008) e editor da revista *Novos Estudos*. É professor do Departamento de "
          "Sociologia da Universidade de São Paulo desde 1999, com pós-doutorado no Institute for "
          "Employment Research da Universidade de Warwick (2010), e foi consultor da Organização "
          "Internacional do Trabalho (OIT) e da Comissão Econômica para a América Latina e o Caribe "
          "(CEPAL). Pensou o centro de São Paulo em *Caminhos para o Centro* (2004) e mapeou a economia "
          "da cidade no atlas *Metamorfoses Paulistanas* (2012). Escreveu sobre desenvolvimento e "
          "desigualdade no Brasil entre 1960 e 2010, sobre a passagem dos jovens da escola para o "
          "trabalho e sobre a inserção de migrantes venezuelanos em Manaus. Em 2024, coorganizou "
          "*Inteligência Artificial: Democracia e Impactos Sociais*. Sete anos antes, tinha dado a um "
          "ensaio sobre a crise brasileira um título que bem poderia estar na porta da Toca, de onde "
          "escrevemos sobre IA e trabalho: *O futuro não é mais o que costumava ser*.")

INTRO2 = ("Ele mesmo diz dever a sua formação intelectual “muito mais ao Cebrap do que à "
          "universidade”, e atribui à sorte de ter convivido ali com os melhores intelectuais do país. "
          "Dessa escola, a de pensar o Brasil em grupo e com pesquisa empírica, vem o tom com que chega "
          "à inteligência artificial. Onde muitos anunciam o fim do emprego, ele vê uma onda que não "
          "necessariamente elimina postos em massa, mas muda a sua natureza. Conversamos sobre o que os "
          "aplicativos fazem com o trabalho informal, sobre o segredo que protege as plataformas da "
          "regulação e sobre as carreiras que a automação alcança primeiro.")

INSTRUCAO = ("Versão para revisão. As perguntas foram reescritas para acompanhar as respostas, que "
             "seguem como foram enviadas, com pequenas correções de digitação e concordância. "
             "Fique à vontade para alterar o que quiser, nas perguntas ou nas respostas.")

PERGUNTAS = [
    # 1 <- answer 1: formal work did not vanish; platforms capture the informal; law alone won't do
    ("A sociologia veio pela História, e o trabalho, pelo sindicalismo: o primeiro livro, *Paulínia: "
     "petróleo e política* (1990), saiu pelo Cebrap e pelo sindicato dos petroleiros; o doutorado, com "
     "Francisco de Oliveira, mapeou a estrutura ocupacional paulistana. Eram trabalhadores com "
     "sindicato, patrão e carteira. Hoje, a imagem que domina o debate é a do entregador e do motorista "
     "geridos por aplicativo, como se tivessem vindo tomar o lugar daquele trabalhador. O aplicativo "
     "está substituindo o emprego formal no Brasil? E basta uma lei para enquadrá-lo?"),
    # 2 <- answer 2: still no data; elementary uses; China; Uber robotaxi x mototáxi
    ("Em 2020, um texto seu com o sociólogo Glauco Arbix advertia que os Estados Unidos não servem de "
     "parâmetro para o Brasil, onde as novas tecnologias chegam mais devagar e mais desiguais, e que "
     "faltavam dados confiáveis, colhidos como se automação e inteligência artificial fossem a mesma "
     "coisa. Em 2023, na era do ChatGPT, veio a lista dos mais expostos no Brasil, de arquivistas e "
     "caixas a analistas de crédito e desenhistas. Hoje a IA generativa está na sala de aula e no "
     "celular de quem trabalha por aplicativo. O que já se sabe sobre esse uso no Brasil, e o que mudou "
     "na distância em relação ao parâmetro americano?"),
    # 3 <- answer 3, with his correction (C4AI ended; CCDEP since 2024): secrecy, transparency first
    ("No Centro de Inteligência Artificial da USP (C4AI), convênio entre a USP, a Fundação de Amparo à "
     "Pesquisa do Estado de São Paulo (FAPESP) e a IBM, hoje encerrado, orientou estudos sobre "
     "plataformas de trabalho. Em 2024, ajudou a criar o Centro de Ciências de Dados e Estatísticas "
     "Públicas (CCDEP), sediado na Fundação SEADE, onde acompanha a procura por habilidades ligadas à "
     "IA pela raspagem de anúncios de emprego. Dos grandes marketplaces, porém, como disse na "
     "Assembleia Legislativa de São Paulo (Alesp) em 2023, “a gente só sabe o que elas querem que a "
     "gente saiba delas”. Por onde começa a regulação de um negócio que faz do segredo a sua "
     "matéria-prima?"),
    # 4 <- answer 4: precarious compared to what (Standing, welfare à brasileira, the supermarket job)
    ("Na leitura dominante, plataforma é sinônimo de precarização: é a uberização, como a designou a "
     "socióloga Ludmila Abílio, de cuja banca de mestrado participou em 2005. Na aula da Alesp, porém, "
     "o tom foi outro: é preciso olhar caso a caso, porque “não há uma verdade única sobre essas "
     "coisas”. Em 2025, na *Tempo Social*, revista da USP, falou de um bem-estar “à brasileira”. "
     "Quando se diz que o entregador de aplicativo vive em condições precárias, qual é o padrão que "
     "está servindo de régua?"),
    # 5 <- answer 8 (unchanged question)
    ("Em 2011, com Rogério Barbosa, questionou a própria ideia de “transição escola-trabalho” no "
     "Brasil, em *Trabalhar para estudar*; em 2023, no Nexo, voltou à vida nada fácil dos jovens entre "
     "a escola e o emprego. A inteligência artificial muda a porta de entrada: as tarefas de iniciante, "
     "que eram a escola prática das profissões, são as primeiras a ser automatizadas, e quem chega não "
     "encontra onde aprender a trabalhar com os sistemas que depois vão cobrar dele essa competência. "
     "O que resta ao recém-formado quando o degrau de baixo da carreira é justamente o que a máquina "
     "ocupou primeiro?"),
]

for q in PERGUNTAS + [OLHO, INTRO1, INTRO2]:
    assert '"' not in q and " você" not in q.lower(), q[:60]

# ---------- build ----------
if os.path.exists(OUT) or os.path.exists(OUT_MD):
    raise SystemExit(f"Arquivo já existe; escolha outro nome de saída: {OUT}")
if not os.path.exists(LOGO):
    raise SystemExit("logo-crocodrila.png não encontrado")

doc = Document()
sec = doc.sections[0]
sec.page_width = Cm(21.0)
sec.page_height = Cm(29.7)
for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
    setattr(sec, side, Cm(2.54))

st = doc.styles["Normal"]
st.font.name = "Georgia"
st.font.size = Pt(11)
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Georgia")

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
spacing(p, 0, 4)
p.add_run().add_picture(LOGO, width=Inches(2.5), height=Inches(0.885))
rule(doc, 4, RULE, before=4, after=10)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
spacing(p, 0, 3)
set_font(p.add_run("O OUTRO LADO DA TELA · ENTREVISTA"), "Calibri", 9, bold=True, color=SLATE, spacing_pt=2.5)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
spacing(p, 0, 3)
set_font(p.add_run(TITULO), "Georgia", 22, bold=True, color=NAVY)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
spacing(p, 0, 10)
set_font(p.add_run(f"Uma conversa com {NOME}"), "Georgia", 13, color=SLATE)

p = doc.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
spacing(p, 0, 8)
p.paragraph_format.left_indent = Cm(1.27)
p.paragraph_format.right_indent = Cm(1.27)
add_rich(p, OLHO, "Calibri", 10.5, SLATE, base_italic=True)
rule(doc, 4, RULE, before=2, after=10)

for txt in (INTRO1, INTRO2):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    spacing(p, 0, 8, 1.15)
    keep(p, with_next=False, together=True)
    add_rich(p, txt, "Georgia", 11, NAVY)

keep(rule(doc, 6, "172A43", before=6, after=8))
# (no instruction line: its text goes in the e-mail body)

for i, q in enumerate(PERGUNTAS, 1):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    spacing(p, 6, 5, 1.15)
    keep(p)
    set_font(p.add_run(f"{i}.  "), "Georgia", 12, bold=True, color=TERRA)
    add_rich(p, q, "Georgia", 12, TEXT)
    p = doc.add_paragraph()
    spacing(p, 2, 3)
    keep(p)
    set_font(p.add_run("Resposta"), "Calibri", 9.5, italic=True, color=SLATE)
    for txt in RESP[i]:
        b = doc.add_paragraph()
        b.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        spacing(b, 0, 6, 1.15)
        set_font(b.add_run(txt), "Georgia", 11, color=TEXT)
    if i < len(PERGUNTAS):
        keep(rule(doc, 4, RULE, before=4, after=6))

fp = sec.footer.paragraphs[0]
fp.text = ""
ppr = fp._element.get_or_add_pPr()
tabs = OxmlElement("w:tabs")
ppr.append(tabs)
t = OxmlElement("w:tab")
t.set(qn("w:val"), "right")
t.set(qn("w:pos"), str(int((21.0 - 2 * 2.54) / 2.54 * 1440)))
tabs.append(t)
set_font(fp.add_run("Condenados à Atualização em IA  ·  O Outro Lado da Tela\tpág. "), "Calibri", 8, color=SLATE)
r = fp.add_run()
set_font(r, "Calibri", 8, color=SLATE)
field(r, "PAGE")

doc.save(OUT)
print("OK", OUT)

with open(OUT_MD, "x", encoding="utf-8") as f:
    f.write(f"# {TITULO}\n\nUma conversa com {NOME}\n\n*{OLHO}*\n\n{INTRO1}\n\n{INTRO2}\n\n---\n\n")
    for i, q in enumerate(PERGUNTAS, 1):
        f.write(f"**{i}. {q}**\n\n" + "\n\n".join(RESP[i]) + "\n\n")
    f.write("---\n\n## Correções aplicadas às respostas\n\n")
    for n, old, new in CORRECOES:
        f.write(f"- Resposta {n}: “{old}” → “{new}”\n")
print("OK", OUT_MD)
