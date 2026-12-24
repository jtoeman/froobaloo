#!/usr/bin/env python3
"""Glint has one source, src.html. This writes the two builds from it.
  python3 glint/build.py            writes site/glint/index.html (froobaloo.com)
  python3 glint/build.py FILE       also writes the private artifact build to FILE
Lines between <!--artifact--> or //artifact and their closing marks go to the artifact only."""
import re,sys,pathlib
here=pathlib.Path(__file__).parent
HEAD={'web':'''<title>Glint · Froobaloo</title>
<meta name="description" content="Match three, where every tile takes more than one hit. An early prototype.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#1b0b33">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:title" content="Glint">
<meta property="og:description" content="Match three, where every tile takes more than one hit.">
<meta property="og:url" content="https://froobaloo.com/glint/">
<meta property="og:image" content="https://froobaloo.com/og/glint.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script src="/kit/froobaloo.js?v=10" defer></script>
''','artifact':'''<title>Glint</title>
<meta name="claude:search" content="Glint is a match-three puzzle with multi-hit tiles.">
'''}
def build(kind):
    s=(here/'src.html').read_text()
    only=re.compile(r'^(?:<!--artifact-->|//artifact)\n(.*?)^(?:<!--/artifact-->|///artifact)\n',re.M|re.S)
    s=only.sub(lambda m:m[1] if kind=='artifact' else '',s)
    return s.replace('<!--HEAD-->\n',HEAD[kind]).replace('__WEB__','true' if kind=='web' else 'false')
if __name__=='__main__':
    (here.parent/'site/glint/index.html').write_text(build('web'))
    if len(sys.argv)>1: pathlib.Path(sys.argv[1]).write_text(build('artifact'))
