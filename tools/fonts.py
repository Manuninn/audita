# Baja Instrument Serif e Inter (latin y latin-ext) a fonts/ y arma fonts/fonts.css para usarlas sin conexión.
import re, subprocess, hashlib
css = open('/tmp/fonts.css').read()
blocks = re.findall(r'/\* ([a-z-]+) \*/\s*(@font-face \{.*?\})', css, re.S)
out, got = [], {}
for sub, b in blocks:
    if sub not in ('latin', 'latin-ext'):
        continue
    url = re.search(r'url\((https://[^)]+)\)', b).group(1)
    fam = re.search(r"font-family: '([^']+)'", b).group(1).replace(' ', '')
    if url not in got:
        name = f"{fam}-{sub}-{hashlib.md5(url.encode()).hexdigest()[:6]}.woff2"
        subprocess.run(['curl', '-s', '-o', 'fonts/' + name, url], check=True)
        got[url] = name
    out.append(f'/* {sub} */\n' + b.replace(url, got[url]))
open('fonts/fonts.css', 'w').write('\n'.join(out) + '\n')
print(len(out), 'faces,', len(got), 'files:', ' '.join(sorted(got.values())))
