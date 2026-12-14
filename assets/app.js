/* MAQOLID sayti — bosh sahifa va maqola sahifasi uchun skript */
(function () {
  "use strict";

  var RUKN = { tech: "Texnologiya", space: "Kosmos", useful: "Foydali", fun: "Kun qiziqarlisi", science: "Fan" };
  var RUKN_KEYS = ["tech", "space", "useful", "fun", "science"];
  var SLOTS = [
    { h: 10, end: 12, k: "tech", th: 56 },
    { h: 12, end: 14, k: "space", th: 88 },
    { h: 14, end: 16, k: "useful", th: 64 },
    { h: 18, end: 20, k: "fun", th: 104 },
    { h: 22, end: 23, k: "science", th: 72 }
  ];
  var MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
  var TG = "https://t.me/MAQOLID/";

  var ART = {
    tech: [
      "",
      "",
      "              7     7 1",
      "              9847 7 90    569",
      "              962    86 7 1289 7",
      "             7688    6931  388",
      "      7   1 89969899860809908006",
      "     5998698633522435252352443286986083",
      "       771 4945429699909869942400    7",
      "      7 1 75844569 7   71 6824593    17",
      "      253246833299 368004 0054598525545",
      "     7455320032368 298003 8042266455445",
      "          15952286   111110843464   7 7",
      "     1     5855306969880869024498",
      "     3806998932225524252424543569968902",
      "      1   1798668008999066882889  1777",
      "         7  11806   3964  73091 11",
      "            110621   09 7 1266",
      "              682 11 90    390",
      "             7               11",
      "",
      ""
    ],
    space: [
      "",
      "",
      "",
      "                                    23",
      "                                    06",
      "                111   7            177",
      "              77 3209906994 7  1 11  1",
      "            1  6008890088908596660888985",
      "            1409608089098602235  7 7  293",
      "             808966625 232996692    5993",
      "          400664 14666960899695 13698 1",
      "      139035 596886086889541496602",
      "     662  7  06608655 5200069961  1",
      "   506       523296990000609692",
      "    59806806966980890988600897 1",
      "       77    7   30686886851",
      "                1 77  7 1",
      "      76",
      "",
      "",
      "",
      ""
    ],
    useful: [
      "",
      "",
      "                             7",
      "                      1  246893",
      "                    1 79895006",
      "                     8804999        1",
      "                    3942289     7   81",
      "                    692322904     0903",
      "                   709224554065 808261",
      "                  7  0653543539694902",
      "                 11 89455453244208677",
      "                1 096524968000682",
      "                6803220651   1  7",
      "             7889554605",
      "            986354662",
      "         7008324803117",
      "      1 69634260217",
      "     1694306895 11",
      "      8953904  7",
      "       5403",
      "        1",
      ""
    ],
    fun: [
      "                        1 1",
      "                          8662",
      "                      7 46886",
      "                       99240",
      "       5             4865505 1",
      "       99           8042589",
      "       1        7 280332861",
      "               1 06322546",
      "               4985355596    7",
      "              06042544469068900905",
      "             8823323444523423480",
      "           5680986898555354360277",
      "          7       7 042232380  7",
      "                71 463423964",
      "                  18623288         74",
      "                  7042905        1 4042",
      "                  684997 1         103",
      "                110883 7            7",
      "                 268",
      "                 631",
      "                  1",
      ""
    ],
    science: [
      "",
      "             1               17",
      "           198037177     1  5904 7",
      "         1169 130621 7   30047 88 1",
      "          58 7   1389  695 1   164",
      "          36        9969  7   1 05",
      "         1786      590964      06 1",
      "       1   4827 13886336663    82",
      "        49899860068423532066600069637 7",
      "   138905117789 88 15333  66590    22684",
      "   80771 71 7 886  892369 168641   1 7 985",
      "  468    1  11998  862508 188851   1   883",
      "    38635    09106  33241790406    25809",
      "    1  339699990890232525686696986933   7",
      "       7  7482  348602598624  504",
      "          160 1    499694 1  77961",
      "           647    770808   1   102",
      "         150  77  486  965      641",
      "           08173894      40647 907",
      "            4662           14602",
      "                           7",
      ""
    ]
  };

  var REDUCE = false;
  try { REDUCE = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  // ---------- helpers ----------
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tash(d) { return new Date(d.getTime() + 5 * 3600000); } // read with getUTC*
  function dayKey(d) { var t = tash(d); return t.getUTCFullYear() + "-" + pad(t.getUTCMonth() + 1) + "-" + pad(t.getUTCDate()); }
  function fmtDate(iso) {
    var t = tash(new Date(iso));
    return t.getUTCDate() + "-" + MONTHS[t.getUTCMonth()] + ", " + pad(t.getUTCHours()) + ":" + pad(t.getUTCMinutes());
  }
  function fmtTime(iso) { var t = tash(new Date(iso)); return pad(t.getUTCHours()) + ":" + pad(t.getUTCMinutes()); }
  function slotIndex(iso) {
    var h = tash(new Date(iso)).getUTCHours();
    if (h < 12) return 0;
    if (h < 14) return 1;
    if (h < 18) return 2;
    if (h < 22) return 3;
    return 4;
  }
  function left(m) { var hh = Math.floor(m / 60), mm = m % 60; return (hh ? hh + " soat " : "") + mm + " daqiqa"; }
  function postUrl(p) { return "maqola.html?id=" + p.id; }

  var POSTS = [];
  function loadPosts() { POSTS = (window.MAQOLID_POSTS || []).slice().sort(function (a, b) { return new Date(b.time) - new Date(a.time); }); }

  var ICONS = {};
  Object.keys(ART).forEach(function (k) {
    var lines = ART[k];
    var keep = function (re) { return lines.map(function (l) { return l.replace(re, " "); }).join("\n"); };
    ICONS[k] = { hi: keep(/[^0689]/g), mid: keep(/[^2345]/g), lo: keep(/[^17]/g) };
  });
  function art(k, size, fs, lh) {
    var a = ICONS[k] || ICONS.tech, b = "font-size: " + fs + "px; line-height: " + lh + "px";
    return '<div aria-hidden="true" style="position: relative; flex: none; width: ' + size + 'px; height: ' + size + 'px">' +
      '<pre class="dg" style="' + b + '; color: #8FA8FF; text-shadow: 0 0 3px #2F6BFF">' + a.lo + "</pre>" +
      '<pre class="dg" style="' + b + '; color: #A8D8FF; text-shadow: 0 0 2px #19C2FF, 0 0 5px #19C2FF">' + a.mid + "</pre>" +
      '<pre class="dg" style="' + b + '; color: #FFFFFF; text-shadow: 0 0 1px #FFFFFF, 0 0 3px #19C2FF, 0 0 8px #19C2FF">' + a.hi + "</pre></div>";
  }
  function arrow(n) {
    return '<svg width="' + n + '" height="' + n + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"></path><path d="m14 6 6 6-6 6"></path></svg>';
  }
  function picture(p, radius) {
    if (p.image) {
      return '<img src="' + esc(p.image) + '" alt="" loading="lazy" style="display: block; width: 100%; aspect-ratio: 3 / 2; object-fit: cover; border-radius: ' + radius + 'px; background: #e8ebf3">';
    }
    return '<div aria-hidden="true" style="width: 100%; aspect-ratio: 3 / 2; border-radius: ' + radius + 'px; display: grid; place-items: center; background: radial-gradient(circle at 50% 45%, #1f5bff, #012efb 55%, #0a1b8a); font: 800 22px/1 Manrope, sans-serif; color: #fff"><span>maqolid<b style="color: #9ec0ff">.</b></span></div>';
  }
  function rowHTML(p, first) {
    return '<li class="news-row hv-row rv" onclick="location.href=\'' + postUrl(p) + '\'" data-rv="n' + p.id + '" style="border-top: ' + (first ? "0" : "1px solid #d9ddea") + '">' +
      picture(p, 12) +
      '<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 8px; min-width: 0">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px">' +
      '<span style="font: 600 11px/1.5 Manrope, sans-serif; letter-spacing: 0.2em; text-transform: uppercase; color: #012efb">' + esc(RUKN[p.rukn] || "") + "</span>" +
      '<time datetime="' + esc(p.time) + '" style="font: 600 13px/1.4 Manrope, sans-serif; color: #4a5068; font-variant-numeric: tabular-nums; white-space: nowrap">' + fmtDate(p.time) + "</time>" +
      "</div>" +
      '<h3 style="margin: 0; font: 700 20px/1.3 Manrope, sans-serif; letter-spacing: -0.01em; color: #0a0b12">' + esc(p.title) + "</h3>" +
      '<a href="' + postUrl(p) + '" style="display: inline-flex; align-items: center; gap: 6px; font: 700 14px/1 Manrope, sans-serif; color: #012efb; text-decoration: none">Öqish' + arrow(16) + "</a>" +
      "</div></li>";
  }

  // ---------- reveal on scroll ----------
  var io = null, watched = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  function reveal() {
    var els = document.querySelectorAll("[data-rv]:not(.in)");
    if (REDUCE || !("IntersectionObserver" in window) || !watched) {
      for (var i = 0; i < els.length; i++) els[i].classList.add("in");
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
    }
    for (var j = 0; j < els.length; j++) {
      if (!watched.has(els[j])) { watched.add(els[j]); io.observe(els[j]); }
    }
  }

  // ---------- home page ----------
  function home() {
    loadPosts();
    // digit key
    var KEY = [
      "..XXXXXXX..", ".XXXXXXXXX.", "XXX.....XXX", "XX.......XX", "XX.......XX", "XX.......XX",
      "XX.......XX", "XX.......XX", "XXX.....XXX", ".XXXXXXXXX.", "..XXXXXXX..", "....XXX....",
      "....XXX....", "....XXX....", "....XXXXX..", "....XXXXX..", "....XXX....", "....XXXXXX.",
      "....XXX....", "....XXXXX..", "....XXXXX..", "....XXX...."
    ];
    var keyBox = document.getElementById("digitKey"), cells = [];
    if (keyBox) {
      var frag = document.createDocumentFragment();
      KEY.forEach(function (row, r) {
        for (var c = 0; c < 11; c++) {
          var i = r * 11 + c, on = row.charAt(c) === "X", sp = document.createElement("span");
          sp.style.cssText = "display: grid; place-items: center; font: 800 15px/1 Manrope, sans-serif; font-variant-numeric: tabular-nums";
          sp.style.color = on ? "#ffffff" : "#4d86ff";
          sp.style.opacity = on ? "1" : "0.16";
          if (on) sp.style.textShadow = "0 0 12px rgba(47,107,255,0.9), 0 0 2px rgba(255,255,255,0.8)";
          frag.appendChild(sp);
          cells.push({ el: sp, on: on, r: r, i: i, rate: 3 + (i * 13) % 7 });
        }
      });
      keyBox.appendChild(frag);
    }
    var lastG = null;
    function drawKey(tick) {
      var gOn = (tick % 25) < 3, gRow = (Math.floor(tick / 25) * 7) % 22;
      cells.forEach(function (c) {
        var d = ((c.i * 37) % 10 + Math.floor((tick + (c.i * 5) % c.rate) / c.rate)) % 10;
        c.el.textContent = d;
        if (c.on) {
          var g = gOn && c.r >= gRow && c.r < gRow + 3;
          if (g !== c.g) {
            c.g = g;
            c.el.style.color = g ? "#19c2ff" : "#ffffff";
            c.el.style.transform = g ? "translateX(" + (c.r % 2 ? 6 : -6) + "px)" : "";
          }
        }
      });
    }

    // headline typing
    var HA = "Yangilik köp.", HB = "Muhimi — 5 ta.";
    var hA = document.getElementById("hlA"), hB = document.getElementById("hlB"),
      rA = document.getElementById("hlRestA"), rB = document.getElementById("hlRestB"),
      cA = document.getElementById("caretA"), cB = document.getElementById("caretB"),
      h1 = document.getElementById("headline");
    function drawHeadline(tick) {
      if (!hA) return;
      var total = HA.length + HB.length;
      var n = REDUCE ? total : Math.min(total, Math.max(0, Math.floor((tick - 2) * 1.5)));
      var na = Math.min(n, HA.length), nb = Math.max(0, n - HA.length), done = n >= total;
      hA.textContent = HA.slice(0, na); rA.textContent = HA.slice(na);
      hB.textContent = HB.slice(0, nb); rB.textContent = HB.slice(nb);
      cA.classList.toggle("on", !done && n < HA.length);
      cB.classList.toggle("on", !done && n >= HA.length);
      var gl = done && !REDUCE && (tick % 40) < 2;
      h1.style.textShadow = gl ? "-3px 0 #19c2ff, 3px 0 #2f6bff" : "none";
      h1.style.transform = gl ? "translateX(3px)" : "none";
    }

    // filter + news list
    var filter = "all";
    var chipsBox = document.getElementById("chips"), list = document.getElementById("newsList");
    var CHIPS = [["all", "Hammasi"]].concat(RUKN_KEYS.map(function (k) { return [k, RUKN[k]]; }));
    function renderNews() {
      if (chipsBox) {
        chipsBox.innerHTML = CHIPS.map(function (c) {
          var on = filter === c[0];
          return '<button type="button" class="hv-btn" data-f="' + c[0] + '" aria-pressed="' + on + '" style="height: 44px; padding: 0 18px; border: 0; border-radius: 999px; background: ' +
            (on ? "#012efb" : "#ffffff") + "; color: " + (on ? "#ffffff" : "#0a0b12") + "; box-shadow: " +
            (on ? "none" : "0 1px 2px rgba(10,11,18,0.06), 0 8px 24px rgba(10,11,18,0.06)") + '; font: 700 14px/1 Manrope, sans-serif; cursor: pointer">' + c[1] + "</button>";
        }).join("");
      }
      if (list) {
        var rows = POSTS.filter(function (p, i) { return filter === "all" ? i > 0 : p.rukn === filter; }).slice(0, 10);
        list.innerHTML = rows.length ? rows.map(function (p, i) { return rowHTML(p, i === 0); }).join("") :
          '<li style="padding: 32px 28px; font: 600 16px/1.4 Manrope, sans-serif; color: #4a5068">Bu ruknda hozirça yangilik yöq.</li>';
      }
      var allLink = document.getElementById("allNewsLink");
      if (allLink) allLink.href = "yangiliklar.html" + (filter === "all" ? "" : "?rukn=" + filter);
      reveal();
    }
    if (chipsBox) {
      chipsBox.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-f]");
        if (b) { filter = b.getAttribute("data-f"); renderNews(); }
      });
    }

    // rukn tiles
    var rk = document.getElementById("rukns");
    if (rk) {
      rk.innerHTML = RUKN_KEYS.map(function (k, i) {
        return '<div class="rvi" style="flex: 1 1 0; min-width: 150px; transition-delay: ' + (i * 0.08).toFixed(2) + 's">' +
          '<a href="#yangiliklar" class="hv-lift" data-f="' + k + '" style="width: 100%; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 20px 12px 18px; border-radius: 16px; background-color: #0c1636; background-image: radial-gradient(circle at 50% 38%, rgba(1,46,251,0.6) 0%, rgba(1,46,251,0.14) 45%, rgba(12,22,54,0) 72%); box-shadow: 0 0 0 1px rgba(255,255,255,0.06) inset; text-decoration: none">' +
          art(k, 95, 3.6, 4.32) +
          '<span style="font: 700 13px/1 Manrope, sans-serif; letter-spacing: 0.06em; text-transform: uppercase; color: #f4f6ff; white-space: nowrap">' + RUKN[k] + "</span></a></div>";
      }).join("");
      rk.addEventListener("click", function (e) {
        var a = e.target.closest("a[data-f]");
        if (a) { filter = a.getAttribute("data-f"); renderNews(); }
      });
    }

    // today's key
    var picked = null, lastMinute = -1;
    var teethBox = document.getElementById("teeth"), selCard = document.getElementById("selCard");
    function todayState(now) {
      var today = dayKey(now), t = tash(now), mins = t.getUTCHours() * 60 + t.getUTCMinutes();
      var bySlot = [null, null, null, null, null];
      POSTS.forEach(function (p) {
        if (dayKey(new Date(p.time)) !== today) return;
        var s = slotIndex(p.time);
        if (!bySlot[s]) bySlot[s] = p;
      });
      var next = -1;
      for (var i = 0; i < SLOTS.length; i++) {
        if (!bySlot[i] && mins < SLOTS[i].end * 60) { next = i; break; }
      }
      return { bySlot: bySlot, next: next, mins: mins };
    }
    function renderKun(now) {
      var st = todayState(now), done = st.bySlot.filter(Boolean).length;
      if (picked === null) {
        picked = 0;
        for (var i = 0; i < 5; i++) if (st.bySlot[i]) picked = i;
        if (!done && st.next >= 0) picked = st.next;
      }
      var prog = document.getElementById("kunProgress"), stat = document.getElementById("kunStatus");
      if (prog) prog.textContent = done + " / 5";
      if (stat) {
        var s = st.next >= 0 ? SLOTS[st.next] : null;
        stat.textContent = !s ? (done === 5 ? "Bugungi kalit töliq. Ertaga 10:00 da yangi kun boşlanadi." : "Bugungi yangiliklar tugadi. Ertaga 10:00 da yangi kun boşlanadi.") :
          (st.mins >= s.h * 60 ? "Hozir " + pad(s.h) + ":00 yangiligi kutilmoqda." : "Keyingi yangilik " + pad(s.h) + ":00 da — " + left(s.h * 60 - st.mins) + " qoldi.");
      }
      if (teethBox) {
        teethBox.innerHTML = SLOTS.map(function (s, i) {
          var p = st.bySlot[i], isNext = i === st.next, missed = !p && !isNext && st.mins >= s.end * 60;
          var fill = p ? "#ffffff" : (isNext ? "transparent" : (missed ? "#2a55ff" : "#3a63ff"));
          var status = p ? "Çiqdi" : (isNext ? (st.mins >= s.h * 60 ? "Kutilmoqda" : left(s.h * 60 - st.mins) + " qoldi") : (missed ? "Yangilik bölmadi" : "Kutilmoqda"));
          var stColor = p ? "#ffffff" : (isNext ? "#a8d8ff" : "#d6e0ff");
          return '<button type="button" class="hv-tooth" data-i="' + i + '" aria-pressed="' + (i === picked) + '" style="display: flex; flex-direction: column; align-items: stretch; gap: 8px; padding: 0 0 8px; border: 0; background: transparent; color: #ffffff; cursor: pointer; text-align: left; font-family: Manrope, sans-serif">' +
            '<span class="tooth' + (isNext ? " pulse" : "") + '" style="transition-delay: ' + (0.2 + i * 0.14).toFixed(2) + "s; display: block; height: " + s.th + "px; background: " + fill + "; border: " + (isNext ? "3px dashed #ffffff" : "0") + '; border-top: 0"></span>' +
            '<span style="margin-top: 8px; font-family: Archivo, \'Arial Black\', sans-serif; font-weight: 900; font-stretch: 125%; font-size: 22px; line-height: 1">' + pad(s.h) + ":00</span>" +
            '<span style="font: 600 11px/1.3 Manrope, sans-serif; letter-spacing: 0.16em; text-transform: uppercase; color: #d6e0ff">' + RUKN[s.k] + "</span>" +
            '<span style="font: 700 13px/1.3 Manrope, sans-serif; color: ' + stColor + '">' + status + "</span>" +
            '<span style="display: block; height: 3px; width: 28px; background: ' + (i === picked ? "#ffffff" : "transparent") + '"></span></button>';
        }).join("");
      }
      if (selCard) {
        var sl = SLOTS[picked], post = st.bySlot[picked];
        var isNextP = picked === st.next, missedP = !post && !isNextP && st.mins >= sl.end * 60;
        var inner = post ?
          '<h3 style="margin: 0; font: 700 24px/1.25 Manrope, sans-serif; letter-spacing: -0.01em; color: #ffffff">' + esc(post.title) + "</h3>" +
          '<a href="' + postUrl(post) + '" class="hv-btn" style="display: inline-flex; align-items: center; gap: 8px; margin-top: 4px; font: 800 14px/1 Manrope, sans-serif; letter-spacing: 0.03em; text-transform: uppercase; color: #ffffff; text-decoration: none">Öqish' + arrow(18) + "</a>" :
          '<h3 style="margin: 0; font: 700 24px/1.25 Manrope, sans-serif; letter-spacing: -0.01em; color: #ffffff">' + (missedP ? "Bu vaqtda yangilik bölmadi." : "Bu yangilik " + pad(sl.h) + ":00 da çiqadi.") + "</h3>" +
          '<p style="margin: 0; font: 500 15px/1.45 Manrope, sans-serif; color: #d6e0ff">Kanalga qöşiling — birinçi bölib öqiysiz.</p>';
        selCard.innerHTML =
          (post && post.image ?
            '<img src="' + esc(post.image) + '" alt="" aria-hidden="true" style="flex: none; width: min(340px, 46%); aspect-ratio: 16 / 9; height: auto; border-radius: 12px; object-fit: cover; background: #050a1c">' :
            '<div aria-hidden="true" style="flex: none; width: 88px; height: 88px; border-radius: 16px; background-color: #050a1c; background-image: radial-gradient(circle at 50% 50%, rgba(1,46,251,0.9) 0%, rgba(1,46,251,0.25) 50%, rgba(5,10,28,0) 78%); display: grid; place-items: center">' +
            art(post ? post.rukn : sl.k, 79, 3, 3.6) + "</div>") +
          '<div style="display: flex; flex-direction: column; gap: 8px; min-width: 0">' +
          '<span style="font: 600 12px/1.5 Manrope, sans-serif; letter-spacing: 0.22em; text-transform: uppercase; color: #d6e0ff">' +
          (post ? fmtTime(post.time) + " · " + esc(RUKN[post.rukn] || "") : pad(sl.h) + ":00 · " + RUKN[sl.k]) + "</span>" + inner + "</div>";
      }
    }
    if (teethBox) {
      teethBox.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-i]");
        if (b) { picked = +b.getAttribute("data-i"); renderKun(new Date()); }
      });
    }

    // clock
    var cH = document.getElementById("clockH"), cM = document.getElementById("clockM"),
      colon = document.getElementById("colon"), bar = document.getElementById("secBar");
    function drawClock(now) {
      var t = tash(now), sec = t.getUTCSeconds();
      if (cH) { cH.textContent = pad(t.getUTCHours()); cM.textContent = pad(t.getUTCMinutes()); }
      if (colon) colon.style.opacity = sec % 2 ? "1" : "0.25";
      if (bar) bar.style.width = Math.round(sec / 59 * 100) + "%";
      var m = t.getUTCHours() * 60 + t.getUTCMinutes();
      if (m !== lastMinute) { lastMinute = m; renderKun(now); }
    }

    renderNews();
    var tick = 0;
    drawKey(0); drawHeadline(REDUCE ? 999 : 0); drawClock(new Date());
    reveal();
    setInterval(function () {
      if (!REDUCE) { tick++; drawKey(tick); drawHeadline(tick); }
      drawClock(new Date());
    }, REDUCE ? 1000 : 150);
  }

  // ---------- article page ----------
  var AD = "<div style=\"display: flex; flex-direction: column; gap: 10px; margin-top: 8px\">\n<p style=\"margin: 0; font: 600 11px/1.5 Manrope, sans-serif; letter-spacing: 0.22em; text-transform: uppercase; color: #4a5068\">Reklama</p>\n<div style=\"width: 100%; aspect-ratio: 728 / 90; min-height: 80px; border-radius: 16px; background: #f4f5f8; box-shadow: inset 0 0 0 1.5px #d9ddea; display: grid; place-items: center; font: 700 15px/1.3 Manrope, sans-serif; color: #4a5068\">Reklama joyi · 728×90</div>\n</div>";
  var CTA = "<div class=\"rv\" data-rv=\"acta\" style=\"margin-top: 16px; border-radius: 28px; background: #012efb; color: #ffffff; padding: 36px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 24px\">\n<div style=\"display: flex; flex-direction: column; gap: 8px; min-width: 0; max-width: 420px\">\n<p style=\"margin: 0; font: 600 12px/1.5 Manrope, sans-serif; letter-spacing: 0.22em; text-transform: uppercase; color: #d6e0ff\">MAQOLID Telegramda</p>\n<p style=\"margin: 0; font: 800 28px/1.15 Manrope, sans-serif; letter-spacing: -0.02em; color: #ffffff\">Bunday yangiliklarni <span style=\"color: #a8d8ff\">birinçi bölib öqing.</span></p>\n</div>\n<a href=\"https://t.me/MAQOLID\" class=\"hv-btn\" style=\"display: inline-flex; align-items: center; gap: 14px; height: 56px; padding: 0 22px; border-radius: 999px; background: #ffffff; color: #012efb; font: 800 15px/1 Manrope, sans-serif; letter-spacing: 0.03em; text-transform: uppercase; text-decoration: none; white-space: nowrap\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21.2 4.1 3.3 11c-.9.4-.8 1.6.1 1.9l4.3 1.4 1.7 5.2c.3.8 1.3 1 1.9.4l2.4-2.4 4.5 3.3c.7.5 1.7.1 1.9-.7l2.6-13.6c.2-1-.7-1.8-1.5-1.4Z\"></path><path d=\"m7.7 14.3 9.8-6.8\"></path></svg><span>Kanalga qöşiling</span></a>\n</div>";
  var TG_SVG = "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21.2 4.1 3.3 11c-.9.4-.8 1.6.1 1.9l4.3 1.4 1.7 5.2c.3.8 1.3 1 1.9.4l2.4-2.4 4.5 3.3c.7.5 1.7.1 1.9-.7l2.6-13.6c.2-1-.7-1.8-1.5-1.4Z\"></path><path d=\"m7.7 14.3 9.8-6.8\"></path></svg>";
  var LINK_SVG = "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"></path></svg>";

  function article() {
    loadPosts();
    var id = +(new URLSearchParams(location.search).get("id") || 0);
    var p = null;
    for (var i = 0; i < POSTS.length; i++) if (POSTS[i].id === id) p = POSTS[i];
    if (!p) p = POSTS[0];
    var box = document.getElementById("article");
    if (!p || !box) return;
    document.title = p.title + " — MAQOLID";
    var caption = "font: 600 12px/1.5 Manrope, sans-serif; letter-spacing: 0.22em; text-transform: uppercase";
    var bodyP = "margin: 0; font: 400 18px/1.7 Manrope, sans-serif; color: #1c2033";
    var text = (p.text && p.text.length) ?
      '<div style="display: flex; flex-direction: column; gap: 20px">' + p.text.map(function (t) { return '<p style="' + bodyP + '">' + esc(t) + "</p>"; }).join("") + "</div>" :
      '<div style="display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 24px; border-radius: 16px; background: #f4f5f8">' +
      '<p style="' + bodyP + '">Bu yangilikning töliq matni MAQOLID Telegram kanalida.</p>' +
      '<a href="' + TG + p.id + '" class="hv-btn" style="display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 16px; border-radius: 999px; background: #012efb; color: #ffffff; text-decoration: none; font: 700 14px/1 Manrope, sans-serif">' + TG_SVG + "<span>Telegramda öqish</span></a></div>";
    var source = p.source ?
      '<a href="' + esc(p.source) + '" rel="noopener" style="align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 12px 16px; border-radius: 12px; background: #f4f5f8; color: #012efb; text-decoration: none; font: 700 15px/1.3 Manrope, sans-serif">' +
      LINK_SVG + "<span>Manba" + (p.sourceLabel ? " · " + esc(p.sourceLabel) : "") + "</span></a>" : "";
    var share = encodeURIComponent(location.href);
    box.innerHTML =
      '<nav aria-label="Yöl" style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font: 600 14px/1.4 Manrope, sans-serif; color: #4a5068">' +
      '<a href="index.html" style="color: #4a5068; text-decoration: none">Boş sahifa</a><span aria-hidden="true">/</span><span style="color: #012efb">' + esc(RUKN[p.rukn] || "") + "</span></nav>" +
      '<div style="display: flex; flex-direction: column; gap: 16px">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px"><span style="' + caption + '; color: #012efb">' + esc(RUKN[p.rukn] || "") + "</span>" +
      '<time datetime="' + esc(p.time) + '" style="font: 600 14px/1.4 Manrope, sans-serif; color: #4a5068; font-variant-numeric: tabular-nums">' + fmtDate(p.time) + "</time></div>" +
      '<h1 style="margin: 0; font: 800 44px/1.1 Manrope, sans-serif; letter-spacing: -0.03em; color: #0a0b12; text-wrap: balance">' + esc(p.title) + "</h1></div>" +
      picture(p, 28) + text + source +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding-top: 20px; border-top: 1px solid #d9ddea">' +
      '<span style="' + caption + '; color: #4a5068">Ulaşiş</span>' +
      '<a class="hv-btn" href="https://t.me/share/url?url=' + share + '" style="display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 16px; border-radius: 999px; background: #012efb; color: #ffffff; text-decoration: none; font: 700 14px/1 Manrope, sans-serif">' + TG_SVG + "<span>Telegram</span></a>" +
      '<button type="button" class="hv-btn" id="copyLink" style="display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 16px; border: 0; border-radius: 999px; background: #ffffff; box-shadow: inset 0 0 0 1.5px #d9ddea; color: #0a0b12; cursor: pointer; font: 700 14px/1 Manrope, sans-serif">' + LINK_SVG + '<span id="copyLabel">Havolani nusxalash</span></button></div>' +
      AD + CTA;
    var cp = document.getElementById("copyLink");
    if (cp) cp.addEventListener("click", function () {
      try { navigator.clipboard.writeText(location.href); } catch (e) {}
      document.getElementById("copyLabel").textContent = "Nusxa olindi";
    });
    var more = document.getElementById("moreList");
    if (more) {
      more.innerHTML = POSTS.filter(function (q) { return q.id !== p.id; }).slice(0, 3).map(function (q, i) { return rowHTML(q, i === 0); }).join("");
    }
    reveal();
  }

  // ---------- all news page (search) ----------
  // Eski va yangi yozuvni bir xil qiladi: "ko'rinmas" = "körinmas", "shu" = "şu".
  function norm(t) {
    return String(t || "").toLowerCase()
      .replace(/o[‘’'`ʻʼ]/g, "ö")
      .replace(/g[‘’'`ʻʼ]/g, "ğ")
      .replace(/sh/g, "ş").replace(/ch/g, "ç")
      .replace(/[‘’'`ʻʼ"«»“”]/g, "")
      .replace(/\s+/g, " ").trim();
  }
  function allNews() {
    loadPosts();
    var params = new URLSearchParams(location.search);
    var filter = RUKN[params.get("rukn")] ? params.get("rukn") : "all";
    var input = document.getElementById("q"), chipsBox = document.getElementById("chips"),
      list = document.getElementById("allList"), count = document.getElementById("count");
    if (input) input.value = params.get("q") || "";
    var index = POSTS.map(function (p) {
      return { p: p, hay: norm([p.title, RUKN[p.rukn] || ""].concat(p.text || []).join(" ")) };
    });
    var CHIPS = [["all", "Hammasi"]].concat(RUKN_KEYS.map(function (k) { return [k, RUKN[k]]; }));
    function syncUrl(q) {
      var u = [];
      if (q) u.push("q=" + encodeURIComponent(q));
      if (filter !== "all") u.push("rukn=" + filter);
      try { history.replaceState(null, "", location.pathname + (u.length ? "?" + u.join("&") : "")); } catch (e) {}
    }
    function render() {
      var raw = input ? input.value.trim() : "";
      var terms = norm(raw).split(" ").filter(Boolean);
      chipsBox.innerHTML = CHIPS.map(function (c) {
        var on = filter === c[0];
        return '<button type="button" class="hv-btn" data-f="' + c[0] + '" aria-pressed="' + on + '" style="height: 44px; padding: 0 18px; border: 0; border-radius: 999px; background: ' +
          (on ? "#012efb" : "#ffffff") + "; color: " + (on ? "#ffffff" : "#0a0b12") + "; box-shadow: " +
          (on ? "none" : "0 1px 2px rgba(10,11,18,0.06), 0 8px 24px rgba(10,11,18,0.06)") + '; font: 700 14px/1 Manrope, sans-serif; cursor: pointer">' + c[1] + "</button>";
      }).join("");
      var rows = index.filter(function (x) {
        if (filter !== "all" && x.p.rukn !== filter) return false;
        for (var i = 0; i < terms.length; i++) if (x.hay.indexOf(terms[i]) < 0) return false;
        return true;
      }).map(function (x) { return x.p; });
      list.innerHTML = rows.length ? rows.map(function (p, i) { return rowHTML(p, i === 0); }).join("") :
        '<li style="padding: 32px 28px; font: 600 16px/1.4 Manrope, sans-serif; color: #4a5068">Hech narsa topilmadi. Boşqa söz bilan qidirib köring.</li>';
      if (count) count.textContent = raw ? "«" + raw + "» böyiça " + rows.length + " ta natija" : rows.length + " ta yangilik";
      syncUrl(raw);
      reveal();
    }
    chipsBox.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-f]");
      if (b) { filter = b.getAttribute("data-f"); render(); }
    });
    var timer = null;
    if (input) {
      input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(render, 120); });
      input.addEventListener("keydown", function (e) { if (e.key === "Escape") { input.value = ""; render(); } });
    }
    var form = document.getElementById("searchForm");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); render(); if (input) input.blur(); });
    render();
  }

  window.MAQOLID = { home: home, article: article, all: allNews };
})();

// ---- Bosh ekran: sönggi post; Videolavhalar: sayt içida öynatiş ----
(function () {
  var M = window.MAQOLID = window.MAQOLID || {};
  M.latest = function () {
    var P = window.MAQOLID_POSTS || [], p = P[0], box = document.getElementById("latestBox");
    if (!p || !box) return;
    var RU = { tech: "Texnologiya", space: "Kosmos", useful: "Foydali", fun: "Kun qiziqarlisi", science: "Fan" };
    var OY = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];
    var t = p.time || "", when = t ? +t.slice(8,10) + "-" + OY[+t.slice(5,7)-1] + ", " + t.slice(11,16) : "";
    var lead = (p.text && p.text[0]) || ""; if (lead.length > 230) lead = lead.slice(0, lead.lastIndexOf(" ", 220)) + "…";
    var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); };
    box.innerHTML = '<div style="display: flex; flex-direction: column; gap: 18px; align-items: flex-start; min-width: 0">' +
      '<p style="margin: 0; font: 600 12px/1.6 Manrope, sans-serif; letter-spacing: 0.22em; text-transform: uppercase; color: #a9b3d6"><span style="color: #f4f6ff; border-bottom: 2px solid #4d86ff; padding-bottom: 3px">' + (RU[p.rukn] || "") + '</span> · ' + when + ' · <span style="color: #19c2ff">Sönggi yangilik</span></p>' +
      '<h1 style="margin: 0; font: 800 clamp(30px, 3.8vw, 52px)/1.1 Manrope, sans-serif; letter-spacing: -0.02em; color: #f4f6ff">' + e(p.title) + '</h1>' +
      (lead ? '<p style="margin: 0; font: 400 19px/1.55 Manrope, sans-serif; color: #c8d0ee">' + e(lead) + '</p>' : '') +
      '<a href="maqola.html?id=' + p.id + '" class="hv-btn" style="display: inline-flex; align-items: center; gap: 12px; height: 56px; padding: 0 24px; border-radius: 999px; background: #1f5bff; color: #fff; box-shadow: 0 10px 36px rgba(31,91,255,0.55); font: 800 15px/1 Manrope, sans-serif; letter-spacing: 0.03em; text-transform: uppercase; text-decoration: none">Öqiş ⟶</a></div>' +
      '<a class="latest-media" href="maqola.html?id=' + p.id + '">' + (p.image ? '<img class="latest-img" src="' + e(p.image) + '" alt="">' : '<div class="latest-ph"><span style="font: 800 40px/1 Manrope, sans-serif; color: #fff">maqolid<b style="color:#9ec0ff">.</b></span></div>') + '</a>';
  };
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a.vbox[data-yt]");
    if (!a || a.classList.contains("on")) return;
    ev.preventDefault();
    a.classList.add("on");
    a.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + a.getAttribute("data-yt") + '?autoplay=1&rel=0" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  });
})();
