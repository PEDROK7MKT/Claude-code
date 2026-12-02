#!/usr/bin/env python3
"""Correções pontuais da rodada do Search Console (02/12/2026) nas páginas que não vêm do gerador.
Idempotente.  uso: python3 fix_search_console_2026_12.py /caminho/pedrok-ads-lp"""
import json, os, re, struct, sys

ROOT = sys.argv[1]
EDIT = '2026-12-02T12:00:00-03:00'
LD = re.compile(r'(<script type="application/ld\+json">)(.*?)(</script>)', re.S)


def rw(rel, fn):
    f = os.path.join(ROOT, rel)
    s = open(f, encoding='utf-8').read()
    n = fn(s)
    if n != s:
        open(f, 'w', encoding='utf-8').write(n)
        print('ok', rel)
    else:
        print('sem mudança', rel)


def edit_ld(s, fn):
    m = LD.search(s)
    d = json.loads(m.group(2))
    fn(d)
    return s[:m.start(2)] + json.dumps(d, ensure_ascii=False) + s[m.end(2):]


def home_person():
    s = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    d = json.loads(LD.search(s).group(2))
    return next(n for n in d['@graph'] if n.get('@id', '').endswith('/#pedro'))


# 1. home: a marca "PK7" na frente do título e como nome do site; link da página de agência no rodapé
def home(s):
    s = s.replace('<title>Pedro R Gomes · PK7 | Tráfego pago em Goiânia, IA no WhatsApp e automação</title>',
                  '<title>PK7 · Pedro R Gomes | Tráfego pago em Goiânia, IA no WhatsApp e automação</title>')
    s = s.replace('content="Pedro R Gomes | PK7 – Tráfego, IA e automação de vendas"',
                  'content="PK7 · Pedro R Gomes | Tráfego pago em Goiânia, IA no WhatsApp e automação"')
    s = s.replace('og:site_name" content="PK7 · Pedro R Gomes"', 'og:site_name" content="PK7"')
    s = s.replace('content="PK7 · Pedro R Gomes" property="og:site_name"', 'content="PK7" property="og:site_name"')
    if 'href="/agencia-de-marketing-digital-goiania/" class="text-size-regular is-footer-link"' not in s:
        s = s.replace('<a href="/ia-whatsapp-goiania/" class="text-size-regular is-footer-link">IA no WhatsApp em Goiânia</a>',
                      '<a href="/ia-whatsapp-goiania/" class="text-size-regular is-footer-link">IA no WhatsApp em Goiânia</a>'
                      '<a href="/agencia-de-marketing-digital-goiania/" class="text-size-regular is-footer-link">Agência de marketing em Goiânia</a>', 1)

    def ld(d):
        for n in d['@graph']:
            if n.get('@type') == 'WebSite':
                n['name'] = 'PK7'
                n['alternateName'] = ['PK7 · Pedro R Gomes', 'PedroK Ads', 'pk7.com.br']
            if n.get('@type') == 'ProfilePage':
                n['dateModified'] = EDIT
    return edit_ld(s, ld)


rw('index.html', home)

# 2. títulos e descrições de cases, onde atendo e serviços (muita impressão, pouco clique)
NEW = {
    'cases/index.html': (
        'Cases e clientes · Máquinas de vendas que já rodam | PK7',
        'Cases de tráfego pago e IA no WhatsApp | Pedro R Gomes',
        'Cases e clientes da PK7 (Pedro R Gomes · PedroK Ads): máquinas de vendas com tráfego pago, IA no WhatsApp e automação; +40 clientes em 3 continentes.',
        'Projetos de Pedro R Gomes (PedroK Ads): tráfego pago no Meta e no Google, IA no WhatsApp e automação de vendas para +40 clientes, de Goiânia a 3 continentes. Veja o que foi feito.'),
    'atendimento/index.html': (
        'Onde atendo · Goiânia, Bahia e online em 3 continentes | PK7',
        'Onde atendo: Goiânia, Barreiras, LEM e online | Pedro R Gomes',
        None,
        'Atendimento presencial em Goiânia, Aparecida de Goiânia, Luís Eduardo Magalhães, Barreiras e Itaberaba, e online no Brasil, na América do Norte e na Europa. Tráfego pago, IA no WhatsApp e automação.'),
    'servicos/index.html': (
        'Serviços · Tráfego pago, IA no WhatsApp e automação de vendas | PK7',
        'Serviços: tráfego pago, IA no WhatsApp, automação e sites | PK7',
        'Serviços da PK7 (Pedro R Gomes): tráfego pago Meta e Google, agente de IA no WhatsApp, automação e CRM, sistemas sob medida, SEO/GEO, identidade visual e estratégia.',
        'Tráfego pago no Meta e no Google, agente de IA no WhatsApp, automação e CRM, sistemas sob medida, SEO e marca: a máquina de vendas inteira com um responsável só. Diagnóstico gratuito.'),
}
for rel, (ot, nt, od, nd) in NEW.items():
    def fix(s, ot=ot, nt=nt, od=od, nd=nd):
        s = s.replace(ot, nt)
        if od is None:  # descrição longa: troca pelo conteúdo do meta description atual
            m = re.search(r'<meta name="description" content="([^"]*)"', s)
            od = m.group(1)
        return s.replace(od, nd)
    rw(rel, fix)

# 3. /pedro-r-gomes/: a "Página de perfil" precisa da pessoa descrita na própria página
def perfil(s):
    person = home_person()

    def ld(d):
        g = d['@graph']
        if not any(n.get('@id', '').endswith('/#pedro') for n in g):
            g.append(person)
        for n in g:
            if n.get('@type') == 'ProfilePage':
                n['mainEntity'] = {'@id': person['@id']}
    return edit_ld(s, ld)


rw('pedro-r-gomes/index.html', perfil)

# 4. /favicon.ico (o Google pedia e recebia 404): ICO com os PNGs de 32 e 48 px embutidos
pngs = [open(os.path.join(ROOT, 'assets', n), 'rb').read() for n in ('favicon-32.png', 'favicon-48.png')]
sizes = [32, 48]
head = struct.pack('<HHH', 0, 1, len(pngs))
off = 6 + 16 * len(pngs)
dirs, data = b'', b''
for sz, png in zip(sizes, pngs):
    w, h = struct.unpack('>II', png[16:24])
    assert (w, h) == (sz, sz), (w, h)
    dirs += struct.pack('<BBBBHHII', sz, sz, 0, 0, 1, 32, len(png), off)
    data += png
    off += len(png)
open(os.path.join(ROOT, 'favicon.ico'), 'wb').write(head + dirs + data)
print('ok favicon.ico', len(head + dirs + data), 'bytes')
