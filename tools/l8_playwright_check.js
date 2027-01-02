#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════════════
   JOK Level 8 · real-browser release check (Blueprint Steps 8 & 10)
   Chromium (Playwright) plays all three acts end-to-end, portrait 390×844
   and phone-landscape 844×390:
     · zero page JS errors (third-party resource fetch failures excluded)
     · no horizontal clipping on any screen
     · complete scripted playthrough: Act 1 predict → tree, Act 2 prune +
       ordering toggle, Act 3 pick first, then ghost rehearsals → finish
     · all ten approved art assets are rendered by their intended scene hooks
     · touch targets ≥ 44 px, Spanish selection never blank

   Run:  node tools/l8_playwright_check.js       (exit 0 = pass)
   ═══════════════════════════════════════════════════════════════════════════ */
'use strict';
const path = require('path');
const { chromium } = require('playwright');

const URL = 'file://' + path.join(__dirname, '..', 'level8', 'index.html') + '?uitest=1';
let passed = 0, failed = 0;
const failures = [];
function ok(cond, name) { if (cond) passed++; else { failed++; failures.push(name); console.log('  ✗ FAIL  ' + name); } }

async function noOverflow(page, label) {
    const o = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
    }));
    ok(o.sw <= o.cw + 1, label + ': no horizontal clipping (scrollWidth ' + o.sw + ' ≤ ' + o.cw + ')');
}

async function playthrough(browser, viewport, label) {
    console.log('· ' + label + ' (' + viewport.width + '×' + viewport.height + ')');
    const ctx = await browser.newContext({ viewport, hasTouch: true });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => {
        if (m.type() === 'error' && !/Failed to load resource|net::|ERR_/.test(m.text()))
            errors.push('console: ' + m.text());
    });
    await page.goto(URL, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    await noOverflow(page, label + ' intro');

    /* Spanish never blank */
    await page.click('button[data-lang="es"]');
    const blank = await page.evaluate(() =>
        [...document.querySelectorAll('[data-str]')].filter(el => el.textContent.trim() === '').length);
    ok(blank === 0, label + ': Spanish leaves zero blank strings');
    const startText = await page.textContent('#btn-start');
    ok(/misión/i.test(startText), label + ': Spanish start button reads "' + startText.trim() + '"');
    await page.click('button[data-lang="zh-Hant"]');

    /* touch targets */
    const box = await (await page.$('#btn-start')).boundingBox();
    ok(box.height >= 44, label + ': start button ≥ 44px (' + Math.round(box.height) + ')');

    /* ── Act 1: optimal line with prediction ── */
    await page.click('#btn-start');
    await page.waitForSelector('#btn-guide-go', { state: 'visible', timeout: 5000 });
    await noOverflow(page, label + ' guide');
    await page.click('#btn-guide-go');
    await page.waitForSelector('#tile-1-2.tap-target', { timeout: 5000 });
    await noOverflow(page, label + ' act1 board');
    const act1Art = await page.evaluate(() => ({
        bg: getComputedStyle(document.getElementById('screen-act')).backgroundImage,
        pawn: getComputedStyle(document.getElementById('pawn')).backgroundImage,
        house: getComputedStyle(document.querySelector('.house-art')).backgroundImage,
        badge: getComputedStyle(document.querySelector('.need-badge')).backgroundImage,
        totem: getComputedStyle(document.querySelector('.totem-art')).backgroundImage,
        fog: getComputedStyle(document.getElementById('fog-veil')).backgroundImage,
    }));
    for (const [hook, file] of Object.entries({
        bg: 'l8_bg_grove.png', pawn: 'l8_volunteer_sheet.png',
        house: 'l8_house_marker_sheet.png', badge: 'l8_need_badges.png',
        totem: 'l8_engine_totem_sheet.png', fog: 'l8_fog_overlay.png',
    })) ok(act1Art[hook].includes(file), label + ': rendered art ' + file);
    await page.click('#tile-1-2');                       /* MOVE E */
    await page.waitForSelector('#chip-pass', { timeout: 5000 });
    ok(true, label + ': Act 1 prediction prompt appeared');
    await page.click('#chip-edge');                      /* predict the road-cut */
    await page.waitForSelector('#tile-0-2.tap-target', { timeout: 8000 });
    const roadArt = await page.evaluate(() => {
        const bar = document.querySelector('.edge-bar:not(.predictable)');
        return bar ? getComputedStyle(bar).backgroundImage : '';
    });
    ok(roadArt.includes('l8_roadblock.png'), label + ': rendered art l8_roadblock.png');
    await page.click('#tile-0-2');                       /* MOVE N onto H_A */
    await page.waitForSelector('.tile.serve-target', { timeout: 8000 });   /* serving = tapping the household tile */
    const wrongTapShrugged = await page.evaluate(() => {
        const before = document.getElementById('pawn').style.left;
        document.getElementById('tile-1-1').click();     /* MOVE illegal under urgency */
        return document.getElementById('pawn').style.left === before;
    });
    ok(wrongTapShrugged, label + ': urgency rule blocks moving off the need-3 tile');
    await page.click('.tile.serve-target');
    await page.waitForSelector('#result-overlay.open', { timeout: 8000 });
    const resultTitle = await page.textContent('#result-title');
    ok(resultTitle.length > 0, label + ': Act 1 result shown (' + resultTitle.trim() + ')');
    await page.click('#result-btn-0');                   /* see the whole tree */
    await page.waitForSelector('#tree-svg', { timeout: 8000 });
    const circles = await page.$$eval('#tree-svg circle', els => els.length);
    ok(circles === 122, label + ': complete tree renders all 122 nodes (' + circles + ')');
    const nodeArt = await page.$$eval('#tree-svg image', els =>
        els.some(el => (el.getAttribute('href') || '').includes('l8_tree_node_sheet.png')));
    ok(nodeArt, label + ': rendered art l8_tree_node_sheet.png');
    await noOverflow(page, label + ' tree view');

    /* ── Act 2: prune prediction + reveal + ordering toggle ── */
    await page.click('#btn-to-act2');
    await page.waitForSelector('#branch-stop', { timeout: 5000 });
    await page.click('#branch-stop');                    /* answer: the rest need not be checked */
    await page.waitForSelector('#btn-to-act3', { timeout: 10000 });
    const counter = await page.textContent('#tree-counter');
    ok(/68/.test(counter), label + ': explored-node counter shows 68 (' + counter.trim() + ')');
    const pruned = await page.$$eval('#tree-svg circle[opacity]', els => els.length);
    ok(pruned > 0, label + ': pruned branches visibly grayed (' + pruned + ' nodes)');
    const scissors = await page.evaluate(() => document.getElementById('tree-svg').textContent.includes('✂️'));
    ok(scissors, label + ': ✂️ marks the cutoffs');
    await page.click('#btn-engineer');                   /* the ordering comparison now lives in "Show the math" */
    await page.waitForSelector('#btn-order-toggle', { state: 'visible', timeout: 5000 });
    const t1 = await page.textContent('#btn-order-toggle');
    await page.click('#btn-order-toggle');
    const t2 = await page.textContent('#btn-order-toggle');
    await page.click('#btn-engineer');                   /* close the panel again */
    ok(t1 !== t2 && /62/.test(t2), label + ': ordering toggle shows the second count (' + t2.trim() + ')');

    /* ── Act 3: one tap per step. The player picks, the ghost volunteers rehearse, the move is played (board 1/2 08:10) ── */
    await page.click('#btn-to-act3');
    await page.waitForSelector('#tile-2-2', { timeout: 5000 });
    await noOverflow(page, label + ' act3 board');
    /* ?uitest=1 is REDUCED: the ghosts stay on screen only ~10 ms before the move is
       played, too short to poll. Record every ghost the page draws instead. */
    await page.evaluate(() => {
        window.__l8Ghosts = { seen: 0, art: '' };
        new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => {
            if (n.nodeType === 1 && n.classList.contains('ghost')) {
                window.__l8Ghosts.seen++;
                if (!window.__l8Ghosts.art) window.__l8Ghosts.art = getComputedStyle(n).backgroundImage;
            }
        }))).observe(document.getElementById('board'), { childList: true, subtree: true });
    });
    let ghostBeforePick = false;
    let taps = 0, oneTapMoves = 0, pickLineShown = 0, ghostTurns = 0;
    for (let turn = 0; turn < 30; turn++) {
        const done = await page.$('#result-overlay.open');
        if (done) break;
        try {
            await page.waitForSelector('#btn-wait:not([disabled])', { timeout: 20000 });
        } catch (e) {
            const finished = await page.$('#result-overlay.open');
            if (finished) break;
            throw e;
        }
        /* Before the player has chosen, nothing is simulated and no ghost is drawn. */
        if (await page.$('.ghost')) ghostBeforePick = true;
        const seenBefore = await page.evaluate(() => window.__l8Ghosts.seen);
        const plyBefore = await page.evaluate(() => ply);
        /* One tap per step: the first lit tile, otherwise wait. No second button. */
        const tile = await page.$('.tile.tap-target');
        if (tile) await tile.click(); else await page.click('#btn-wait');
        taps++;
        await page.waitForFunction(b => ply > b || !!document.querySelector('#result-overlay.open'), plyBefore, { timeout: 20000 });
        oneTapMoves++;
        const after = await page.evaluate(() => ({
            seen: window.__l8Ghosts.seen,
            line: (document.getElementById('pick-line') || {}).textContent || '',
        }));
        if (after.seen > seenBefore) ghostTurns++;
        if (after.line.trim()) pickLineShown++;
        await page.waitForTimeout(150);
    }
    const ghosts = await page.evaluate(() => window.__l8Ghosts);
    const sawGhost = ghosts.seen > 0;
    const sawGhostArt = ghosts.art.includes('l8_ghost_volunteer_sheet.png');
    ok(taps > 0 && oneTapMoves === taps, label + ': every Act 3 step is played with one tap (' + oneTapMoves + '/' + taps + ')');
    ok(ghostTurns === taps, label + ': the ghost volunteers rehearse after every pick (' + ghostTurns + '/' + taps + ')');
    ok(pickLineShown === taps, label + ': the pick line is shown after every step (' + pickLineShown + '/' + taps + ')');
    ok(!ghostBeforePick, label + ': no ghost on the board before the player picks');
    ok(sawGhost, label + ': ghost volunteers rehearsed routes');
    ok(sawGhostArt, label + ': rendered art l8_ghost_volunteer_sheet.png');
    await page.waitForSelector('#result-overlay.open', { timeout: 30000 });
    ok(true, label + ': Act 3 reached terminal');
    await page.click('#result-btn-0');
    await page.waitForSelector('#screen-finish.active', { timeout: 5000 });
    ok(true, label + ': finish screen reached — all three acts playable');
    const finishBg = await page.evaluate(() => getComputedStyle(document.getElementById('screen-finish')).backgroundImage);
    ok(finishBg.includes('l8_bg_park.png'), label + ': rendered art l8_bg_park.png');
    await noOverflow(page, label + ' finish');

    ok(errors.length === 0, label + ': zero runtime JS errors' + (errors.length ? ' — ' + errors.slice(0, 3).join(' | ') : ''));
    await ctx.close();
}

(async () => {
    const browser = await chromium.launch();
    try {
        await playthrough(browser, { width: 390, height: 844 }, 'portrait');
        await playthrough(browser, { width: 844, height: 390 }, 'landscape');
    } catch (e) {
        failed++;
        failures.push('run aborted: ' + e.message);
        console.log('  ✗ ABORT  ' + e.message);
    }
    await browser.close();
    console.log('──────────────────────────────────────────');
    if (failed === 0) { console.log('L8 BROWSER GATE PASSED — ' + passed + ' checks'); process.exit(0); }
    console.log('L8 BROWSER GATE FAILED — ' + failed + ' of ' + (passed + failed));
    process.exit(1);
})();
