"""Genera gli snippet del grimorio e inserisce la sezione nei template PDP."""
import csv
from html import escape
import json
from pathlib import Path
import re

from PIL import Image
import pyphen

ROOT = Path(__file__).resolve().parents[1]
SHARED = Path('/home/box/shared/benessere-zen')
MOCK = SHARED / 'approfondimenti/mockup-grimorio/libro'
GRIMOIRE = SHARED / 'grimorio'
STONE_FAMILIES = ('ametista', 'quarzo-rosa', 'selenite', 'cristallo-di-rocca',
                  'lapislazzuli', 'occhio-di-tigre', 'ossidiana', 'tormalina-nera')
LOTTO2_FAMILIES = ('amuleti', 'brucia-incensi', 'saponi', 'palo-santo',
                   'salvia-e-smudge', 'oli-e-profumi', 'candele')
BOOK_FAMILIES = (*STONE_FAMILIES, 'incensi', *LOTTO2_FAMILIES)
CATALOG_FAMILIES = (*BOOK_FAMILIES, 'carta-eritrea')
CHAPTERS = ('primo', 'secondo', 'terzo', 'quarto')
KEYS = ('origine', 'tradizione', 'uso', 'credenze')
HYPHENATOR = pyphen.Pyphen(lang='it_IT')
WORDS_AND_TAGS = re.compile(r"</?i>|[^\W\d_]+(?:[’'][^\W\d_]+)*", re.UNICODE)


def lot_figure(slug, page, alt, *, small=False):
    file = f'ill-{slug}-{page}'
    path = ROOT / 'assets' / f'libro-{file}.webp'
    if not path.is_file():
        return None
    with Image.open(path) as image:
        width, height = image.size
    return dict(file=file, alt=alt, w=width, h=height, piccola=small)


def parse_lot(text, families, *, front_alt_from_text=False):
    books = {}
    sections = re.split(r'^## (?:[2-9]|[1-9]\d+)\. (.+)$', text, flags=re.M)
    for slug, name, block in zip(families, sections[1::2], sections[2::2], strict=True):
        block = block.split('#### Fonti')[0]
        fields = dict(re.findall(
            r'^- (Titolo di copertina|Occhiello|Titolo|Sottotitolo|Testo alternativo della figura): (.+)$',
            block, re.M,
        ))
        cover = fields['Titolo di copertina'].strip('*')
        chapters = []
        for index, chapter in enumerate(re.split(r'^### Capitolo \w+ · ', block, flags=re.M)[1:]):
            label, content = chapter.split('\n', 1)
            pieces = re.split(r'^\*\*p\. (\d+)\*\*(?: · (.*))?$', content, flags=re.M)
            pages = []
            for number, heading, body in zip(pieces[1::3], pieces[2::3], pieces[3::3], strict=True):
                number = int(number)
                assert number == 3 + index * 3 + len(pages), (slug, number)
                if not pages:
                    title = heading.split('titolo: **')[1].removesuffix('**')
                body = re.split(r'^\*\*Conteggio|^## ', body, flags=re.M)[0]
                page = {}
                if heading and pages:
                    page['titolo'] = heading
                paragraphs = []
                figure_alt = None
                for line in body.splitlines():
                    line = re.sub(r'\s*\*\((?:note: )?\d+ parole, \d+ caratteri\)\*\s*$', '', line).strip()
                    if not line:
                        continue
                    if line.startswith('> Figura:'):
                        figure_alt = line.removeprefix('> Figura:').strip()
                        continue
                    if line.startswith('|'):
                        cells = [cell.strip() for cell in line.strip('|').split('|')]
                        if all(cells) and not all(set(cell) == {'-'} for cell in cells):
                            page.setdefault('scheda', []).append(cells)
                    elif line.startswith('- '):
                        page.setdefault('elenco', []).append(line[2:])
                    elif line.startswith('*Sottotitolo:* '):
                        page['titolo'] = line.removeprefix('*Sottotitolo:* ')
                        page['apertura'], paragraphs = paragraphs, []
                    elif line.startswith('*Nota:* '):
                        page['nota'] = line.removeprefix('*Nota:* ')
                    elif line.startswith('*Chiusa:* '):
                        page['explicit'] = line.removeprefix('*Chiusa:* ')
                    else:
                        assert not line.startswith(('*', '#', '>')), (slug, number, line)
                        paragraphs.append(line)
                if paragraphs:
                    page['testo_dopo' if 'scheda' in page else 'testo'] = paragraphs
                if figure_alt:
                    # Come nell'ametista, schede ed elenchi hanno la figura in fondo.
                    compact = 'scheda' in page or 'elenco' in page or 'nota' in page
                    illustration = lot_figure(slug, f'p{number}', figure_alt, small=compact)
                    if illustration:
                        page['illustrazione'] = illustration
                        if not compact:
                            page['illustrazione_dopo'] = 0
                if number == 5:
                    assert len(page['scheda']) in (4, 5), (slug, number)
                assert page, (slug, number)
                pages.append(page)
            if index == 3:
                pages.append({'explicit': pages[-1].pop('explicit')})
            assert len(pages) == 3
            chapters.append(dict(chiave=KEYS[index], linguetta=label, titolo=title, pagine=pages))
        assert len(chapters) == 4
        front = dict(sopratitolo=fields['Occhiello'], titolo=fields['Titolo'],
                     sottotitolo=fields['Sottotitolo'])
        front_alt = (fields['Testo alternativo della figura'] if front_alt_from_text
                     else f'Illustrazione in stile manoscritto di {name.lower()}')
        illustration = lot_figure(slug, 'front', front_alt)
        if illustration:
            front['illustrazione'] = illustration
        books[slug] = dict(titolo_copertina=cover, testata=cover, frontespizio=front, capitoli=chapters)
    return books


def asset(name):
    return "{{ '" + name + "' | asset_url }}"


def rich(text, *, drop_cap=False):
    first_word = True
    parts = []
    end = 0
    for match in WORDS_AND_TAGS.finditer(text):
        parts.append(escape(text[end:match.start()]))
        word = match.group()
        if word in ('<i>', '</i>'):
            parts.append(word)
        else:
            if len(word) >= 7 and not (drop_cap and first_word):
                word = re.sub(r'[^\W\d_]{7,}', lambda part: HYPHENATOR.inserted(part.group(), hyphen='\u00ad'), word)
            parts.append(escape(word).replace('\u00ad', '&shy;'))
            first_word = False
        end = match.end()
    parts.append(escape(text[end:]))
    return ''.join(parts)


def figure(data, cls=''):
    if data.get('piccola') and cls != 'fig--sm':
        cls = f'{cls} fig--sm'.strip()
    return (f'<figure class="pg-fig {cls}"><img src="{asset("libro-" + data["file"] + ".webp")}" '
            f'alt="{escape(data["alt"])}" width="{data["w"]}" height="{data["h"]}" loading="lazy" decoding="async"></figure>')


def fleuron():
    return '<p class="fr-f" aria-hidden="true"><span>u</span></p>'


def render_book(slug, book):
    title = book['titolo_copertina']
    front = book['frontespizio']
    cover_name = 'libro-copertina-comune.webp'
    cover = asset(cover_name)
    med_name = 'libro-ill-druse.webp' if slug == 'ametista' else f'libro-ill-{slug}-front.webp'
    end = '<div class="pg pg--hard pg--end pg--{}" data-n="{}" aria-hidden="true"><div class="end"></div></div>'
    front_cls = '' if front.get('illustrazione') else ' pg--unillustrated'
    pages = [
        f'<div class="pg pg--cover pg--hard" data-n="0" aria-hidden="true"><div class="cv"><span class="cv-med" aria-hidden="true"><img src="{asset(med_name)}" alt="" width="640" height="640" loading="lazy" decoding="async"></span><p class="cv-t"><span class="cv-k">Il libro</span><span class="cv-n">{escape(title)}</span></p></div></div>',
        end.format('l', 1),
        f'<div class="pg pg--text pg--r pg--front{front_cls}" data-n="2"><div class="pg-in"><div class="pg-body">'
        f'<h3 class="fr-k">{escape(front["sopratitolo"])}</h3><p class="fr-t">{escape(front["titolo"])}</p><p class="fr-s">{escape(front["sottotitolo"])}</p>'
        + (figure(front['illustrazione'], 'fig--front') if front.get('illustrazione') else '') + fleuron() + '</div></div></div>',
    ]
    n = 3
    for ci, chapter in enumerate(book['capitoli']):
        for pi, page in enumerate(chapter['pagine']):
            body = []
            if pi == 0:
                body.append(f'<p class="pg-cap">Capitolo {CHAPTERS[ci]}</p><h3 class="pg-h">{escape(chapter["titolo"])}</h3>')
            elif page.get('titolo'):
                body.extend(f'<p>{rich(par)}</p>' for par in page.get('apertura', []))
                body.append(f'<h4 class="pg-h4">{escape(page["titolo"])}</h4>')
            illustration = page.get('illustrazione')
            for k, par in enumerate(page.get('testo', [])):
                cls = ' class="dc"' if pi == 0 and k == 0 else ''
                body.append(f'<p{cls}>{rich(par, drop_cap=bool(cls))}</p>')
                if illustration and k == page.get('illustrazione_dopo', 0 if slug == 'ametista' else None):
                    body.append(figure(illustration))
                    illustration = None
            if page.get('scheda'):
                body.append('<dl class="pg-dl">' + ''.join(f'<div><dt>{escape(a)}</dt><dd>{rich(b)}</dd></div>' for a, b in page['scheda']) + '</dl>')
                body.extend(f'<p>{rich(par)}</p>' for par in page.get('testo_dopo', []))
            if page.get('elenco'):
                body.append('<ul class="pg-ul">' + ''.join(f'<li>{rich(item)}</li>' for item in page['elenco']) + '</ul>')
            if illustration:
                body.append(figure(illustration, 'fig--sm' if 'scheda' in page or 'elenco' in page else ''))
            if page.get('nota'):
                body.append(f'<p class="pg-note">{rich(page["nota"])}</p>')
            if page.get('explicit'):
                body.append(f'<p class="pg-ex">{rich(page["explicit"])}</p>')
            if page.get('finale'):
                body.append(figure(page['finale'], 'fig--fin'))
            unillustrated = not (page.get('illustrazione') or page.get('finale'))
            if unillustrated:
                body.append(fleuron())
            side = 'l' if n % 2 else 'r'
            cls = (' pg--open' if pi == 0 else '') + (' pg--unillustrated' if unillustrated else '')
            header = f'{book["testata"]} · {chapter["linguetta"]}'
            pages.append(f'<div class="pg pg--text pg--{side}{cls}" data-n="{n}"><div class="pg-in">'
                         f'<p class="pg-rh" aria-hidden="true">{escape(header)}</p><div class="pg-body">{"".join(body)}</div>'
                         f'<p class="pg-fo" aria-hidden="true">{n}</p></div></div>')
            n += 1
    if n % 2:
        pages.append('<div class="pg pg--blank pg--l" aria-hidden="true"></div>')
        n += 1
    pages.append(end.format('r', n))
    pages.append(f'<div class="pg pg--cover pg--back pg--hard" data-n="{n+1}" aria-hidden="true"><div class="cv"></div></div>')
    args = [f'medaglione: "{med_name}"', f'titolo: "{title}"']
    args.extend(f'capitolo_{i}: "{chapter["linguetta"]}"' for i, chapter in enumerate(book['capitoli'], 1))
    return '{% capture pagine %}\n' + '\n'.join(pages) + '\n{% endcapture %}\n' + (
        "{% render 'bz-libro-interno', pagine: pagine, " + ', '.join(args) + ' %}\n'
    )


def update_templates():
    for path in sorted((ROOT / 'templates').glob('product*.json')):
        original = path.read_text()
        prefix = re.match(r'\s*(?:/\*.*?\*/\s*)*', original, re.S).group()
        data = json.loads(original[len(prefix):])
        ritual = next((key for key in data['order'] if data['sections'][key]['type'] == 'bz-ritual'), None)
        if not ritual or 'bz_libro' in data['sections']:
            continue
        section = re.compile(rf'^( +)"{re.escape(ritual)}": \{{', re.M)
        order = re.compile(rf'^( +)"{re.escape(ritual)}"(?=,?\s*$)', re.M)
        edited, count = section.subn(r'\1"bz_libro": {\n\1  "type": "bz-libro",\n\1  "settings": {}\n\1},\n\g<0>', original)
        assert count == 1, path
        edited, count = order.subn(r'\1"bz_libro",\n\g<0>', edited)
        assert count == 1, path
        data['sections']['bz_libro'] = {'type': 'bz-libro', 'settings': {}}
        data['order'].insert(data['order'].index(ritual), 'bz_libro')
        assert json.loads(edited[len(prefix):]) == data, path
        path.write_text(edited)
        print(path.relative_to(ROOT))


def main():
    books = {'ametista': json.loads((MOCK / 'build/dati-ametista.json').read_text())}
    books.update(parse_lot((GRIMOIRE / 'testi/lotto1-v3.1.md').read_text(), STONE_FAMILIES[1:]))
    books.update(parse_lot((GRIMOIRE / 'testi/incensi-v2.md').read_text(), ('incensi',),
                           front_alt_from_text=True))
    for slug in LOTTO2_FAMILIES:
        source = GRIMOIRE / 'testi' / f'lotto2-{slug}-v2.md'
        books.update(parse_lot(source.read_text(), (slug,), front_alt_from_text=True))
    for slug, data in books.items():
        (ROOT / 'snippets' / f'bz-libro-{slug}.liquid').write_text(render_book(slug, data))
    with (GRIMOIRE / 'famiglie-mappa.csv').open(newline='') as source:
        rows = list(csv.DictReader(source))
    stone_families = ', '.join(f"'{family}'" for family in STONE_FAMILIES)
    lines = [
        '{%- liquid',
        "  assign famiglia = ''",
        "  assign handle_prodotto = product.handle | default: ''",
        "  if handle_prodotto contains 'roll-on' or handle_prodotto contains 'olio-' or handle_prodotto contains 'olio_' or handle_prodotto contains 'oli-profumati' or handle_prodotto contains 'profumo-in-olio' or handle_prodotto contains 'set-oli-essenziali' or handle_prodotto contains 'fragranza-'",
        "    assign famiglia = 'oli-e-profumi'",
        '  endif',
        '  assign pietre_libro = product.metafields.custom.pietre.value',
        '  if famiglia == blank and pietre_libro != blank',
        '    assign principale = pietre_libro | first',
        '  endif',
        '  assign handle_pietra = principale.system.handle | default: principale.handle',
        '  if famiglia == blank',
        '    case handle_pietra',
        f'      when {stone_families}',
        '        assign famiglia = handle_pietra',
        '    endcase',
        '  endif',
        '  if famiglia == blank',
        '    case product.handle',
    ]
    mapped = set()
    for family in CATALOG_FAMILIES:
        handles = sorted({row['handle'] for row in rows if row['family_slug'] == family})
        assert handles and mapped.isdisjoint(handles)
        mapped.update(handles)
        if family in STONE_FAMILIES:
            handles = [handle for handle in handles if 'roll-on' not in handle]
        for start in range(0, len(handles), 5):
            lines.extend(('      when ' + ', '.join(f"'{handle}'" for handle in handles[start:start+5]),
                          f"        assign famiglia = '{family}'"))
    lines.extend(('    endcase', '  endif', "  if dato == 'titolo'", '    case famiglia'))
    for family in BOOK_FAMILIES:
        title = books[family]['titolo_copertina'].lower()
        lines.extend((f"      when '{family}'", f'        echo "Il libro {title}"'))
    lines.extend(('    endcase',
                  "  elsif famiglia != 'carta-eritrea' or dato == 'catalogo'",
                  '    echo famiglia', '  endif', '-%}'))
    (ROOT / 'snippets/bz-libro-famiglia.liquid').write_text('\n'.join(lines) + '\n')
    update_templates()
    print(f'{len(mapped)} handle')


if __name__ == '__main__':
    main()
