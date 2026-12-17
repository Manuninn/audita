# Parte app.js (un solo bloque) en módulos por sección dentro de js/. Se usó una vez (P2, 17 dic 2026).
import re, sys
src = open('app.js').read().split('\n')
assert src[0] == '{' and src[-1] == '' and src[-2] == '}'
body = src[1:-2]
start = next(i for i, l in enumerate(body) if l.startswith('route();spCallback();'))
marks = [(i, l) for i, l in enumerate(body) if l.startswith('// ----------')]
names = {
 'Textos': '01-textos', 'Estado': '02-estado', 'Recomendaciones': '03-hoy', 'Vistas': '04-vistas', 'Discogs': '05-artistas',
 'Diálogos': '06-acciones', 'Cuentas': '07-cuentas', 'Comunidad': '08-comunidad', 'P0': '09-p0', 'P1': '10-p1', 'P2': '11-p2'}
cuts = []
for i, l in marks:
    for k, n in names.items():
        if l.startswith('// ---------- ' + k):
            cuts.append((i, n))
cuts.sort()
files = []
for j, (i, n) in enumerate(cuts):
    end = cuts[j + 1][0] if j + 1 < len(cuts) else start
    files.append((n, body[i:end]))
files.append(('12-inicio', body[start:]))
assert sum(len(x[1]) for x in files) == len(body), 'faltan líneas'
for n, lines in files:
    open(f'js/{n}.js', 'w').write('\n'.join(lines).rstrip('\n') + '\n')
print(' '.join(f'js/{n}.js' for n, _ in files))
