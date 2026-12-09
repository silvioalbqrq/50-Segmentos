# Reforma Tributária Setorial — 50+ Segmentos

Site estático com o conteúdo completo do e-book *Reforma Tributária Setorial* (Bruno Viana Macedo / Academia Elite Fiscal), baseado na **LC 214/2025** e **LC 227/2026**.

## Paleta e tipografia

- Fundo verde-escuro (`#0a1f14`)
- Destaque dourado (`#d4a84b`)
- Títulos: Cormorant Garamond
- Texto: Inter

## Publicar no GitHub Pages

1. Faça push deste conteúdo para `silvioalbqrq/50-Segmentos`
2. Settings → Pages → branch `main` / root
3. Site: https://silvioalbqrq.github.io/50-Segmentos/

## Sem bloqueios

O site **não** bloqueia clique direito, atalhos do navegador (F12/Ctrl+U) nem seleção de texto — conteúdo copiável e inspecionável normalmente (o antigo `js/protect.js` foi removido). Cada setor tem a página-resumo (`setor-XX.html`, destino dos cards) e o capítulo completo (`setor_XX.html`, linkado a partir do resumo).

## Testes

```bash
node --test test/            # catálogo de setores, links resumo→completo, ausência de protect.js
python scripts/test_dados.py # estrutural (skip/labels/aria, defer, versão única, manifest)
```

## Aviso

Material educativo. Não substitui consultoria profissional nem a legislação oficial.
