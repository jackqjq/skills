/* rethink page behaviour. Inline this file verbatim in a <script> at the end of every grill page.
 * It owns behaviour only, never the look: it sets classes and data attributes, the page's CSS
 * styles them. The markup contract is in page.md.
 *
 *   <section class="q" data-q="3" data-rec="A" data-if="Q1=A,B">   (data-if optional, one parent,
 *                                                                     data-settled on a question
 *                                                                     the page answers, with nothing new)
 *     <div class="qh">Q3 · …title…</div>                             (the head: the first child)
 *     <span class="cond">counts only if Q1 = A or B</span>          (only with data-if)
 *     <div class="panel" data-pick="A">…After · A drawing…</div>     (the what row, a click picks A)
 *     <div class="opt" data-pick="A">                                (the option card, one per choice,
 *                                                                     data-turn when it is another direction,
 *                                                                     data-text when it needs words in Other)
 *       <label><input type="checkbox" value="A"><span class="name">A · …</span></label>
 *       <p class="ln">…</p>                                           (a click on the card picks A)
 *     </div>
 *     <textarea class="other"></textarea>
 *   </section>
 *     (a bare <label> with its checkbox works the same way)
 *   <div class="zone" data-zone="direction"><h2>Direction <span class="left"></span></h2> …sections… </div>
 *   <div class="zone" data-zone="how"><h2>How <span class="left"></span></h2> …sections…
 *     <div class="defaults"><div class="dh">…heading and line…</div> …sections… </div>   (optional)
 *   </div>
 *     (data-compact on the direction zone when it holds only Q1 and Q2: CSS only)
 *     (data-contested on the direction zone when the round writes no how question)
 *   <span class="val" data-from="3">…a restatement value…</span>   (one per value, its question,
 *                                                                    also inside a closed details.fold)
 *   <div class="tail">                                              (the folds, #accept, #picked and
 *                                                                     #answer: hidden in Focus Mode
 *                                                                     until the last step)
 *     <details class="fold" id="reading"> …<tr data-row="1">…</tr>… </details>   (the reading)
 *     <div id="accept"></div>                                       (the accept box, above #picked)
 *     <ul id="picked"></ul>                                         (the picked list, above #answer)
 *   <pre id="answer" data-header="rethink <slug> round <n>" data-session="<slug>-<YYYYMMDDHHMMSS>"></pre>
 *   <p id="answer-status"></p>
 *   <button id="copy">Copy</button>
 *   </div>
 *   <pre id="brief">…</pre> <button data-copy="brief">Copy</button>   (final page only)
 *   <pre id="next">…</pre> <button data-copy="next">Copy</button>     (final page, a caller option)
 *   a JSON script block with id="grill-strings": {"met": "…", …}   (optional, see page.md)
 *
 * A question needs one pick. More than one pick is a doubt between ways: the next round compares
 * them. A click on a picked choice unpicks it. A click on a [data-pick] element toggles its choice,
 * unless the click is inside a label, details, a, button, input or textarea of that element.
 *
 * Sets: .picked on each picked choice's label and its [data-pick] card or panel · data-multi on a section with more
 * than one pick, and the "multi" string in its .multi line (added before the Other field, empty
 * otherwise) · data-state="pending|met|unmet" on a conditional section and its .cond ·
 * data-off on a section whose condition does not hold (unmet): CSS dims it, but its choices stay
 * clickable, and a pick there is an early answer · on #copy after
 * each click, for 1.5 s: data-state="copied" with the "copied" string, or data-state="selected"
 * with the "selected" string when the clipboard failed and the answer text stays selected · the
 * same on each button[data-copy], which copies the element with the id it names · data-left="<n>"
 * on each zone, and its .left text: how many of its answerable questions have no answer yet (a
 * question whose condition is not met is not answerable) · data-open on each .val whose question
 * has no line in the answer block, and the "openMark" string in its .mark child (empty once
 * answered) · the #picked list: one <li> per question that has a line in the answer block, in
 * question order, "Q<n> · <the .name text of each pick, joined by ' / '>" (no .name: the label
 * text), or "Q<n> · Other: <text>" · the #answer-status text: "goesOn" while a question is open, else "compares" when a
 * question has more than one pick, else "readBack" when an answer has an Other text, else
 * "howNext" when the direction zone has data-contested or a pick that is not the recommendation
 * has data-turn, else "ends". A plain letter that is not the recommendation still ends the grill.
 *
 * The reading: one td.fixcell per row of #reading, with an input.fix (the "fixRow" placeholder) in
 * each tr[data-row]. While Q1 has B among its picks, #reading moves under the last option card of
 * Q1, opens, and gets data-fixing. Else it goes back to its place in the tail. While Q1 = B, its
 * answer line joins the Other text and each filled correction: "1 no: <text> · row <n>: <fix>".
 *
 * Collapse: the head (the first child) of each section gets data-qhead, role="button", a tab stop,
 * aria-expanded and a leading span.qcaret ("▾" open, "▸" collapsed). A click on the head, or Enter
 * or Space on it, toggles data-collapsed on the section. A click on a term, a link, a button or a
 * field in the head does not toggle. A .qbar after the head holds a .qpick line (the picked-list
 * text of the question, or the "noPick" string). It shows only while the section is collapsed. A
 * collapsed section shows only its head and its .qbar. Every section starts open, and nothing but
 * the user's click collapses it: no pick, no load. The one exception is a section with
 * data-settled: the page answered it for the user and it has nothing new, so it starts collapsed.
 * With no saved entry it gets its recommendation picked on load. A hash link to it opens it, and
 * the user can open it and change the answer. In Focus Mode the head does not toggle.
 * A section inside .defaults has no collapse of its own.
 *
 * The default block: the head of each .defaults (its first child) is the one switch of the block,
 * like a question head, and toggles data-closed on it. The block starts closed. An ol.dlist after
 * the head lists each section of the block: "<head text> — <the pick, or the byDefault string with
 * the .name of the recommendation>", linked to "#q<n>". The closed block shows its head and the
 * list. The open block shows its head and its sections. A hash link to a section of the block
 * opens it. The #accept box holds a button.accept (the "accept" string) and a list of each section
 * of a block with no answer, a data-rec, and a condition that is not unmet. A click picks each
 * recommendation. With no such section the box is hidden.
 *
 * Focus Mode: a .focusbar before the first zone, with a button.focus-toggle ("focusOn" or
 * "focusOff"). On, it sets data-focus on <html> and shows one section at a time: data-current on
 * that section and its zone, and a .focusnav at the end of it (Back, the "position" line, Next). A
 * pick never moves on: the user may pick more than one option, or fix a misclick, and then clicks
 * Next. A pick of a data-text option puts the focus in the Other field. Next
 * goes to the next question with no answer, else to the next question. Back goes to the question
 * before. A question whose condition does not hold is skipped. The sections of a default block are
 * steps like the others. The elements right before the current section, back to the section
 * before it (a zone heading and line, a part heading, the head and list of a default block), get
 * data-lead and show. Every other element of a zone or a block that is no section hides, and so
 * does the .tail. With no question left, the position line reads "focusDone", <html> gets
 * data-done, the .tail shows, and the answer block scrolls into view. Off shows every section
 * again. The answers stay as they are in both views. grill.js adds one <style> with only the
 * display rules of the collapse, of the default block and of Focus Mode.
 *
 * Saves the picks, the Other texts and the reading corrections in localStorage after each
 * change, under the key "grill:<data-session>:<data-header>" of #answer, and restores them on
 * load. Loading drops the other rounds of the same session and any key older than 30 days. A page
 * whose #answer has no data-session saves nothing.
 *
 * The 27 interface strings come from the #grill-strings block. A missing or broken block, or a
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
    howLeft: "{n} still open",
    allAnswered: "all answered ✓",
    copied: "Copied ✓",
    selected: "Selected, press ⌘C",
    openMark: " (recommended, open)",
    goesOn: "Paste this: the grill goes on, {n} questions still open",
    readBack: "Paste this: the grill goes on to read back your answers",
    howNext: "Paste this: the grill goes on to the how of the direction you chose",
    ends: "Paste this: the grill ends",
    multi: "Picked {k}, this question needs 1. The next round compares {p}.",
    compares: "Paste this: the grill goes on, the next round compares your picks in {q}",
    byDefault: "default: {a}",
    accept: "Accept the other defaults ({n})",
    fixRow: "Correct row {n}",
    noPick: "no answer yet",
    focusOn: "Focus Mode",
    focusOff: "Show all questions",
    back: "← Back",
    next: "Next →",
    position: "Question {i} of {n}",
    focusDone: "All answered ✓ Copy the answer block below."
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

  function choices(s) {
    return Array.prototype.slice.call(s.querySelectorAll('input[type="checkbox"], input[type="radio"]'))
      .filter(function (r) { return !r.closest("#reading"); });
  }
  function picks(s) {
    return choices(s).filter(function (r) { return r.checked; }).map(function (r) { return r.value; });
  }
  // The Other text, and for Q1 = B each filled correction of the reading with its row number.
  function other(s) {
    var o = s.querySelector(".other");
    var parts = [o ? o.value.trim() : ""];
    if (s === q1 && fixing()) parts = parts.concat(fixes().map(function (f) {
      return "row " + f.row + ": " + f.text;
    }));
    return parts.filter(Boolean).join(" · ");
  }
  function isOpen(s) {
    return s._state === "met" && !picks(s).length && !other(s);
  }
  function answered(s) {
    return !!other(s) || !!picks(s).length;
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
    // A parent that is not met never lends its pick to a child: its answer is not final.
    var ps = state(parent, seen)[0];
    if (ps === "unmet") return ["unmet", t("notApplicable", { n: m[1] })];
    if (ps === "pending") return ["pending", ""];
    var p = picks(parent);
    if (other(parent) || p.length !== 1) return ["pending", ""];
    var hit = m[3].toUpperCase().split(",").indexOf(p[0].toUpperCase()) >= 0;
    if (m[2] === "!=") hit = !hit;
    return hit ? ["met", ""] : ["unmet", t("picked", { n: m[1], p: p[0] })];
  }

  // The reading: a correction field per row, shown under Q1 while Q1 has B among its picks.
  var q1 = byNum["1"], reading = document.getElementById("reading"), readingHome = null;
  function fixInputs() {
    return reading ? Array.prototype.slice.call(reading.querySelectorAll("tr[data-row] input.fix")) : [];
  }
  function fixes() {
    return fixInputs().map(function (i) {
      return { row: i.closest("tr").dataset.row, text: i.value.replace(/\s+/g, " ").trim() };
    }).filter(function (f) { return f.text; });
  }
  function fixing() {
    return !!(q1 && reading && picks(q1).indexOf("B") >= 0);
  }
  function setupReading() {
    if (!reading) return;
    readingHome = document.createComment("reading");
    reading.parentNode.insertBefore(readingHome, reading);
    reading.querySelectorAll("tr").forEach(function (tr) {
      var cell = document.createElement(tr.parentNode.tagName === "THEAD" ? "th" : "td");
      cell.className = "fixcell";
      if (tr.dataset.row !== undefined) {
        var i = document.createElement("input");
        i.type = "text";
        i.className = "fix";
        i.placeholder = t("fixRow", { n: tr.dataset.row });
        i.addEventListener("input", paint);
        cell.appendChild(i);
      }
      tr.appendChild(cell);
    });
  }
  function placeReading() {
    if (!reading || !q1) return;
    var on = fixing();
    if (on && !q1.contains(reading)) {
      var cards = q1.querySelectorAll(".opt");
      if (!cards.length) cards = q1.querySelectorAll("label");
      var last = cards[cards.length - 1];
      var o = q1.querySelector(".other");
      if (last && last.parentNode) last.insertAdjacentElement("afterend", reading);
      else if (o) o.parentNode.insertBefore(reading, o);
      else q1.appendChild(reading);
      reading.open = true;
    } else if (!on && q1.contains(reading)) {
      readingHome.parentNode.insertBefore(reading, readingHome.nextSibling);
      reading.open = false;
    }
    if (on) reading.dataset.fixing = ""; else delete reading.dataset.fixing;
  }

  function multiLine(s, p) {
    var el = s.querySelector(".multi");
    if (!el && p.length < 2) return;
    if (!el) {
      el = document.createElement("p");
      el.className = "multi";
      var o = s.querySelector(".other");
      if (o) o.parentNode.insertBefore(el, o); else s.appendChild(el);
    }
    el.textContent = p.length > 1 ? t("multi", { k: p.length, p: p.join(", ") }) : "";
    el.hidden = p.length < 2;
  }

  function paint() {
    qs.forEach(function (s) { s._state = state(s)[0]; });
    qs.forEach(function (s) {
      var st = state(s);
      if (s.dataset.if) {
        s.dataset.state = st[0];
        var c = s.querySelector(".cond");
        if (c) {
          c.dataset.state = st[0];
          c.textContent = c.dataset.base + " · " +
            (st[0] === "met" ? t("met") : st[0] === "unmet" ? t("unmet") + st[1] : t("pending"));
        }
      }
      if (st[0] === "unmet") s.dataset.off = ""; else delete s.dataset.off;
      var p = picks(s);
      choices(s).forEach(function (r) {
        var l = r.closest("label");
        if (l) l.classList.toggle("picked", r.checked);
      });
      s.querySelectorAll("[data-pick]").forEach(function (el) {
        el.classList.toggle("picked", p.indexOf(el.dataset.pick) >= 0);
      });
      if (p.length > 1) s.dataset.multi = ""; else delete s.dataset.multi;
      multiLine(s, p);
    });
    placeReading();
    zones();
    marks();
    defaultLists();
    pickedList();
    answer();
    status();
    save();
    bars();
  }

  // The answers persist in localStorage under one key per grill session and round. A page with
  // no data-session saves nothing, so two sessions of one slug never share answers. Storage can
  // throw in a sandboxed frame or private mode: the page then works without it.
  var answerEl = document.getElementById("answer");
  var session = answerEl && answerEl.dataset.session;
  var storeKey = session ? "grill:" + session + ":" + (answerEl.dataset.header || "") : "";
  var KEEP_MS = 30 * 24 * 3600 * 1000;
  function save() {
    if (!storeKey) return;
    var data = {};
    qs.forEach(function (s) {
      var o = s.querySelector(".other"), p = picks(s);
      var f = s === q1 ? fixInputs().map(function (i) { return i.value; }) : [];
      var hasFix = f.some(function (v) { return v; });
      if (!p.length && !(o && o.value) && !hasFix && s.dataset.settled === undefined) return;
      data[s.dataset.q] = hasFix ? { p: p, o: o ? o.value : "", f: f } : { p: p, o: o ? o.value : "" };
    });
    try {
      if (Object.keys(data).length) localStorage.setItem(storeKey, JSON.stringify({ t: Date.now(), q: data }));
      else localStorage.removeItem(storeKey);
    } catch (e) { /* no storage */ }
  }
  // An earlier round of this session is done, and any other key expires after KEEP_MS.
  function prune() {
    var mine = "grill:" + session + ":";
    for (var i = localStorage.length - 1; i >= 0; i--) {
      var k = localStorage.key(i);
      if (!k || k.indexOf("grill:") !== 0 || k === storeKey) continue;
      var t = 0;
      try { t = JSON.parse(localStorage.getItem(k)).t || 0; } catch (e) { /* drop it */ }
      if (k.indexOf(mine) === 0 || Date.now() - t > KEEP_MS) localStorage.removeItem(k);
    }
  }
  // A settled Q1 or Q2 gets its recommendation picked, unless the user already left an entry.
  function restore() {
    var data;
    if (storeKey) {
      try {
        prune();
        data = (JSON.parse(localStorage.getItem(storeKey) || "{}") || {}).q;
      } catch (e) { data = null; }
    }
    if (!data || typeof data !== "object") data = {};
    qs.forEach(function (s) {
      if (s.dataset.settled === undefined || data[s.dataset.q] || !s.dataset.rec) return;
      choices(s).forEach(function (r) { r.checked = r.value === s.dataset.rec; });
    });
    qs.forEach(function (s) {
      var d = data[s.dataset.q];
      if (!d) return;
      var p = Array.isArray(d.p) ? d.p : [];
      choices(s).forEach(function (r) { r.checked = p.indexOf(r.value) >= 0; });
      var o = s.querySelector(".other");
      if (o && typeof d.o === "string") o.value = d.o;
      if (s === q1 && Array.isArray(d.f)) fixInputs().forEach(function (i, k) {
        if (typeof d.f[k] === "string") i.value = d.f[k];
      });
    });
  }

  // Each zone counts its open questions: met, with no pick and no Other text.
  function zones() {
    document.querySelectorAll(".zone[data-zone]").forEach(function (z) {
      var left = 0;
      z.querySelectorAll("section.q[data-q]").forEach(function (s) {
        if (isOpen(s)) left++;
      });
      z.dataset.left = String(left);
      var el = z.querySelector(".left");
      var key = z.dataset.zone === "how" ? "howLeft" : "left";
      if (el) el.textContent = left ? t(key, { n: left }) : t("allAnswered");
    });
  }

  function marks() {
    document.querySelectorAll(".val[data-from]").forEach(function (v) {
      var s = byNum[v.dataset.from.replace(/^Q/i, "")];
      var mark = v.querySelector(".mark");
      if (!mark) {
        mark = document.createElement("span");
        mark.className = "mark";
        v.appendChild(mark);
      }
      var open = !s || !answered(s);
      if (open) v.dataset.open = ""; else delete v.dataset.open;
      mark.textContent = open ? t("openMark") : "";
    });
  }

  function status() {
    var el = document.getElementById("answer-status");
    if (!el) return;
    var left = 0, text = false, turn = false, multi = [];
    qs.forEach(function (s) {
      var p = picks(s);
      if (isOpen(s)) left++;
      else if (answered(s)) {
        if (other(s) || (s === q1 && fixing())) text = true;
        else if (p.length > 1) multi.push("Q" + s.dataset.q);
        else if (p[0] !== s.dataset.rec && s.querySelector('.opt[data-turn][data-pick="' + p[0] + '"]')) turn = true;
      }
    });
    var contested = !!document.querySelector('.zone[data-zone="direction"][data-contested]');
    el.textContent = left ? t("goesOn", { n: left }) : multi.length ? t("compares", { q: multi.join(", ") })
      : text ? t("readBack") : contested || turn ? t("howNext") : t("ends");
  }

  // The answer block: one line per answered question, an early answer too. An Other text wins over
  // a pick. More than one pick writes the letters only.
  function answer() {
    var out = document.getElementById("answer");
    if (!out) return;
    var lines = [out.dataset.header || ""];
    qs.forEach(function (s) {
      var n = s.dataset.q, o = other(s), p = picks(s);
      if (o) lines.push(n + " no: " + o.replace(/\s*\n\s*/g, " "));
      else if (p.length)
        lines.push(n + " " + (p.length === 1 && p[0] === s.dataset.rec ? "yes"
          : p.map(function (x) { return x.toLowerCase(); }).join(",")));
    });
    out.textContent = lines.join("\n");
  }

  // The picked list: the one-sentence name of each pick, in the same lines as the answer block.
  function clean(text) {
    return text.replace(/\s+/g, " ").trim();
  }
  // The first .name in the choice's label or in any [data-pick] element of that choice (a panel
  // of the what row has none), else the label text.
  function nameOf(s, value) {
    var box = choices(s).filter(function (r) { return r.value === value; })[0];
    var label = box && box.closest("label");
    var els = Array.prototype.slice.call(s.querySelectorAll("[data-pick]"))
      .filter(function (el) { return el.dataset.pick === value; });
    if (label) els.unshift(label);
    for (var i = 0; i < els.length; i++) {
      var name = els[i].querySelector(".name");
      if (name) return clean(name.textContent);
    }
    return label ? clean(label.textContent) : value;
  }
  function pickText(s) {
    var o = other(s), p = picks(s);
    if (o) return "Other: " + clean(o);
    if (p.length) return p.map(function (x) { return nameOf(s, x); }).join(" / ");
    return "";
  }
  function pickedList() {
    var ul = document.getElementById("picked");
    if (!ul) return;
    ul.textContent = "";
    qs.forEach(function (s) {
      var text = pickText(s);
      if (!text) return;
      var li = document.createElement("li");
      li.textContent = "Q" + s.dataset.q + " · " + text;
      ul.appendChild(li);
    });
  }

  // A click on a card or panel toggles its choice.
  function choose(s, value) {
    var added = false;
    choices(s).forEach(function (r) {
      if (r.value === value) { r.checked = !r.checked; added = r.checked; }
    });
    picked(s, value, added);
  }

  // A head that folds what follows it: a click, or Enter or Space, calls toggle.
  function switchHead(head, toggle) {
    head.setAttribute("role", "button");
    head.tabIndex = 0;
    var caret = document.createElement("span");
    caret.className = "qcaret";
    caret.setAttribute("aria-hidden", "true");
    head.insertBefore(caret, head.firstChild);
    head.addEventListener("click", function (e) {
      // A term, a link, a button or a field in the head is not a toggle.
      var hit = e.target.closest && e.target.closest("details, summary, a, button, input, textarea, label");
      if (hit && head.contains(hit)) return;
      toggle();
    });
    head.addEventListener("keydown", function (e) {
      if (e.target !== head || (e.key !== "Enter" && e.key !== " ")) return;
      e.preventDefault();
      toggle();
    });
    return caret;
  }

  // The collapse: a click on the head toggles it. The head and the .qbar stay, the rest hides.
  // A section of a default block folds only with its block.
  function bar(s) {
    var head = s.firstElementChild, caret = null;
    if (s.closest(".defaults")) return;
    if (head) {
      head.dataset.qhead = "";
      caret = switchHead(head, function () {
        if (!focusing()) collapse(s, s.dataset.collapsed === undefined);
      });
    }
    var b = document.createElement("div");
    b.className = "qbar";
    var line = document.createElement("span");
    line.className = "qpick";
    b.appendChild(line);
    if (head) head.insertAdjacentElement("afterend", b); else s.appendChild(b);
    s._bar = { bar: b, line: line, head: head, caret: caret };
    if (s.dataset.settled !== undefined) s.dataset.collapsed = "";
  }
  function collapse(s, on) {
    if (on) s.dataset.collapsed = ""; else delete s.dataset.collapsed;
    bars();
  }
  function bars() {
    qs.forEach(function (s) {
      if (!s._bar) return;
      var on = s.dataset.collapsed !== undefined;
      s._bar.line.textContent = pickText(s) || t("noPick");
      s._bar.bar.hidden = !on;
      if (s._bar.caret) s._bar.caret.textContent = on ? "▸" : "▾";
      if (s._bar.head) s._bar.head.setAttribute("aria-expanded", on ? "false" : "true");
    });
  }

  // The default block folds as a whole. Closed, it lists each question and its answer or default.
  var blocks = Array.prototype.slice.call(document.querySelectorAll(".defaults"));
  function inBlock(s) {
    return qs.filter(function (x) { return x.closest(".defaults") === s; });
  }
  function headText(s) {
    var head = s.firstElementChild;
    if (!head) return "Q" + s.dataset.q;
    var copy = head.cloneNode(true);
    copy.querySelectorAll(".cond, .qcaret").forEach(function (el) { el.remove(); });
    copy.querySelectorAll("details").forEach(function (d) {
      var sum = d.querySelector("summary");
      d.replaceWith(document.createTextNode(sum ? sum.textContent : ""));
    });
    return clean(copy.textContent);
  }
  function defaultText(s) {
    return s.dataset.rec ? t("byDefault", { a: nameOf(s, s.dataset.rec) }) : t("noPick");
  }
  function openBlock(b, on) {
    if (on) delete b.dataset.closed; else b.dataset.closed = "";
    if (b._caret) b._caret.textContent = on ? "▾" : "▸";
    if (b.firstElementChild) b.firstElementChild.setAttribute("aria-expanded", on ? "true" : "false");
  }
  function setupBlocks() {
    blocks.forEach(function (b) {
      var head = b.firstElementChild;
      if (head && head.matches("section.q")) head = null;
      if (head) head.dataset.dhead = "";
      if (head) b._caret = switchHead(head, function () {
        if (!focusing()) openBlock(b, b.dataset.closed !== undefined);
      });
      var list = document.createElement("ol");
      list.className = "dlist";
      if (head) head.insertAdjacentElement("afterend", list); else b.insertBefore(list, b.firstChild);
      b._list = list;
      openBlock(b, false);
    });
  }
  function itemLink(s, text) {
    var li = document.createElement("li"), a = document.createElement("a");
    a.href = "#" + (s.id || "q" + s.dataset.q);
    a.textContent = headText(s) + " — " + text;
    li.appendChild(a);
    return li;
  }
  var acceptBox = document.getElementById("accept"), acceptBtn = null, acceptList = null;
  function waiting() {
    return blocks.reduce(function (all, b) { return all.concat(inBlock(b)); }, []).filter(function (s) {
      return !answered(s) && s._state !== "unmet" && s.dataset.rec;
    });
  }
  function setupAccept() {
    if (!acceptBox) return;
    acceptBtn = document.createElement("button");
    acceptBtn.type = "button";
    acceptBtn.className = "accept";
    acceptBtn.addEventListener("click", function () {
      waiting().forEach(function (s) {
        choices(s).forEach(function (r) { r.checked = r.value === s.dataset.rec; });
      });
      paint();
    });
    acceptList = document.createElement("ul");
    acceptBox.appendChild(acceptBtn);
    acceptBox.appendChild(acceptList);
  }
  function defaultLists() {
    blocks.forEach(function (b) {
      if (!b._list) return;
      b._list.textContent = "";
      inBlock(b).forEach(function (s) { b._list.appendChild(itemLink(s, pickText(s) || defaultText(s))); });
    });
    if (!acceptBtn) return;
    var list = waiting();
    acceptList.textContent = "";
    list.forEach(function (s) { acceptList.appendChild(itemLink(s, defaultText(s))); });
    acceptBtn.textContent = t("accept", { n: list.length });
    acceptBox.hidden = !list.length;
  }

  // Focus Mode: one section at a time.
  var root = document.documentElement, current = null, nav = null;
  function focusing() {
    return root.dataset.focus !== undefined;
  }
  function steps() {
    return qs.filter(function (s) { return s._state !== "unmet"; });
  }
  function after(s, test) {
    var list = steps(), i = list.indexOf(s);
    for (var k = 1; k <= list.length; k++) {
      var c = list[(i + k) % list.length];
      if (c !== s && test(c)) return c;
    }
    return null;
  }
  function makeNav() {
    nav = document.createElement("div");
    nav.className = "focusnav";
    var back = document.createElement("button"), pos = document.createElement("span"),
      next = document.createElement("button");
    back.type = next.type = "button";
    back.className = "back";
    next.className = "next";
    pos.className = "pos";
    back.textContent = t("back");
    next.textContent = t("next");
    back.addEventListener("click", function () {
      var list = steps(), i = list.indexOf(current);
      if (i > 0) show(list[i - 1]);
    });
    next.addEventListener("click", advance);
    nav.appendChild(back);
    nav.appendChild(pos);
    nav.appendChild(next);
    nav._back = back;
    nav._pos = pos;
  }
  function show(s) {
    current = s;
    qs.forEach(function (x) {
      if (x === s) x.dataset.current = ""; else delete x.dataset.current;
    });
    document.querySelectorAll(".zone[data-zone]").forEach(function (z) {
      if (z.contains(s)) z.dataset.current = ""; else delete z.dataset.current;
    });
    delete root.dataset.done;
    lead(s);
    if (!nav) makeNav();
    s.appendChild(nav);
    var list = steps(), i = list.indexOf(s);
    nav._pos.textContent = t("position", { i: i + 1, n: list.length });
    nav._back.disabled = i <= 0;
    s.scrollIntoView({ block: "start" });
  }
  // The elements right before a section, back to the section before it, show with it: a zone
  // heading and line, a part heading, the head and list of a default block.
  function lead(s) {
    document.querySelectorAll("[data-lead]").forEach(function (el) { delete el.dataset.lead; });
    var el = s;
    while (el) {
      var prev = el.previousElementSibling;
      while (prev && !prev.matches("section.q, .defaults, .focusbar")) {
        prev.dataset.lead = "";
        prev = prev.previousElementSibling;
      }
      var up = el.parentNode;
      if (prev || !up || !up.matches || !up.matches(".defaults")) break;
      el = up;
    }
  }
  function advance() {
    if (!current) return;
    var n = after(current, function (c) { return !answered(c); });
    if (!n) {
      var list = steps(), i = list.indexOf(current);
      n = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
    }
    if (n) { show(n); return; }
    root.dataset.done = "";
    nav._pos.textContent = t("focusDone");
    if (answerEl) answerEl.scrollIntoView({ block: "center" });
  }
  function focus(on) {
    if (on) {
      root.dataset.focus = "";
      var list = steps();
      show(list.filter(function (c) { return !answered(c); })[0] || list[0] || qs[0]);
    } else {
      delete root.dataset.focus;
      delete root.dataset.done;
      qs.forEach(function (x) { delete x.dataset.current; });
      document.querySelectorAll(".zone[data-current]").forEach(function (z) { delete z.dataset.current; });
      if (nav && nav.parentNode) nav.parentNode.removeChild(nav);
      if (current) current.scrollIntoView({ block: "start" });
    }
    focusBtn.textContent = on ? t("focusOff") : t("focusOn");
    focusBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }

  // A pick never collapses a question and never moves on. In Focus Mode a data-text pick
  // puts the focus in the Other field.
  function picked(s, value, added) {
    paint();
    bars();
    if (!focusing() || s !== current || !added) return;
    if (!s.querySelector('[data-text][data-pick="' + value + '"]')) return;
    var o = s.querySelector(".other");
    if (o) o.focus();
  }

  qs.forEach(function (s) {
    bar(s);
    choices(s).forEach(function (r) {
      r.addEventListener("change", function () { picked(s, r.value, r.checked); });
    });
    s.querySelectorAll("[data-pick]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        // A label toggles its own box. A term, a link or a field is not a pick.
        var hit = e.target.closest && e.target.closest("label, details, a, button, input, textarea");
        if (hit && el.contains(hit)) return;
        choose(s, el.dataset.pick);
      });
    });
    var o = s.querySelector(".other");
    if (o) o.addEventListener("input", paint);
  });

  var style = document.createElement("style");
  style.textContent =
    "html:not([data-focus]) section.q[data-collapsed] > :not([data-qhead]):not(.qbar) { display: none }\n" +
    "html[data-focus] section.q:not([data-current]), html[data-focus] .zone[data-zone]:not([data-current]) { display: none }\n" +
    ".qbar[hidden] { display: none }\n" +
    "section.q > [data-qhead] { cursor: pointer }\n" +
    "html[data-focus] section.q > [data-qhead] { cursor: auto }\n" +
    "html[data-focus] .qcaret, html[data-focus] .qbar { display: none }\n" +
    "html:not([data-focus]) .defaults[data-closed] > section.q { display: none }\n" +
    "html:not([data-focus]) .defaults:not([data-closed]) > .dlist { display: none }\n" +
    ".defaults > [data-dhead] { cursor: pointer }\n" +
    "html[data-focus] .defaults > [data-dhead] { cursor: auto }\n" +
    "html[data-focus] .zone[data-zone] > :not(section.q):not(.defaults):not([data-lead]),\n" +
    "html[data-focus] .defaults > :not(section.q):not([data-lead]) { display: none }\n" +
    "html[data-focus]:not([data-done]) .tail { display: none }\n" +
    "#accept[hidden] { display: none }\n" +
    "#reading:not([data-fixing]) .fixcell { display: none }";
  document.head.appendChild(style);
  var focusBtn = document.createElement("button");
  focusBtn.type = "button";
  focusBtn.className = "focus-toggle";
  focusBtn.addEventListener("click", function () { focus(!focusing()); });
  var focusBar = document.createElement("div");
  focusBar.className = "focusbar";
  focusBar.appendChild(focusBtn);
  var firstQ = document.querySelector(".zone[data-zone]") || qs[0];
  if (firstQ) firstQ.parentNode.insertBefore(focusBar, firstQ);
  focus(false);
  window.addEventListener("hashchange", function () {
    var target = document.getElementById(location.hash.slice(1));
    var s = target && target.closest && target.closest("section.q[data-q]");
    if (!s) return;
    if (focusing()) { show(s); return; }
    var b = s.closest(".defaults");
    if (b) openBlock(b, true); else collapse(s, false);
    s.scrollIntoView({ block: "start" });
  });

  // A copy button copies the text of one element: #copy copies #answer, and a
  // button[data-copy="<id>"] copies the element with that id (the brief, the next step).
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
  if (copy && answerEl) wire(copy, answerEl);
  document.querySelectorAll("button[data-copy]").forEach(function (btn) {
    var out = document.getElementById(btn.dataset.copy);
    if (out) wire(btn, out);
  });

  setupReading();
  setupBlocks();
  setupAccept();
  restore();
  paint();
  bars();
})();
