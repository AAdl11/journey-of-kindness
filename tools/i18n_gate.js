#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════════════
   JOK localization gate — smallest repeatable check that player-facing text
   is trilingual (zh / en / es), uses the canonical Ataraxy naming, contains
   no forbidden name variants, and that every inline script still parses.

   Run:  node tools/i18n_gate.js          (exit 0 = pass, 1 = fail)

   Canonical transition name (owner-approved):
     EN  Ataraxy Portico · ZH 靜心之門 · ES Portal de la Serenidad
   ═══════════════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const failures = [];
let checks = 0;
function ok(cond, msg) { checks++; if (!cond) { failures.push(msg); console.log('  ✗ ' + msg); } }
function read(rel) { return fs.readFileSync(path.join(ROOT, rel), 'utf8'); }
function stripComments(html) { return html.replace(/<!--[\s\S]*?-->/g, ''); }

/* Player text that never received data-* attributes used to be invisible to
   this gate. Require every visible Level 6 text node to be either trilingual
   or explicitly marked as a stable proper name, score, or FOL expression. */
function findUnmarkedVisibleText(source) {
    const body = (source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i) || [,''])[1]
        .replace(/<!--([\s\S]*?)-->/g, '')
        .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    const tokenRe = /<\/?[a-zA-Z][^<>"']*(?:"[^"]*"[^<>"']*|'[^']*'[^<>"']*)*>|[^<]+/g;
    const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
    const stack = [], gaps = [];
    for (const token of body.match(tokenRe) || []) {
        if (!token.startsWith('<')) {
            const text = token.replace(/\s+/g, ' ').trim();
            if (text && /[A-Za-z\u3400-\u9fff]/.test(text) && !stack.some(item => item.marked)) gaps.push(text);
            continue;
        }
        const end = token.match(/^<\/([a-zA-Z0-9-]+)/);
        if (end) {
            for (let i = stack.length - 1; i >= 0; i--) {
                if (stack[i].tag === end[1].toLowerCase()) { stack.length = i; break; }
            }
            continue;
        }
        const start = token.match(/^<([a-zA-Z0-9-]+)/);
        if (!start) continue;
        const tag = start[1].toLowerCase();
        const marked = /\bdata-es="[^"]+"/.test(token) || /\bdata-i18n-static="[^"]+"/.test(token);
        if (!voidTags.has(tag) && !/\/>$/.test(token)) stack.push({ tag, marked });
    }
    return gaps;
}

/* HTML tag scanner that respects quoted '>' inside attribute values */
const TAG_RE = /<[a-zA-Z][^<>"']*(?:"[^"]*"[^<>"']*|'[^']*'[^<>"']*)*>/g;

const LEVELS = ['level1', 'level2', 'level3', 'level4', 'level5', 'level6', 'level7'];
const ATTR_LEVELS = ['level1', 'level2', 'level3', 'level4', 'level5', 'level6'];

/* ── 1. data-attribute completeness: zh + en present ⇒ es present ───────── */
for (const lvl of ATTR_LEVELS) {
    const html = read(lvl + '/index.html');
    let pairs = 0, missing = 0;
    for (const tag of html.match(TAG_RE) || []) {
        const hasZh = /data-zh="/.test(tag), hasEn = /data-en="/.test(tag);
        if (!hasZh && !hasEn) continue;
        pairs++;
        const es = tag.match(/data-es="([^"]*)"/);
        if (!es || es[1].trim() === '') {
            missing++;
            if (missing <= 3) console.log('    · missing/empty data-es in ' + lvl + ': ' + tag.slice(0, 90));
        }
    }
    ok(missing === 0, lvl + ': ' + missing + ' of ' + pairs + ' translatable elements lack Spanish');
    console.log('  ' + lvl + ': ' + pairs + ' translatable elements, all trilingual: ' + (missing === 0 ? 'YES' : 'NO'));
}

/* ── 1b. Level 6 raw-text and dynamic-engine coverage ──────────────────── */
{
    const html = read('level6/index.html');
    const gaps = findUnmarkedVisibleText(html);
    ok(gaps.length === 0, 'level6: ' + gaps.length + ' visible text nodes bypass localization: ' + gaps.slice(0, 5).join(' | '));
    ok(/es:\s*\{\s*query:\s*'Consulta',\s*result:\s*'Resultado',\s*analysis:\s*'Análisis',\s*hypothesis:\s*'Hipótesis'\s*\}/.test(html),
       'level6: dynamic FOL engine labels lack complete Spanish');
    for (const phrase of ['Con el tiempo, podemos forjar un gran carácter, alcanzar un gran éxito y cultivar una gran virtud.',
            'Apreciar a los demás es dignificarnos a nosotros mismos.',
            'Maestra Cheng Yen, Aforismos Jing Si']) {
        ok(html.includes(phrase), 'level6: missing Spanish reflective text: ' + phrase);
    }
}

/* ── 1c. hardcoded Chinese on every page (12/13) ────────────────────────
   Level 4's stat labels, 「難度:」 and the AI Demo button showed Chinese in
   EN/ES because they were plain text with no data-* attributes, or a JS
   string literal written straight into innerHTML. Check 1 only looks at
   elements that already have data-zh/data-en, so it never saw them.
   This scan flags, on every page:
     · a visible text node with Chinese that has no translated ancestor
       (data-es, data-i18n-static, class text-zh / text-zh-inline / chinese,
       lang="zh"); the 中 / 中文 language buttons are exempt;
     · a title / aria-label / placeholder / alt with Chinese and no English;
     · an inline-script  .innerHTML / .textContent / .innerText = '…中文…';
   Known items are listed below by exact text with a reason. Anything new
   fails the gate. PENDING items wait for owner wording and print a warning
   (none left after the 12/13 evening wording). A title / aria-label /
   placeholder / alt counts as translated when the element also carries
   data-<attr>-es (Level 1's control tooltips use data-title-en/zh/es).
   RUNTIME items are placeholders that script replaces before they show in
   EN/ES (checked by an EN/ES browser walk on 12/13). */
const CJK_PAGES = ['index.html', 'gallery.html', 'outro.html', 'level1/index.html', 'level2/index.html',
    'level3/index.html', 'level4/index.html', 'level5/index.html', 'level6/index.html',
    'level7/index.html', 'level8/index.html'];
const CJK_KNOWN = {
    'gallery.html': {
        'text: Happy Campus 幸福校園': 'DESIGN bilingual place tag',
        'text: Happy Community 幸福社區': 'DESIGN bilingual place tag',
        'text: Happy Family 幸福家庭': 'DESIGN bilingual place tag',
    },
    'outro.html': {
        'text: © 2026 Mei Hsien Hsu 許美嫻 · AI Certificate, Las Positas College': 'DESIGN credit, name',
        'text: Journey of Kindness 善的旅程': 'DESIGN bilingual title',
    },
    'level1/index.html': {
        'text: 準備...': 'RUNTIME breath counter',
    },
    'level2/index.html': {
        'text: 分數 +30': 'RUNTIME checkout result, set per language by script',
        'text: 「下一位得獎者是...」': 'RUNTIME principal speech',
        'text: ✓ 全勤出席 180 天！': 'RUNTIME certificate line',
        'text: 「我想要文具！」': 'RUNTIME student wish',
        'text: 空的 - 點擊上方商品！': 'RUNTIME cart',
        'text: 等待選擇...': 'RUNTIME AI suggestion',
        'text: 聽聽每位學生想要什麼！': 'RUNTIME hint',
        'text: 準備...': 'RUNTIME breath counter',
        'text: 「人的觀念不正，就不能正業；觀念如果偏差，所做的事也會錯誤」': 'DESIGN 靜思語 original',
        'text: — 證嚴法師靜思語': 'DESIGN credit, not touched',
    },
    'level3/index.html': {
        'text: 跟隨呼吸...': 'RUNTIME breath label',
    },
    'level4/index.html': {
        'text: 🟢 進行中': 'RUNTIME status',
    },
    'level5/index.html': {
        'text: 分數 +30': 'RUNTIME visit result, set per language by script',
        'text: 第': 'RUNTIME round counter',
        'text: 回合，共 3 回合': 'RUNTIME round counter',
        'text: 你已選了': 'RUNTIME selection counter',
        'text: 位，今天最多可以拜訪': 'RUNTIME selection counter',
        'text: 位。': 'RUNTIME selection counter',
        'text: 「付出勞力又歡喜，便叫做『喜捨』」': 'DESIGN 靜思語 original',
        'text: — 證嚴法師 靜思語': 'DESIGN credit, not touched',
    },
};
function findHardcodedChinese(src) {
    const CJK = /[㐀-鿿]/, LANG_BTN = /^(中|中文|繁中|繁體中文)$/;
    const body = (src.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i) || [,''])[1]
        .replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
    const tokenRe = /<\/?[a-zA-Z][^<>"']*(?:"[^"]*"[^<>"']*|'[^']*'[^<>"']*)*>|[^<]+/g;
    const voidTags = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
    const stack = [], gaps = [];
    for (const tok of body.match(tokenRe) || []) {
        if (!tok.startsWith('<')) {
            const t = tok.replace(/\s+/g, ' ').trim();
            if (t && CJK.test(t) && !LANG_BTN.test(t) && !stack.some(s => s.marked)) gaps.push('text: ' + t);
            continue;
        }
        const end = tok.match(/^<\/([a-zA-Z0-9-]+)/);
        if (end) { for (let i = stack.length - 1; i >= 0; i--) if (stack[i].tag === end[1].toLowerCase()) { stack.length = i; break; } continue; }
        const st = tok.match(/^<([a-zA-Z0-9-]+)/); if (!st) continue;
        const tag = st[1].toLowerCase();
        const marked = /\bdata-es="[^"]+"/.test(tok) || /\bdata-i18n-static="[^"]+"/.test(tok)
            || /\bclass="[^"]*\b(text-zh|text-zh-inline|chinese)\b/.test(tok) || /\blang="zh/.test(tok);
        for (const a of ['title', 'aria-label', 'placeholder', 'alt']) {
            const m = tok.match(new RegExp('\\b' + a + '="([^"]*)"'));
            if (m && CJK.test(m[1]) && !/[A-Za-z]{3}/.test(m[1]) && !/\bdata-i18n-static="/.test(tok)
                && !new RegExp('\\bdata-' + a + '-es="[^"]+"').test(tok)) gaps.push('@' + a + ': ' + m[1]);
        }
        if (!voidTags.has(tag) && !/\/>$/.test(tok)) stack.push({ tag, marked });
    }
    const code = [...src.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join('\n');
    const re = /\.(innerHTML|textContent|innerText)\s*=\s*(['"`])((?:\\.|(?!\2)[^\\])*)\2\s*;/g; let m;
    while ((m = re.exec(code))) if (CJK.test(m[3].replace(/\$\{[^}]*\}/g, ''))) gaps.push('script ' + m[1] + '= ' + m[3]);
    return gaps;
}
{
    let pending = 0;
    for (const pg of CJK_PAGES) {
        const known = CJK_KNOWN[pg] || {};
        const found = findHardcodedChinese(read(pg));
        const unknown = [...new Set(found.filter(g => !(g in known)))];
        ok(unknown.length === 0, pg + ': ' + unknown.length + ' hardcoded Chinese item(s) with no EN/ES: ' + unknown.slice(0, 5).join(' | '));
        for (const g of new Set(found)) if (/^PENDING/.test(known[g] || '')) { pending++; console.log('    ! pending owner wording ' + pg + ' ' + g); }
    }
    console.log('  hardcoded-Chinese scan: ' + CJK_PAGES.length + ' pages, ' + pending + ' item(s) waiting for owner wording');
}

/* ── 2. canonical Ataraxy naming present in every level ─────────────────── */
for (const lvl of LEVELS) {
    const html = read(lvl + '/index.html');
    ok(html.includes('Ataraxy Portico'), lvl + ': canonical English name "Ataraxy Portico" missing');
    ok(html.includes('靜心之門'), lvl + ': canonical Chinese name 靜心之門 missing');
    ok(html.includes('Portal de la Serenidad'), lvl + ': canonical Spanish name "Portal de la Serenidad" missing');
}

/* ── 3. forbidden variants absent from player-facing text ───────────────── */
const FORBIDDEN = [
    [/Portal de(?! la) Serenidad/, 'short Spanish variant "Portal de Serenidad"'],
    [/Puerta de la Serenidad/, 'variant "Puerta de la Serenidad"'],
    [/Gate of (Serenity|Stillness)/, 'non-canonical English gate name'],
];
for (const lvl of LEVELS.concat(['.'])) {
    const html = stripComments(read((lvl === '.' ? '' : lvl + '/') + 'index.html'));
    for (const [re, label] of FORBIDDEN)
        ok(!re.test(html), (lvl === '.' ? 'homepage' : lvl) + ': forbidden ' + label);
    /* Two-language currentLang ternaries silently drop Spanish. A conditional
       on 'zh'/'en' is only acceptable when 'es' is handled within the same
       expression — checked in a 500-char window after the match. */
    const ternary = /currentLang\s*===?\s*'(?:zh|en)'\s*\n?\s*\?/g;
    let m, bad = 0;
    while ((m = ternary.exec(html)) !== null) {
        const windowText = html.slice(m.index, m.index + 500);
        if (!/currentLang\s*===?\s*'es'|\bes\s*:/.test(windowText)) {
            bad++;
            if (bad <= 3) console.log('    · es-less ternary in ' + (lvl === '.' ? 'homepage' : lvl) + ': ' + windowText.slice(0, 80).replace(/\n/g, ' '));
        }
    }
    ok(bad === 0, (lvl === '.' ? 'homepage' : lvl) + ': ' + bad + ' currentLang ternaries do not handle Spanish');
}

/* ── 3b. 12/28 A1: the per-run score is not an Elo rating ────────────────
   The badge was labelled ELO but only adds fixed bonuses (no opponent, no
   expected score), and Level 2 claimed AlphaGo used it. Player-facing text
   on every page and every shared string file must not bring either back. */
{
    const files = ['index.html', 'gallery.html', 'outro.html', 'feedback/index.html', 'feedback/app.js',
        'level8/strings.js', 'assets/js/l1-dojo.js']
        .concat(['level1', 'level2', 'level3', 'level4', 'level5', 'level6', 'level7', 'level8'].map(l => l + '/index.html'));
    const noComments = src => stripComments(src).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    for (const f of files) {
        if (!fs.existsSync(path.join(ROOT, f))) continue;
        const text = noComments(read(f));
        ok(!/\bELO\b|\bElo\b/.test(text), f + ': "ELO" is back in player-facing text (it is a per-run score, call it 分數 / Score / Puntos)');
        ok(!/AlphaGo/.test(text), f + ': "AlphaGo" claim is back in player-facing text');
    }
}

/* ── 4. every inline script still parses (node --check) ─────────────────── */
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jok-i18n-'));
for (const lvl of LEVELS.concat(['.'])) {
    const html = read((lvl === '.' ? '' : lvl + '/') + 'index.html');
    const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
    scripts.forEach(([, code], i) => {
        const f = path.join(tmp, (lvl === '.' ? 'home' : lvl) + '-' + i + '.js');
        fs.writeFileSync(f, code);
        let parses = true;
        try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
        catch (e) { parses = false; console.log('    · ' + String(e.stderr).split('\n')[0]); }
        ok(parses, (lvl === '.' ? 'homepage' : lvl) + ' inline script #' + i + ' does not parse');
    });
}

/* ── 5. Level 5 data model: every {en, zh} leaf carries es ──────────────── */
{
    const html = read('level5/index.html');
    const code = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(m => m[1]).join('\n')
        /* vm quirk: top-level const/let never lands on the context object.
           Rewriting this one declaration to var (test copy only) exposes it. */
        .replace(/\bconst characters\b/, 'var characters');
    const stubEl = () => ({ classList: { add() {}, remove() {}, toggle() {}, contains: () => false },
        style: {}, textContent: '', innerHTML: '', setAttribute() {}, getAttribute: () => null,
        play: () => ({ catch() {} }), pause() {}, addEventListener() {} });
    const ctx = vm.createContext({
        document: { addEventListener() {}, getElementById: stubEl, querySelectorAll: () => [] },
        window: { location: {} }, console,
        /* the page loads this as <script src>; give the vm the same module */
        L5BayesNet: require(require('path').join(__dirname, '..', 'assets', 'js', 'l5-bayes-net.js')),
    });
    vm.runInContext(code, ctx);
    let leaves = 0, bad = [];
    (function walk(v, trail) {
        if (Array.isArray(v)) return v.forEach((x, i) => walk(x, trail + '[' + i + ']'));
        if (v && typeof v === 'object') {
            const keys = Object.keys(v);
            if (keys.includes('en') && keys.includes('zh')) {
                leaves++;
                const es = v.es;
                const lenOk = !Array.isArray(v.en) ||
                    (Array.isArray(es) && es.length === v.en.length && es.length === v.zh.length);
                if (es === undefined || es === '' || !lenOk) bad.push(trail);
            }
            keys.forEach(k => walk(v[k], trail + '.' + k));
        }
    })(ctx.characters, 'characters');
    ok(Array.isArray(ctx.characters) && ctx.characters.length === 5, 'level5: characters data loads in vm');
    ok(bad.length === 0, 'level5: ' + bad.length + ' localized data leaves lack matching es: ' + bad.slice(0, 4).join(', '));
    console.log('  level5 data model: ' + leaves + ' localized leaves, all with es: ' + (bad.length === 0 ? 'YES' : 'NO'));
}

/* ── 6. homepage spans and Level 7 dictionaries stay balanced ───────────── */
{
    const home = read('index.html');
    const c = cls => (home.match(new RegExp('class="[^"]*\\b' + cls + '\\b', 'g')) || []).length;
    ok(c('text-en') === c('text-zh') && c('text-zh') === c('text-es'),
       'homepage: text-en/zh/es span counts differ (' + c('text-en') + '/' + c('text-zh') + '/' + c('text-es') + ')');
    const l7 = read('level7/index.html');
    const k = key => (l7.match(new RegExp('\\b' + key + ':', 'g')) || []).length;
    ok(k('en') === k('zh') && k('zh') === k('es'),
       'level7: en/zh/es dictionary key counts differ (' + k('en') + '/' + k('zh') + '/' + k('es') + ')');
}

console.log('──────────────────────────────────────────');
if (failures.length === 0) {
    console.log('I18N GATE PASSED — ' + checks + ' checks');
    process.exit(0);
}
console.log('I18N GATE FAILED — ' + failures.length + ' of ' + checks + ' checks');
process.exit(1);
