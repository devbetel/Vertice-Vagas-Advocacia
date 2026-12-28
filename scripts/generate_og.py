#!/usr/bin/env python3
"""Gera public/og-vertice-vargas.jpg (1200x630) com Playwright + Chromium.

A imagem é tipográfica (sem banco de imagens): fundo tinta, grão sutil, o "§"
gigante em contorno de latão e a frase do hero em Instrument Serif.
Requer: pip install playwright && playwright install chromium (rede para o Google Fonts).
"""

from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-vertice-vargas.jpg"

HTML = """<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300..600&family=JetBrains+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 1200px; height: 630px; overflow: hidden; }
      body {
        position: relative;
        background: #0c0d0b;
        color: #f1ebdd;
        font-family: 'Inter Tight', system-ui, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .top-line {
        position: absolute; inset: 0 0 auto 0; height: 2px;
        background: linear-gradient(90deg, #c69c5f 0 64%, rgba(198, 156, 95, 0.16) 64% 100%);
      }
      .grain {
        position: absolute; inset: 0; opacity: 0.06; pointer-events: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        background-size: 180px 180px;
      }
      .mark {
        position: absolute; right: -28px; top: 52%; transform: translateY(-50%);
        font-family: 'Instrument Serif', Georgia, serif; font-size: 560px; line-height: 0.78;
        color: transparent; -webkit-text-stroke: 1.5px rgba(198, 156, 95, 0.34);
        user-select: none;
      }
      .frame {
        position: relative; z-index: 2; height: 100%;
        display: flex; flex-direction: column; justify-content: space-between;
        padding: 52px 72px 50px;
      }
      .brand { display: flex; align-items: baseline; gap: 14px; }
      .brand-name {
        font-family: 'Instrument Serif', Georgia, serif; font-size: 40px; line-height: 1;
        letter-spacing: -0.02em; color: #f1ebdd;
      }
      .brand-name em { color: #c69c5f; font-style: italic; }
      .brand-sub {
        font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 500;
        letter-spacing: 0.26em; text-transform: uppercase; color: #c69c5f;
      }
      .seal {
        font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 500;
        letter-spacing: 0.2em; text-transform: uppercase; color: #c69c5f;
        border: 1px solid rgba(198, 156, 95, 0.4); padding: 9px 14px;
        display: inline-flex; align-items: center; gap: 10px;
      }
      .seal i { width: 6px; height: 6px; border-radius: 99px; background: #c69c5f; display: inline-block; }
      .top { display: flex; align-items: center; justify-content: space-between; }
      .eyebrow {
        display: flex; align-items: center; gap: 14px;
        font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 500;
        letter-spacing: 0.2em; text-transform: uppercase; color: #c69c5f;
        margin-bottom: 26px;
      }
      .eyebrow i { width: 34px; height: 1px; background: rgba(198, 156, 95, 0.65); display: inline-block; }
      h1 {
        font-family: 'Instrument Serif', Georgia, serif; font-weight: 400;
        font-size: 96px; line-height: 0.97; letter-spacing: -0.02em; color: #f1ebdd;
      }
      h1 .second { display: block; font-style: italic; color: rgba(241, 235, 221, 0.72); padding-right: 0.06em; }
      .bottom {
        display: flex; align-items: flex-end; justify-content: space-between; gap: 40px;
        border-top: 1px solid rgba(198, 156, 95, 0.2); padding-top: 20px;
      }
      .bottom .mono {
        font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 500;
        letter-spacing: 0.16em; text-transform: uppercase; color: rgba(241, 235, 221, 0.66);
      }
      .bottom .mono b { color: #c69c5f; font-weight: 500; }
      .bottom .note {
        max-width: 470px; text-align: right; font-size: 15px; line-height: 1.5;
        color: rgba(241, 235, 221, 0.62);
      }
    </style>
  </head>
  <body>
    <div class="top-line"></div>
    <div class="mark">§</div>
    <div class="grain"></div>

    <div class="frame">
      <div class="top">
        <div class="brand">
          <span class="brand-name">Vértice <em>&amp;</em> Vargas</span>
          <span class="brand-sub">Advocacia</span>
        </div>
        <span class="seal"><i></i>Projeto conceitual</span>
      </div>

      <div class="hero-copy">
        <p class="eyebrow"><i></i>Direito empresarial e contratos · São Paulo</p>
        <h1>
          Decisões que não esperam,
          <span class="second">contratos que sustentam.</span>
        </h1>
      </div>

      <div class="bottom">
        <span class="mono"><b>OAB/SP 000.000</b> (fictício) · São Paulo</span>
        <p class="note">
          Projeto conceitual para fins de portfólio. Marca, pessoas e dados são fictícios.
        </p>
      </div>
    </div>
  </body>
</html>
"""


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--force-color-profile=srgb"])
        page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        page.set_content(HTML, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.wait_for_function(
            "() => ['Instrument Serif', 'Inter Tight', 'JetBrains Mono'].every(name => [...document.fonts].some(f => f.family.replace(/['\"]/g, '') === name && f.status === 'loaded'))",
            timeout=15000,
        )
        page.wait_for_timeout(600)
        metrics = page.evaluate(
            """() => ({
                fonts: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/['"]/g, '')))],
                h1: (() => { const r = document.querySelector('h1').getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })(),
                scrollW: document.documentElement.scrollWidth,
            })"""
        )
        print("og:", metrics)
        page.screenshot(path=str(OUT), type="jpeg", quality=90)
        browser.close()
    print(f"OK -> {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
