#!/usr/bin/env python3
"""Draws the picture shown when a Glint link is shared: python3 glint/og.py  (needs playwright)."""
import pathlib,importlib.util,base64
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('build',root/'glint/build.py');build=importlib.util.module_from_spec(spec);spec.loader.exec_module(build)
# tiles are drawn by the game's own art code, so the card matches the board
CARD='''(()=>{const rows=[
 [{t:1,hp:2},{t:0,hp:4},{t:4,ev:'virus',fuse:9,hp:1},{t:2,hp:2},{s:'bomb',t:-1,hp:1},{t:3,hp:5},{t:5,hp:2},{t:0,hp:3}],
 [{t:3,hp:3},{t:2,hp:4},{s:'prism',t:-1,hp:1},{t:4,hp:3},{t:4,hp:7},{t:1,sink:true,hp:1},{t:2,inf:true,hp:1},{t:4,hp:2}],
 [{t:5,hp:6},{s:'bolt',t:-1,hp:1},{t:1,hp:3},{t:0,ev:'rad',fuse:7,hp:1},{t:3,hp:2},{t:5,ev:'x2',fuse:6,hp:1},{t:1,hp:4},{s:'stone',t:-1,hp:2}]];
 document.body.innerHTML='<div id="og"><h1>GLINT</h1><p>Every tile takes more than one hit</p>'+rows.map(r=>'<div class="r">'+r.map(o=>'<i>'+art(spec(o))+'</i>').join('')+'</div>').join('')+'</div>';
 document.head.innerHTML+=`<style>body{margin:0;padding:0}#og{width:1200px;height:630px;box-sizing:border-box;background:#1b0b33;padding-top:54px;text-align:center}
 #og h1{margin:0;font:400 92px/1 'Press Start 2P',monospace;color:#ffe14d;text-shadow:7px 7px 0 #ff2e9a;letter-spacing:4px}
 #og p{margin:30px 0 34px;font:600 32px system-ui,sans-serif;color:#fff}
 .r{display:flex;justify-content:center;gap:12px;margin-bottom:12px}.r i{width:100px;height:100px;font-style:normal}.r svg{width:100%;height:100%;display:block}</style>`})()'''
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1200,'height':630})
    font=pathlib.Path('/home/claude/p/package/files/press-start-2p-latin-400-normal.woff2')
    pg.route('**/glint/',lambda r:r.fulfill(status=200,content_type='text/html; charset=utf-8',body='<!DOCTYPE html>'+build.build('artifact')))
    pg.route('https://fonts.**',(lambda r:r.abort()) if font.exists() else (lambda r:r.continue_()))
    pg.goto('http://glint.local/glint/');pg.wait_for_timeout(500)
    if font.exists(): pg.add_style_tag(content="@font-face{font-family:'Press Start 2P';src:url(data:font/woff2;base64,%s)}"%base64.b64encode(font.read_bytes()).decode())
    pg.evaluate(CARD);pg.evaluate('document.fonts.ready.then(()=>1)');pg.wait_for_timeout(800)
    pg.screenshot(path=str(root/'site/og/glint.png'));b.close()
