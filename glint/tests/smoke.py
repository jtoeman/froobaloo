# Run from the repo root: python3 glint/tests/smoke.py   (needs playwright with chromium)
import json,subprocess,sys,time,pathlib,importlib.util
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[2]
spec=importlib.util.spec_from_file_location('build',root/'glint/build.py');build=importlib.util.module_from_spec(spec);spec.loader.exec_module(build)
assert build.build('web')==(root/'site/glint/index.html').read_text(),'site/glint/index.html is stale: run glint/build.py'
srv=subprocess.Popen([sys.executable,'-m','http.server','8932'],cwd=root/'site',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
def check(ok,what):
    print('ok ' if ok else 'FAIL',what)
    if not ok: check.bad+=1
check.bad=0
try:
  with sync_playwright() as p:
    b=p.chromium.launch()
    for kind in ('web','artifact'):
        print('--',kind);errs=[]
        pg=b.new_page(viewport={'width':390,'height':700});pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.add_init_script("localStorage.setItem('froobaloo.consent','no');localStorage.glintTaught='1';localStorage.glintFurthest='50'")
        pg.route('**/kit/**',lambda r:r.fulfill(status=200,body=''));pg.route('**/*supabase*/**',lambda r:r.fulfill(status=200,content_type='application/json',body=json.dumps([{'name':chr(65+i)*3,'score':2000-i*100,'me':False} for i in range(10)])) if r.request.url.endswith('glint_top') else r.fulfill(status=204,body=''));pg.route('**/fonts.g*/**',lambda r:r.abort())
        if kind=='artifact':
            pg.route('**/glint/',lambda r:r.fulfill(status=200,content_type='text/html; charset=utf-8',body='<!DOCTYPE html>'+build.build('artifact')))
        pg.goto('http://localhost:8932/glint/');pg.wait_for_timeout(1200)
        for m in ('daily','pro','endless','survival','timed'):
            pg.evaluate("m=>start(m)",m);pg.wait_for_timeout(300)
            for _ in range(3): pg.evaluate("(async()=>{if(!over&&screen.hidden){const v=findMove();if(v)await move(...v)}})()")
            check(pg.evaluate("G.length===8&&!busy"),m+' plays')
        check(pg.evaluate("MODES.daily.limit===37&&MODES.pro.limit===37&&!MODES.moves"),'dailies are 37 moves')
        for m in ('daily','pro','endless','survival','timed'):
            pg.evaluate("m=>highScores(m)",m);pg.wait_for_timeout(300)
            rows=pg.eval_on_selector_all('#ltable tr','r=>r.map(x=>x.cells[1].textContent.split(" ")[0])')
            note=pg.inner_text('#lstat')
            if kind=='web': check(len(rows)==10 and note in ('Today','All time'),f'{m} table comes from the database {rows}')
            else: check(not rows and 'froobaloo.com' in note,f'{m}: no local table in the artifact')
        for level,want in ((30,2),(46,3)):
            for ev in ('virus','rad','virus2','rad2'):
                n=pg.evaluate("""([lvl,ev])=>{start('endless');level=lvl;const g=plain()[20][0];g.ev=ev;g.fuse=1;g.hp=hard(g)?2:1;return infect(g)}""",[level,ev])
                check(n==want,f'level {level} {ev} infects {n}')
        pg.evaluate("start('daily')");pg.wait_for_timeout(300)
        pg.evaluate("(async()=>{G.flat().forEach(g=>{if(g.ev==='time'){g.ev=null;g.el.innerHTML=art(g)}});left=1;const v=findMove();await move(...v)})()");pg.wait_for_timeout(1500)
        check('game over' in pg.inner_text('#card').lower() and 'play again' in pg.inner_text('#card').lower(),'after a daily: game over')
        pg.evaluate("menu()");pg.click('#go_daily');pg.wait_for_timeout(300)
        t=pg.inner_text('#card').lower()
        check('try again' in t and 'game over' not in t,'coming back: summary with Try again')
        check(('top score' in t)==(kind=='web') and pg.locator('#ini').count()==0,'summary: distance to the top only when the table is known, no initials')
        cls=lambda:pg.evaluate("[$('again').classList.contains('main'),$('share').classList.contains('main')]")
        check(cls()==[True,False],'summary: Try again is the highlighted button')
        pg.evaluate("endScreen()");check(cls()==[False,True],'right after a game: Share is highlighted')
        pg.evaluate("endScreen(true)")
        pg.click('#again');pg.wait_for_timeout(300);check(pg.evaluate("screen.hidden&&left===37"),'Try again starts a fresh 37')
        check(pg.evaluate("(()=>{start('endless');return ['virus','rad','virus2','rad2'].every(ev=>{const g=plain()[5][0];g.ev=ev;return fixed(g)})})()"),'virus and radiation cannot be swiped')
        pg.evaluate("menu()");pg.evaluate("loadState(todays('daily'));endScreen(true)") if pg.evaluate("!!todays('daily')&&todays('daily').over") else None
        for js in ("collection()","help('Basics')","help('Blocks')","help('Tutorial')","settings()","menu()"): pg.evaluate(js);pg.wait_for_timeout(150)
        check(pg.evaluate("!!document.getElementById('lup')")==(kind=='artifact'),'level-skip button only in the artifact')
        pg.evaluate("settings()");was=pg.evaluate("PIECES.join()");pg.click('#assist')
        check(pg.evaluate("PIECES.join()")!=was,'assist changes colors');pg.click('#assist');check(pg.evaluate("PIECES.join()")==was,'assist off restores them')
        pg.evaluate("localStorage.glintName='ABC';settings()");pg.click('#reset');pg.click('#wipeno')
        check(pg.evaluate("localStorage.glintName==='ABC'"),'reset: cancel keeps everything')
        pg.evaluate("window.__old=1");pg.click('#reset')
        pg.add_init_script("window.__left=Object.keys(localStorage).filter(k=>k.startsWith('glint')&&!['glintTaught','glintFurthest'].includes(k))")
        with pg.expect_navigation(): pg.click('#wipeyes')
        pg.wait_for_timeout(800)
        check(pg.evaluate("!window.__old&&!window.__left.length"),'reset: wipes and reloads '+str(pg.evaluate("window.__left")))
        if kind=='web':
            pg.route('**/*supabase*/**',lambda r:r.abort());pg.reload();pg.wait_for_timeout(1200);pg.evaluate("highScores('endless')");pg.wait_for_timeout(500)
            check(pg.locator('#ltable tr').count()==0 and 'connection' in pg.inner_text('#lstat'),'offline: no table, asks for a connection')
            check(pg.evaluate("(()=>{start('endless');return $('best').textContent})()")=='-','offline: no high score in the header')
            check(pg.evaluate("localStorage.glintBests===undefined"),'no high scores kept on the device')
        check(not errs,f'no page errors {errs}')
        if kind=='web': pg.evaluate("highScores('daily')");pg.wait_for_timeout(300);pg.screenshot(path='/tmp/glint-hs.png')
        pg.close()
    b.close()
finally: srv.kill()
sys.exit(1 if check.bad else 0)
