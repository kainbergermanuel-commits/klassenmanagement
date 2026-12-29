"""Erzeugt public/material/vertretungsblatt.pdf und das Vorschaubild aus vertretungsblatt.html."""
import glob, os, subprocess, tempfile
from pathlib import Path
hier = Path(__file__).resolve().parent
wurzel = hier.parent
chrome = sorted(glob.glob(os.path.expanduser('~/Library/Caches/ms-playwright/chromium-*/chrome-mac*/*.app/Contents/MacOS/*')))[-1]
html = (hier / 'vertretungsblatt.html').read_text()
schrift = wurzel / 'node_modules/@fontsource-variable'
for name, pfad in {
    'SERIF_NORMAL': 'fraunces/files/fraunces-latin-wght-normal.woff2',
    'SERIF_ITALIC': 'fraunces/files/fraunces-latin-wght-italic.woff2',
    'SANS_NORMAL': 'source-sans-3/files/source-sans-3-latin-wght-normal.woff2',
}.items():
    html = html.replace(name, (schrift / pfad).as_uri())
pdf = wurzel / 'public/material/vertretungsblatt.pdf'
with tempfile.TemporaryDirectory() as t:
    q = Path(t) / 'blatt.html'
    q.write_text(html)
    subprocess.run([chrome, '--headless', '--disable-gpu', '--virtual-time-budget=4000', '--no-pdf-header-footer',
                    f'--print-to-pdf={pdf}', q.as_uri()], check=True, capture_output=True, timeout=60)
subprocess.run(['pdftoppm', '-r', '130', '-jpeg', '-singlefile', '-W', '1074', '-H', '758', str(pdf), str(wurzel / 'src/assets/bilder/vertretungsblatt')], check=True)
print(pdf)
