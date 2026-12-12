'use strict';
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const zlib = require('zlib');

const BASE = path.resolve(__dirname, '..');
const WORK = __dirname;
const DICT_FILE = path.join(WORK, 'trans_dict.json');
const LIST_FILE = path.join(WORK, 'download_list.json');
const SOURCE_DIR = path.join(BASE, 'source');
const PRODUCT_DIR = path.join(BASE, '成品');

const CRC_TABLE = (function () {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

function cmp(a, b) {
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

function readJson(file, fallback) {
  try {
    const raw = fs.readFileSync(file, 'utf8');
    const value = JSON.parse(raw);
    return (value === null || value === undefined) ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

function writeJson(file, value, pretty) {
  const tmp = file + '.tmp';
  try {
    fs.writeFileSync(tmp, JSON.stringify(value, null, pretty ? 2 : 0) + '\n', 'utf8');
    fs.renameSync(tmp, file);
    return true;
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (e2) {}
    return false;
  }
}

function walk(dir) {
  const out = [];
  function rec(d) {
    let names;
    try { names = fs.readdirSync(d); } catch (e) { return; }
    for (const name of names) {
      const p = path.join(d, name);
      let st;
      try { st = fs.statSync(p); } catch (e) { continue; }
      if (st.isDirectory()) rec(p);
      else out.push(p);
    }
  }
  try { if (dir && fs.existsSync(dir)) rec(dir); } catch (e) {}
  return out;
}

function legacyCopy(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const a = path.join(src, name), b = path.join(dst, name);
    const st = fs.statSync(a);
    if (st.isDirectory()) legacyCopy(a, b);
    else fs.copyFileSync(a, b);
  }
}

function copyTree(src, dst) {
  if (!fs.existsSync(src)) return false;
  try {
    if (typeof fs.cpSync === 'function') fs.cpSync(src, dst, { recursive: true, force: true });
    else legacyCopy(src, dst);
    return true;
  } catch (e) {
    try { legacyCopy(src, dst); return true; } catch (e2) { return false; }
  }
}

function localizeValue(node, dict, stats) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) localizeValue(item, dict, stats);
    return;
  }
  if (typeof node.translate === 'string') {
    const key = node.translate.trim();
    if (key) {
      stats.total++;
      const zh = dict[key];
      if (typeof zh === 'string' && zh) {
        if (Array.isArray(node.with) && node.with.length) node.translate = zh;
        else { delete node.translate; node.text = zh; }
        stats.done++;
      } else {
        stats.miss++;
        if (stats.samples.length < 12) stats.samples.push(key);
      }
    }
  }
  for (const value of Object.values(node)) {
    if (value && typeof value === 'object') localizeValue(value, dict, stats);
  }
}

function localizeJsonFile(file, dict, stats) {
  const data = readJson(file, null);
  if (!data || typeof data !== 'object') return false;
  const before = JSON.stringify(data);
  localizeValue(data, dict, stats);
  if (JSON.stringify(data) === before) return false;
  return writeJson(file, data, true);
}

function localizeFunctionFile(file, dict, stats) {
  let text;
  try { text = fs.readFileSync(file, 'utf8'); } catch (e) { return false; }
  let changed = false;
  const lines = text.split('\n').map(function (line) {
    const m = line.match(/(\{[\s\S]*\})$/);
    if (!m) return line;
    let obj;
    try { obj = JSON.parse(m[1]); } catch (e) { return line; }
    const before = JSON.stringify(obj);
    localizeValue(obj, dict, stats);
    const after = JSON.stringify(obj);
    if (before === after) return line;
    changed = true;
    return line.slice(0, line.length - m[1].length) + after;
  });
  if (!changed) return false;
  try { fs.writeFileSync(file, lines.join('\n'), 'utf8'); return true; } catch (e) { return false; }
}

function setDescription(dir, description) {
  const file = path.join(dir, 'pack.mcmeta');
  const meta = readJson(file, null);
  if (!meta || typeof meta !== 'object' || !meta.pack || typeof meta.pack !== 'object') return false;
  meta.pack.description = description;
  return writeJson(file, meta, true);
}

function makeDescription(dir, list) {
  const mc = path.basename(dir);
  const item = (list || []).find(function (x) { return x && Array.isArray(x.mc) && x.mc.indexOf(mc) >= 0; });
  if (!item) return null;
  return 'BACAP ' + item.dp + ' 简体中文版 — 成就已中文化（支持 MC ' + item.mc.join(', ') + '）';
}

function localize(input, output, forcedDesc, list, dict) {
  const src = path.resolve(input), dst = path.resolve(output);
  if (!fs.existsSync(src)) throw new Error('输入目录不存在: ' + src);
  if (src === dst) throw new Error('输入与输出目录不能相同');
  if (!copyTree(src, dst)) throw new Error('复制失败: ' + src);
  const stats = { total: 0, done: 0, miss: 0, files: 0, samples: [] };
  for (const file of walk(dst)) {
    const ext = path.extname(file).toLowerCase();
    if (ext === '.json') {
      if (localizeJsonFile(file, dict, stats)) stats.files++;
    } else if (ext === '.mcfunction') {
      if (localizeFunctionFile(file, dict, stats)) stats.files++;
    }
  }
  const desc = forcedDesc || makeDescription(dst, list);
  if (desc) setDescription(dst, desc);
  return stats;
}

function writeZip(dir, zipFile) {
  const entries = [];
  function addDir(rel) {
    if (!rel) return;
    entries.push({ name: rel.replace(/\\/g, '/') + '/', data: Buffer.alloc(0), dir: true, offset: 0 });
  }
  function rec(cur, rel) {
    let names;
    try { names = fs.readdirSync(cur).sort(cmp); } catch (e) { return; }
    for (const name of names) {
      const full = path.join(cur, name);
      let st;
      try { st = fs.statSync(full); } catch (e) { continue; }
      const childRel = rel ? rel + '/' + name : name;
      if (st.isDirectory()) {
        addDir(childRel);
        rec(full, childRel);
      } else if (st.isFile()) {
        let data;
        try { data = fs.readFileSync(full); } catch (e) { continue; }
        entries.push({ name: childRel, data: data, dir: false, offset: 0 });
      }
    }
  }
  rec(dir, '');
  if (!entries.length) throw new Error('源目录为空: ' + dir);
  const chunks = [];
  const central = [];
  const now = new Date();
  const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
  const dosDate = (((now.getFullYear() - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
  let offset = 0;
  for (const e of entries) {
    const nameBuf = Buffer.from(e.name, 'utf8');
    let comp, method;
    if (e.dir || !e.data.length) {
      comp = Buffer.alloc(0);
      method = 0;
    } else {
      try { comp = zlib.deflateRawSync(e.data, { level: 6 }); method = 8; }
      catch (err) { comp = e.data; method = 0; }
    }
    const crc = crc32(e.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(dosTime, 10);
    local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(e.data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    e.offset = offset;
    chunks.push(local, nameBuf, comp);
    offset += local.length + nameBuf.length + comp.length;
    const cd = Buffer.alloc(46);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(0x0800, 8);
    cd.writeUInt16LE(method, 10);
    cd.writeUInt16LE(dosTime, 12);
    cd.writeUInt16LE(dosDate, 14);
    cd.writeUInt32LE(crc, 16);
    cd.writeUInt32LE(comp.length, 20);
    cd.writeUInt32LE(e.data.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt16LE(0, 30);
    cd.writeUInt16LE(0, 32);
    cd.writeUInt16LE(0, 34);
    cd.writeUInt16LE(0, 36);
    cd.writeUInt32LE(e.dir ? 0x10 : 0, 38);
    cd.writeUInt32LE(e.offset, 42);
    central.push(cd, nameBuf);
  }
  const cdSize = central.reduce(function (n, b) { return n + b.length; }, 0);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cdSize, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  fs.mkdirSync(path.dirname(zipFile), { recursive: true });
  const tmp = zipFile + '.tmp';
  const fd = fs.openSync(tmp, 'w');
  try {
    for (const c of chunks) fs.writeSync(fd, c);
    for (const c of central) fs.writeSync(fd, c);
    fs.writeSync(fd, eocd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmp, zipFile);
  return entries.length;
}

function readZipNames(zipFile) {
  let buf;
  try { buf = fs.readFileSync(zipFile); } catch (e) { return null; }
  if (buf.length < 22) return null;
  let eocd = -1;
  const lower = Math.max(0, buf.length - 66000);
  for (let i = buf.length - 22; i >= lower; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return null;
  let count, cdOffset;
  try {
    count = buf.readUInt16LE(eocd + 10);
    cdOffset = buf.readUInt32LE(eocd + 16);
  } catch (e) { return null; }
  const names = [];
  let p = cdOffset;
  try {
    for (let i = 0; i < count; i++) {
      if (buf.readUInt32LE(p) !== 0x02014b50) return null;
      const nameLen = buf.readUInt16LE(p + 28);
      const extraLen = buf.readUInt16LE(p + 30);
      const commentLen = buf.readUInt16LE(p + 32);
      names.push(buf.toString('utf8', p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
    }
  } catch (e) { return null; }
  return names;
}

function verify(list, dict) {
  const problems = [];
  const items = (list || []).filter(function (x) { return x && typeof x.dp === 'string' && Array.isArray(x.mc); });
  const mcSet = new Set();
  for (const item of items) for (const mc of item.mc) mcSet.add(mc);
  const versions = Array.from(mcSet).sort(cmp);
  let achFiles = 0, translateLeft = 0, zipCount = 0;
  for (const mc of versions) {
    const src = path.join(SOURCE_DIR, mc);
    const meta = readJson(path.join(src, 'pack.mcmeta'), null);
    if (!meta || !meta.pack) problems.push('源码缺少 pack.mcmeta: ' + mc);
    let products = [];
    try { products = fs.readdirSync(path.join(PRODUCT_DIR, mc)).filter(function (n) { return /\.zip$/i.test(n); }); }
    catch (e) { problems.push('成品目录不可读: ' + mc); }
    if (!products.length) problems.push('成品缺少 zip: ' + mc);
    for (const zipName of products) {
      zipCount++;
      const names = readZipNames(path.join(PRODUCT_DIR, mc, zipName));
      if (!names) { problems.push('zip 损坏: ' + mc + '/' + zipName); continue; }
      if (names.indexOf('pack.mcmeta') < 0) problems.push('zip 根目录缺少 pack.mcmeta: ' + mc + '/' + zipName);
      if (!names.some(function (n) { return /^data[\\/].+[\\/]advancements?[\\/]/i.test(n) && /\.json$/i.test(n); })) {
        problems.push('zip 缺少成就文件: ' + mc + '/' + zipName);
      }
    }
    for (const file of walk(src)) {
      if (!/\.json$/i.test(file) || file.indexOf('advancement') < 0) continue;
      achFiles++;
      const data = readJson(file, null);
      if (!data || typeof data !== 'object') continue;
      (function scan(o) {
        if (!o || typeof o !== 'object') return;
        if (Array.isArray(o)) { o.forEach(scan); return; }
        if (typeof o.translate === 'string') {
          const t = o.translate.trim();
          if (t && !dict[t] && !/[\u4e00-\u9fff]/.test(t) && !/^%[0-9]/.test(t) && !/^\w+\.\w+\./.test(t)) translateLeft++;
        }
        Object.values(o).forEach(scan);
      })(data);
    }
  }
  return { versions: versions.length, achFiles: achFiles, zipCount: zipCount, translateLeft: translateLeft, problems: problems };
}

function repack(list) {
  const results = [];
  for (const item of list || []) {
    for (const mc of item.mc || []) {
      const src = path.join(SOURCE_DIR, mc);
      const dstDir = path.join(PRODUCT_DIR, mc);
      if (!fs.existsSync(src)) { results.push([mc, 'skip', '源码缺失']); continue; }
      let existing = [];
      try { existing = fs.readdirSync(dstDir).filter(function (n) { return /\.zip$/i.test(n); }); } catch (e) {}
      const name = existing[0] || ('BACAP-' + item.dp + '-zh_cn.zip');
      const zip = path.join(dstDir, name);
      try {
        const n = writeZip(src, zip);
        const names = readZipNames(zip);
        if (!names || names.indexOf('pack.mcmeta') < 0) throw new Error('校验失败');
        results.push([mc, 'ok', n + ' 项']);
      } catch (e) {
        results.push([mc, 'fail', String((e && e.message) || e).slice(0, 80)]);
      }
    }
  }
  return results;
}

function download(target, list) {
  const results = [];
  const dir = path.resolve(target);
  try { fs.mkdirSync(dir, { recursive: true }); } catch (e) { throw new Error('无法创建下载目录: ' + dir); }
  for (const item of list || []) {
    const file = item.files && item.files[0];
    if (!file || !file.url) { results.push([item.dp, 'skip', '无下载地址']); continue; }
    const name = path.basename(String(file.filename || ('BACAP-' + item.dp + '.zip'))).replace(/[^\w.\- ()']/g, '_');
    const dest = path.join(dir, name);
    let ok = false, last = '';
    for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
      try {
        cp.execFileSync('curl', ['-fL', '-sS', '--retry', '2', '-m', '300', '-o', dest, String(file.url)], { stdio: 'pipe', timeout: 330000 });
        const size = fs.statSync(dest).size;
        const expected = Number(file.size);
        if (expected && Math.abs(size - expected) > Math.max(1024, expected * 0.01)) {
          last = '大小不符 ' + size + '/' + expected;
          try { fs.unlinkSync(dest); } catch (e2) {}
        } else ok = true;
      } catch (e) { last = String((e && e.message) || e).slice(0, 80); }
    }
    results.push([item.dp, ok ? 'ok' : 'fail', ok ? name : last]);
  }
  return results;
}

function main() {
  const args = process.argv.slice(2);
  const cmd = (args[0] || 'verify').toLowerCase();
  const list = readJson(LIST_FILE, []);
  const dict = readJson(DICT_FILE, {});
  if (!Array.isArray(list) || !list.length) throw new Error('download_list.json 无效或为空');
  if (!dict || typeof dict !== 'object' || !Object.keys(dict).length) throw new Error('trans_dict.json 无效或为空');
  if (cmd === 'verify') {
    const r = verify(list, dict);
    console.log('MC版本:', r.versions, '| 成就JSON:', r.achFiles, '| zip:', r.zipCount, '| 未翻译残留:', r.translateLeft);
    console.log('问题数:', r.problems.length);
    r.problems.slice(0, 30).forEach(function (p) { console.log('  - ' + p); });
    if (r.problems.length || r.translateLeft) process.exitCode = 1;
  } else if (cmd === 'repack') {
    const r = repack(list);
    r.forEach(function (x) { console.log(x[0], x[1], x[2]); });
    if (r.some(function (x) { return x[1] === 'fail'; })) process.exitCode = 1;
  } else if (cmd === 'localize') {
    if (!args[1] || !args[2]) throw new Error('用法: node bacap.js localize <输入目录> <输出目录> [描述]');
    const s = localize(args[1], args[2], args[3] || '', list, dict);
    console.log('文本节点:', s.total, '| 已翻译:', s.done, '| 未命中:', s.miss, '| 修改文件:', s.files);
    if (s.samples.length) console.log('未命中示例:', s.samples.slice(0, 10).join(' | '));
  } else if (cmd === 'download') {
    const r = download(args[1] || path.join(WORK, '原始包'), list);
    r.forEach(function (x) { console.log(x[0], x[1], x[2]); });
    if (r.some(function (x) { return x[1] === 'fail'; })) process.exitCode = 1;
  } else {
    console.log('用法: node bacap.js <verify|repack|localize|download> [参数]');
    process.exitCode = 1;
  }
}

try { main(); } catch (e) { console.error('错误:', String((e && e.message) || e)); process.exitCode = 1; }
