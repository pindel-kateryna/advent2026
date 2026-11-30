const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, SITE, html, setup } = require('./helpers.cjs');

test('gift types keep the shared copy in the correct panel when switching days', () => {
  const game = setup();
  for (const [day, kind, slot] of [[1,'game','pirate-task'],[2,'game','memory-task'],[3,'animation','bear-task'],[4,'game','elixir-task'],[5,'game','lotus-task'],[6,'image','gift-generic-task'],[7,'game','movie-task'],[8,'game','tree-task'],[9,'game','energy-task'],[15,'game','tail-task'],[16,'game','tidy-task'],[17,'game','syrniki-task'],[18,'game','rocket-task'],[18,'game','rocket-task'],[20,'game','wash-task'],[21,'game','taste-task'],[22,'game','mouse22-task'],[23,'game','cocoa-task'],[24,'game','words-task'],[3,'animation','bear-task']]) {
    game.run(`setCard(${day},opened)`);
    assert.equal(game.ids.card.dataset.kind, kind);
    assert.equal(game.ids.ch.parent.attrs.id, slot);
    assert.equal(game.ids['gift-default-actions'].hidden, true);
  }
});

test('every static and dynamic asset reference resolves inside the public site', () => {
  const paths = [...html.matchAll(/\b(?:data-src|src|href)="([^"]+)"/g)]
    .map(match => match[1]).filter(value => !/^(https?:|data:|#)/.test(value)).map(value => value.split('?')[0]);
  const game = setup();
  paths.push(...game.run('LOTUS_STAGES.concat(LOTUS_INGREDIENTS).map(name=>LOTUS_ROOT+name)'));
  paths.push(...['before', 'holding', 'cuddle'].map(pose => 'assets/day-07/couple-' + pose + '-v2.webp'));
  for (const value of paths) {
    const resolved = path.resolve(SITE, value);
    assert(resolved.startsWith(SITE + path.sep), value);
    assert(fs.statSync(resolved).isFile(), value);
  }
});

test('the public folder contains only runtime files and prepared images', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/assets.json'), 'utf8'));
  const expected = new Set(['index.html', 'css/styles.css', 'js/content.js', 'js/app.js', 'js/media.js', 'js/gift-layout.js', 'js/gift-layout.js', 'js/day01.js', 'js/day04.js', 'js/day08.js', 'js/day09.js', 'js/day10.js', 'js/day11.js', 'js/day12.js', 'js/day13.js', 'js/day14.js', 'js/day15.js', 'js/day16.js', 'js/day17.js', 'js/day18.js', 'js/day19.js', 'js/day20.js', 'js/day21.js', 'js/day22.js', 'js/day23.js', 'js/day24.js', ...manifest.map(item => item.output.slice('site/'.length))]);
  function walk(dir) {
    for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, item.name);
      if (item.isDirectory()) walk(file);
      else assert(expected.delete(path.relative(SITE, file)), file);
    }
  }
  walk(SITE); assert.equal(expected.size, 0);
  assert(fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8').includes('/references/'));
});

test('content loads before the app and every copy placeholder has a value', () => {
  assert(html.indexOf('defer src="js/content.js?') < html.indexOf('defer src="js/app.js?'));
  assert(!/<img\b[^>]*\ssrc=/.test(html));
  assert(!html.includes('rel="preload"'));
  const game = setup();
  for (const node of game.document.querySelectorAll('[data-copy]')) assert(node.textContent.length > 0, node.dataset.copy);
  const copy = game.run('COPY.movieInvitationCopy');
  assert.equal(copy, 'Du suchst den Film aus. Gekuschelt wird sowieso.');
});

test('document IDs are unique and the elixir mask references the inline SVG', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  assert(html.includes('id="elixir-liquid-clip"'));
  assert(html.includes('clip-path="url(#elixir-liquid-clip)"'));
  assert(!fs.readFileSync(path.join(SITE, 'css/styles.css'), 'utf8').includes('url(#shaker-body-clip)'));
});

test('WebP assets retain alpha, record dimensions and fit the resolution budget', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/assets.json'), 'utf8'));
  assert.equal(manifest.length, 56);
  for (const item of manifest) {
    assert.equal(item.format, 'webp');
    const bytes=fs.readFileSync(path.join(ROOT,item.output));
    assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
    let dimensions,alpha=false;
    for(let offset=12;offset+8<bytes.length;){
      const type=bytes.toString('ascii',offset,offset+4),length=bytes.readUInt32LE(offset+4),data=offset+8;
      if(type==='VP8X'){dimensions=[bytes.readUIntLE(data+4,3)+1,bytes.readUIntLE(data+7,3)+1];alpha=Boolean(bytes[data]&16);break}
      if(type==='VP8 '){dimensions=[bytes.readUInt16LE(data+6)&16383,bytes.readUInt16LE(data+8)&16383];break}
      offset+=8+length+(length%2);
    }
    assert.deepEqual(dimensions,[item.width,item.height],item.output);assert.equal(alpha,item.alpha,item.output);
    assert(Math.max(...dimensions)<=item.maxSize,item.output);
  }
});
