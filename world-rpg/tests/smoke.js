// テラルートの通し確認（戦闘・依頼・保存・つづきから・セーブコード・着替え・地図・写真・縦画面）
// 使い方：作業用フォルダで `npm i three@0.128.0` してから
//   THREE_JS=<three.min.js のパス> OUT=<画像の出力先> node world-rpg/tests/smoke.js
// cdnjs がつながらない環境向けに three をローカルから差し込む。最後の "errs" が空なら合格。
const path = require('path');
const THREE_JS = process.env.THREE_JS || 'node_modules/three/build/three.min.js';
const OUT = process.env.OUT || '.';
const GAME = 'file://' + path.resolve(__dirname, '..', 'index.html');
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, hasTouch: true }); const p = await ctx.newPage();
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) errs.push(m.text().slice(0, 300)); });
  await p.route('**/three.min.js', r => r.fulfill({ body: fs.readFileSync(THREE_JS), contentType: 'application/javascript' })); await p.route('**/fonts.g*/**', r => r.abort());
  const url = GAME;
  await p.goto(url); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(OUT, 'n0-title.png') });
  await p.click('#bNew'); await p.waitForTimeout(600); await p.evaluate(() => window.__terra.setTime(9)); await p.waitForTimeout(600); await p.screenshot({ path: path.join(OUT, 'n1-create.png') });
  await p.fill('#nm', 'まりこ'); await p.click('#bGo'); await p.waitForTimeout(1000);
  await p.keyboard.down('KeyW'); await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT, 'n2-run.png') }); await p.keyboard.up('KeyW');
  // fight jellies until quest 1
  for (let r = 0; r < 8; r++) { const ok = await p.evaluate(() => { const t = window.__terra; const e = t.enemies.find(e => e.type === 'jelly' && !e.dead); if (!e) return false; t.P.x = e.x + 2.2; t.P.z = e.z; return true; }); if (!ok) { await p.waitForTimeout(1500); continue; }
    for (let i = 0; i < 7; i++) { await p.keyboard.press('KeyJ'); await p.waitForTimeout(240); } if (r === 1) await p.screenshot({ path: path.join(OUT, 'n3-fight.png') }); }
  console.log('kills', await p.evaluate(() => JSON.stringify([window.__terra.S.kills, window.__terra.S.lv, window.__terra.S.gold])));
  await p.click('#bMenu'); await p.click('[data-tab="q"]'); await p.waitForTimeout(200); await p.screenshot({ path: path.join(OUT, 'n4-quest.png') });
  const claim = await p.$('[data-claim="q1"]:not([disabled])'); if (claim) await claim.click();
  await p.click('[data-tab="st"]'); await p.click('#oSave'); await p.waitForTimeout(200); await p.screenshot({ path: path.join(OUT, 'n5-status.png') });
  await p.click('[data-tab="set"]'); await p.click('#oCode'); await p.waitForTimeout(200);
  const code = await p.inputValue('#codeT'); console.log('code len', code.length);
  await p.click('#codeClose');
  await p.evaluate(() => { const t = window.__terra; t.S.lv = 16; t.P.x = 0; t.P.z = 30; t.setTime(18.0); }); await p.waitForTimeout(800);
  await p.click('#map'); await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, 'n6-map.png') }); await p.click('#mapm [data-close]');
  await p.click('#bMenu'); await p.click('[data-tab="st"]'); await p.click('#oLook'); await p.waitForTimeout(400);
  await p.click('[data-k="outfit"][data-v="6"]'); await p.click('[data-k="outC"][data-v="3"]'); await p.click('#bGo'); await p.waitForTimeout(800);
  await p.evaluate(() => { const t = window.__terra; t.S.feather = true; t.P.x = -60; t.P.z = 60; }); await p.waitForTimeout(2500);
  await p.screenshot({ path: path.join(OUT, 'n7-sunset.png') });
  await p.evaluate(() => { const t = window.__terra; t.setTime(23); }); await p.waitForTimeout(2500); await p.screenshot({ path: path.join(OUT, 'n8-night.png') });
  await p.click('#bMenu'); await p.click('[data-tab="set"]'); await p.click('#oPhoto'); await p.click('#bPose'); await p.evaluate(() => window.__terra.setTime(7)); await p.waitForTimeout(1500); await p.screenshot({ path: path.join(OUT, 'n9-photo.png') }); await p.click('#bBack');
  // reload: continue
  await p.reload(); await p.waitForTimeout(1500); console.log('cont', await p.textContent('#bCont'), await p.isVisible('#bCont'));
  await p.click('#bCont'); await p.waitForTimeout(800); console.log('after cont', await p.evaluate(() => JSON.stringify([window.__terra.S.name, window.__terra.S.pet, window.__terra.S.look.outfit, window.__terra.mode])));
  // code restore in a clean context
  const ctx2 = await b.newContext({ viewport: { width: 390, height: 780 } }); const p2 = await ctx2.newPage(); p2.on('pageerror', e => errs.push('PAGEERR2 ' + e.message));
  await p2.route('**/three.min.js', r => r.fulfill({ body: fs.readFileSync(THREE_JS), contentType: 'application/javascript' })); await p2.route('**/fonts.g*/**', r => r.abort());
  await p2.goto(url); await p2.waitForTimeout(1200); await p2.click('#bCode'); await p2.fill('#codeT', code); await p2.click('#codeLoad'); await p2.waitForTimeout(1200);
  console.log('code restore', await p2.evaluate(() => JSON.stringify([window.__terra.S.name, window.__terra.S.kills, window.__terra.mode]))); await p2.screenshot({ path: path.join(OUT, 'n10-portrait.png') });
  console.log('errs', errs.slice(0, 10).join('\n')); await b.close();
})();
