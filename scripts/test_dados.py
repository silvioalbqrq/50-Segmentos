# -*- coding: utf-8 -*-
"""Regressao estrutural do 50-Segmentos (sem protect.js, links completos, versao unica)."""
import json, os, re, sys, glob
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
falhas = []
def checar(c, m):
    print(("  ok  " if c else "  FALHA  ") + m)
    if not c: falhas.append(m)
def ler(p): return open(os.path.join(REPO, p), encoding="utf-8").read()
html = ler("index.html"); app = ler("js/app.js"); sw = ler("sw.js")
checar("protect.js" not in "".join(ler(p) for p in glob.glob(os.path.join(REPO, "**/*.html"), recursive=True)), "nenhuma pagina carrega protect.js")
checar(not os.path.exists(os.path.join(REPO, "js/protect.js")), "js/protect.js removido")
checar('class="skip" href="#conteudo"' in html and 'id="conteudo" tabindex="-1"' in html, "skip link -> main focavel")
checar('for="searchInput"' in html, "busca com <label>")
checar(html.count('aria-pressed=') >= 6, "filtros com aria-pressed inicial")
checar("addEventListener" in app and "semAcento" in app, "listeners + busca sem acento no app.js")
checar("https://fonts.googleapis.com" not in html, "sem Google Fonts (fontes locais)")
checar(os.path.isfile(os.path.join(REPO, "assets/fonts/cormorant-garamond-var.woff2")), "Cormorant local existe")
versoes = set(re.findall(r'(?:style\.css|setores\.js|app\.js|logo\.svg|favicon\.svg)\?v=([\w.-]+)', html)) | {re.search(r'<meta name="asset-v" content="([\w.-]+)"', html).group(1)}
swv = re.search(r'const VERSION = "([\w.-]+)"', sw).group(1)
checar(len(versoes) == 1 and swv in versoes, f"versao unica nos assets ({versoes} / sw={swv})")
man = json.loads(ler("site.webmanifest"))
checar(man.get("start_url") == "./" and man.get("scope") == "./", "manifest relativo ao subcaminho")
print(f"\n{len(falhas)} falha(s)." if falhas else "\nTudo certo.")
sys.exit(1 if falhas else 0)
