// Recalibra a nota Record com data/sync.json (Sofascore) + data/pontuacoes.json. Uso: node scripts/calibrar.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/model.js'), 'utf8') + ';this.LRModel=LRModel;', ctx);
const s = JSON.parse(fs.readFileSync(path.join(root, 'data/sync.json'), 'utf8'));
const lr = JSON.parse(fs.readFileSync(path.join(root, 'data/pontuacoes.json'), 'utf8'));
const js = [...new Set(lr.players.map(p => p.j))].sort((a, b) => a - b);
console.log('Pontuações: jornadas', js.join(','), '| Sofascore: jornadas', Object.keys(s.data.rounds).join(','), '| sync de', s.created);
const c = ctx.LRModel.calibrate(s.data, lr);
const r = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, +v.toFixed(2)]));
console.log('Exibições', c.n, '| regras certas', (c.validPct * 100).toFixed(1) + '%', '| R²', c.r2?.toFixed(2), '| casos', c.nFit);
console.log('Nota', JSON.stringify(r(c.grade)));
console.log('Distribuição', JSON.stringify(c.dist));
const names = Object.fromEntries(Object.entries(s.data.teams).map(([k, v]) => [k, v.name || k]));
console.log('Desvio LR', Object.entries(c.teamLRdev).sort((a, b) => b[1] - a[1]).map(([t, v]) => names[t] + ' ' + (v > 0 ? '+' : '') + v.toFixed(1)).join(' · '));
