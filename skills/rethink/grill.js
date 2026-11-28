/* rethink page behaviour. Inline this file verbatim in a <script> at the end of every grill page.
 * It owns behaviour only, never the look: it sets classes and data attributes, the page's CSS
 * styles them. The markup contract is in page.md.
 *
 *   <section class="q" data-q="3" data-rec="A" data-if="Q1=A,B">   (data-if optional, one parent)
 *     <span class="cond">if Q1 = A or B</span>                      (only with data-if)
 *     <div data-pick="A">…After panel…</div>                         (optional, a click picks A)
 *     <label><input type="radio" name="q3" value="A"> A · …</label>
 *     <textarea class="other"></textarea>
 *   </section>
 *   <div class="zone" data-zone="required"><h2>Required <span class="left"></span></h2> …sections… </div>
 *   <div class="zone" data-zone="optional"><h2>Optional: you may leave these unanswered</h2> …sections… </div>
 *   <pre id="answer" data-header="rethink <slug> round <n>"></pre>
 *   <button id="copy">Copy</button>
 *   <pre id="brief">…</pre> <button data-copy="brief">Copy</button>   (final page only)
 *   a JSON script block with id="grill-strings": {"met": "…", …}   (optional, see page.md)
 *
 * Sets: .picked on the picked radio's label and its panel · data-state="pending|met|unmet" on a
 * conditional section and its .cond · data-off on a section whose condition does not hold (its
 * radios disabled, its panels not clickable, its Other still usable) · on #copy after each click,
 * for 1.5 s: data-state="copied" with the "copied" string, or data-state="selected" with
 * the "selected" string when the clipboard failed and the answer text stays selected · the same on
 * each button[data-copy], which copies the element with the id it names · data-left="<n>" on each
 * required zone, and its .left text: how many of its answerable questions have no answer yet (a
 * question whose condition does not hold is not answerable).
 *
 * The 9 interface strings come from the #grill-strings block. A missing or broken block, or a
 * missing key, falls back to the English default in STRINGS.
 */
(function () {
  "use strict";
  var STRINGS = {
    met: "✓ holds",
    unmet: "✗ does not hold: ",
    pending: "pending",
    notApplicable: "Q{n} does not apply",
    picked: "Q{n} picked {p}",
    left: "{n} left",
    allAnswered: "all answered ✓",
    copied: "Copied ✓",
    selected: "Selected, press ⌘C"
  };
  (function () {
    var el = document.getElementById("grill-strings");
    if (!el) return;
    var given;
    try { given = JSON.parse(el.textContent); } catch (e) { return; }
    if (!given || typeof given !== "object") return;
    Object.keys(STRINGS).forEach(function (k) {
      if (typeof given[k] === "string") STRINGS[k] = given[k];
    });
  })();
  function t(key, vars) {
    return STRINGS[key].replace(/\{(\w+)\}/g, function (all, name) {
      return vars && vars[name] !== undefined ? String(vars[name]) : all;
    });
  }
  var qs = Array.prototype.slice.call(document.querySelectorAll("section.q[data-q]"));
  var byNum = {};
  qs.forEach(function (s) {
    byNum[s.dataset.q] = s;
    var c = s.querySelector(".cond");
    if (c && c.dataset.base === undefined) c.dataset.base = c.textContent.trim();
  });

  function radios(s) {
    return Array.prototype.slice.call(s.querySelectorAll('input[type="radio"]'));
  }
  function pick(s) {
    var r = s.querySelector('input[type="radio"]:checked');
    return r ? r.value : null;
  }
  function other(s) {
    var o = s.querySelector(".other");
    return o ? o.value.trim() : "";
  }

  // The state of a conditional question: "met", or ["pending"|"unmet", reason]. Chains cascade.
  function state(s, seen) {
    var cond = s.dataset.if;
    if (!cond) return ["met", ""];
    var m = /^Q(\d+)(!?=)([A-Za-z,]+)$/.exec(cond.replace(/\s+/g, ""));
    if (!m) return ["pending", ""];
    var parent = byNum[m[1]];
    if (!parent || (seen = seen || {})[m[1]]) return ["pending", ""];
    seen[m[1]] = true;
    // A disabled parent (pending or unmet) never lends its checked radio to a child.
    var ps = state(parent, seen)[0];
    if (ps === "unmet") return ["unmet", t("notApplicable", { n: m[1] })];
    if (ps === "pending") return ["pending", ""];
    var p = pick(parent);
    if (other(parent) || !p) return ["pending", ""];
    var hit = m[3].toUpperCase().split(",").indexOf(p.toUpperCase()) >= 0;
    if (m[2] === "!=") hit = !hit;
    return hit ? ["met", ""] : ["unmet", t("picked", { n: m[1], p: p })];
  }

  function paint() {
    qs.forEach(function (s) {
      var st = state(s);
      var off = st[0] !== "met";
      if (s.dataset.if) {
        s.dataset.state = st[0];
        var c = s.querySelector(".cond");
        if (c) {
          c.dataset.state = st[0];
          c.textContent = c.dataset.base + " · " +
            (st[0] === "met" ? t("met") : st[0] === "unmet" ? t("unmet") + st[1] : t("pending"));
        }
      }
      if (off) s.dataset.off = ""; else delete s.dataset.off;
      var p = pick(s);
      radios(s).forEach(function (r) {
        r.disabled = off;
        var l = r.closest("label");
        if (l) l.classList.toggle("picked", r.value === p);
      });
      s.querySelectorAll("[data-pick]").forEach(function (el) {
        el.classList.toggle("picked", el.dataset.pick === p);
      });
    });
    zones();
    answer();
  }

  // The required zone counts its open questions: enabled, with no pick and no Other text.
  function zones() {
    document.querySelectorAll('.zone[data-zone="required"]').forEach(function (z) {
      var left = 0;
      z.querySelectorAll("section.q[data-q]").forEach(function (s) {
        if (s.dataset.off === undefined && !pick(s) && !other(s)) left++;
      });
      z.dataset.left = String(left);
      var el = z.querySelector(".left");
      if (el) el.textContent = left ? t("left", { n: left }) : t("allAnswered");
    });
  }

  // The answer block: one line per answered question. A disabled block writes no pick line, but
  // its Other text still writes one. An Other text wins over a pick.
  function answer() {
    var out = document.getElementById("answer");
    if (!out) return;
    var lines = [out.dataset.header || ""];
    qs.forEach(function (s) {
      var n = s.dataset.q, o = other(s), p = pick(s);
      if (o) lines.push(n + " no: " + o.replace(/\s*\n\s*/g, " "));
      else if (p && s.dataset.off === undefined)
        lines.push(n + " " + (p === s.dataset.rec ? "yes" : p.toLowerCase()));
    });
    out.textContent = lines.join("\n");
  }

  // A second click on the picked choice unpicks it. A native radio cannot uncheck itself.
  function choose(s, value) {
    if (s.dataset.off !== undefined) return;
    var cur = pick(s);
    radios(s).forEach(function (r) { r.checked = cur !== value && r.value === value; });
    s._picked = cur === value ? null : value;
    paint();
  }

  qs.forEach(function (s) {
    s._picked = pick(s);
    radios(s).forEach(function (r) {
      r.addEventListener("click", function () {
        if (s._picked === r.value) { r.checked = false; s._picked = null; }
        else s._picked = r.value;
        paint();
      });
    });
    s.querySelectorAll("[data-pick]").forEach(function (el) {
      el.addEventListener("click", function () { choose(s, el.dataset.pick); });
    });
    var o = s.querySelector(".other");
    if (o) o.addEventListener("input", paint);
  });

  // A copy button copies the text of one element: #copy copies #answer, and a
  // button[data-copy="<id>"] copies the element with that id (the final page's brief).
  // Every click shows a result: "copied" when the clipboard took the text, else "selected".
  function wire(btn, out) {
    var label = btn.textContent;
    var timer = null;
    function flash(st) {
      btn.dataset.state = st;
      btn.textContent = st === "copied" ? t("copied") : t("selected");
      clearTimeout(timer);
      timer = setTimeout(function () {
        delete btn.dataset.state;
        btn.textContent = label;
      }, 1500);
    }
    btn.addEventListener("click", function () {
      var text = out.textContent.trim();
      function select() {
        var range = document.createRange();
        range.selectNodeContents(out);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { /* the text stays selected */ }
        flash(ok ? "copied" : "selected");
      }
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(text).then(function () { flash("copied"); }, select);
      else select();
    });
  }
  var copy = document.getElementById("copy");
  var answerEl = document.getElementById("answer");
  if (copy && answerEl) wire(copy, answerEl);
  document.querySelectorAll("button[data-copy]").forEach(function (btn) {
    var out = document.getElementById(btn.dataset.copy);
    if (out) wire(btn, out);
  });

  paint();
})();
