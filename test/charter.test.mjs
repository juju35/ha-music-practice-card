import assert from "node:assert/strict";
import { test } from "node:test";
import * as csstree from "css-tree";
import { distCode, mod } from "./source.mjs";

const { MP_CSS, musicScene } = mod;

test("all CSS rules parse cleanly with css-tree", () => {
  const errors = [];
  csstree.parse(MP_CSS, { onParseError: (err) => errors.push(err.message) });
  assert.deepEqual(errors, []);
});

test("charter: no filled buttons, 10 px tiles, 90 px banner, 40 px badge", () => {
  const ast = csstree.parse(MP_CSS);
  let buttonTransparent = false;
  let hoverTintOk = false;
  let tileRadiusOk = false;
  let bannerHeightOk = false;
  let badgeSizeOk = false;

  csstree.walk(ast, {
    visit: "Rule",
    enter(node) {
      const sel = csstree.generate(node.prelude);
      const block = csstree.generate(node.block);
      if (sel === "button" && block.includes("background:transparent")) buttonTransparent = true;
      if (sel === "button:hover" && block.includes("8%")) hoverTintOk = true;
      if (sel === ".tile" && block.includes("border-radius:10px")) tileRadiusOk = true;
      if (sel === ".banner" && block.includes("height:90px")) bannerHeightOk = true;
      if (sel === ".badge" && block.includes("width:40px") && block.includes("height:40px")) badgeSizeOk = true;
    },
  });

  assert.ok(buttonTransparent && hoverTintOk && tileRadiusOk && bannerHeightOk && badgeSizeOk);
});

test("the scene is drawn by day and by night, without round halos, and with ids of its own", () => {
  for (const night of [false, true]) {
    const svg = musicScene({ night, uid: "t1" });
    assert.ok(svg.includes('viewBox="0 0 520 90"'));
    assert.ok(!svg.includes("radialGradient"));
    assert.ok(!/undefined|NaN|@/.test(svg));
    assert.ok(svg.includes('id="t1-sky"') || svg.includes('id="t1sky"'));
    assert.ok(!musicScene({ night, uid: "t2" }).includes('"t1'));
  }
});

test("the scene follows what the card knows", () => {
  // The lamp is lit at night only.
  assert.ok(musicScene({ night: true, uid: "t1" }).includes("#ffe2a0"));
  assert.ok(!musicScene({ night: false, uid: "t1" }).includes("#ffe2a0"));
});

test("the ground bar keeps one plain colour: the veil behind the title stops above it", () => {
  const veil = mod.MP_CSS.match(/\.banner \.scrim \{([^}]*)\}/)[1];
  assert.match(veil, /inset: 0 0 8px;/);
});

test("the scene is never enlarged: on a wide card, its background goes on to the left", () => {
  assert.match(mod.MP_CSS, /\.banner \.scene \{[^}]*width: max\(100%, 520px\)/);
  assert.equal(distCode.includes("xMaxYMax slice"), false);
});

test("the metronome stops once the goal is reached", () => {
  const scene = (state) => musicScene({ night: false, uid: "t1", ...state });
  assert.ok(scene({ playing: true }).includes('class="beat"'));
  assert.ok(!/class="(beat|note)/.test(scene({ playing: false })));
});
