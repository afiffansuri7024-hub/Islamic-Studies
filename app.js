/* Islamic Studies Grade 9 — Interactive Notes App */
const TH = {
  quran: 130,
  speech: 192,
  hypocrisy: 350,
  prereq: 205,
  salaah: 186,
  sawm: 265,
  hajj: 32,
  marriage: 325,
  madhhab: 170
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const R = document.documentElement;
const B = document.body;

const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch (e) {
    return d;
  }
};

const save = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {
    // Ignore storage quota / private mode errors
  }
};

let done = load("done", {});
let checks = load("checks", {});
let mode = load("theme", "light");
let T;
let deck = [];
let back = 0;
let score = 0;
let total = 0;
let pool = [];

if (mode) R.dataset.theme = mode;

const style = (id) => `--h:${TH[id]}`;

function render() {
  const [id, n] = location.hash.slice(1).split("-");
  const m = $("#m");
  T = D.find((x) => x.id === id);

  $("#up").hidden = $("#dl").hidden = !T;
  $("header a").textContent = T ? "← All topics" : "Islamic Studies · Grade 9";

  const rc = $("#rc").classList.contains("on") ? " recall" : "";

  if (!T) {
    scrollTo(0, 0);
    B.className = "";
    B.style.cssText = "";
    m.innerHTML =
      '<div class="hero">' +
      '<span class="badge">Islamic Studies · Grade 9</span>' +
      "<h1>Learning Portal</h1>" +
      "<p>Key Points  •  Lessons  •  Quizzes</p>" +
      "<p>Prepared by: Tr Afif Fansuri</p>" +
      "</div>" +
      '<div class="topics">' +
      D.map(
        (t) =>
          `<button class="topic" style="${style(t.id)}" data-go="${t.id}-0">` +
          `<small>${t.label}</small>` +
          `<b>${t.title}</b>` +
          `<small>${t.secs.filter((_, i) => done[t.id + i]).length} / ${t.secs.length} memorised</small>` +
          `</button>`
      ).join("") +
      "</div>";
    return;
  }

  B.className = "t-" + id + rc;
  B.style.cssText = style(id);

  m.innerHTML =
    `<div class="hero">` +
    `<span class="badge">${T.label}</span>` +
    `<h1>${T.title}</h1>` +
    `<p class="by">Prepared by: Tr Afif Fansuri</p>` +
    `</div>` +
    `<div class="tools">` +
    `<button data-act="openAll">Open all</button>` +
    `<button data-act="shutAll">Collapse all</button>` +
    `<button class="pri" data-act="cards">Flashcards</button>` +
    `<button data-act="game">Quiz me</button>` +
    `</div>` +
    (T.intro ? `<div class="intro">${T.intro}</div>` : "") +
    `<nav aria-label="Subtopic shortcuts">` +
    T.secs
      .map(
        (x, j) =>
          `<button data-jump="${j}">${x.t.replace(/^SECTION\s+/, "").replace(/\s+/g, " ")}</button>`
      )
      .join("") +
    `</nav>` +
    `<div id="body">` +
    T.secs
      .map(
        (x, j) =>
          `<section id="s${j}" class="open">` +
          acc(x, j) +
          `<div class="panel">${x.h}` +
          `<div class="end">` +
          `<button data-act="mark" data-j="${j}" class="${done[id + j] ? "on" : ""}">` +
          `${done[id + j] ? "Memorised ✓" : "Mark as memorised"}` +
          `</button></div></div></section>`
      )
      .join("") +
    `</div>`;

  // Restore saved revision checklist states for this topic
  $$('#body .ck input[type="checkbox"]').forEach((cb, idx) => {
    const key = `${id}:ck:${idx}`;
    cb.dataset.ck = key;
    cb.checked = !!checks[key];
  });

  if (+n) jump(+n);
  else scrollTo(0, 0);
  spy();
}

function acc(x) {
  const m = x.t.match(/^(?:SECTION\s+)?0?(\d+)[.\s]+([\s\S]*)/);
  return (
    `<button class="acc" data-act="fold" aria-expanded="true">` +
    (m ? `<span class="num">${m[1]}</span>` : "") +
    `<span><strong>${m ? m[2] : x.t}</strong><small>${x.s}</small></span>` +
    `<i class="chev">⌄</i></button>`
  );
}

function fold(sec, on) {
  sec.classList.toggle("open", on);
  sec.querySelector(".acc").setAttribute("aria-expanded", on);
}

function jump(j) {
  const x = $("#s" + j);
  if (x) {
    fold(x, true);
    x.scrollIntoView({ behavior: "smooth" });
  }
}

function spy() {
  const nav = $("nav");
  if (!nav) return;
  let c = 0;
  $$("#body section").forEach((x, j) => {
    if (x.getBoundingClientRect().top < 140) c = j;
  });
  const bs = [...nav.children];
  if (!bs[c] || bs[c].classList.contains("on")) return;
  bs.forEach((b, j) => b.classList.toggle("on", j === c));
  nav.scrollLeft = bs[c].offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + bs[c].offsetWidth / 2;
}

addEventListener("scroll", spy, { passive: true });

const mix = (a) => a.sort(() => Math.random() - 0.5);

function items(h) {
  const d = document.createElement("div");
  d.innerHTML = h;
  return [...d.querySelectorAll(".kv")].map((x) => {
    const q = x.querySelector(".k");
    const e = x.querySelector(".v");
    return {
      a: q.textContent.trim(),
      q: q.innerHTML,
      e: e.innerHTML,
      n: e.textContent.trim().length
    };
  });
}

const all = () => T.secs.map((x) => x.h).join("");

function card() {
  $("#dc").innerHTML = deck.length
    ? `<p>${deck.length} cards left</p>` +
      `<button class="box" style="width:100%;text-align:left;border-radius:16px;min-height:200px" data-act="flip">` +
      `${back ? deck[0].e : deck[0].q}</button>` +
      `<div class="row">` +
      `<button data-act="again">Try again later</button>` +
      `<button data-act="flip">Flip card</button>` +
      `<button class="pri" data-act="got">I know this</button>` +
      `</div>`
    : "<p>All cards done.</p>";
}

function ask() {
  if (!deck.length) {
    $("#dc").innerHTML = total
      ? `<h2>You scored ${score} / ${total}</h2>`
      : "<p>There is no quiz for this topic.</p>";
    return;
  }
  const c = deck[0];
  const others = mix([...new Set(pool.map((x) => x.a).filter((a) => a !== c.a))]).slice(0, 3);
  $("#dc").innerHTML =
    `<p>Which key point matches this explanation?</p>` +
    `<div class="box">${c.e}</div>` +
    mix([c.a, ...others])
      .map((a) => {
        const b = document.createElement("button");
        b.className = "opt";
        b.dataset.ok = +(a === c.a);
        b.textContent = a;
        return b.outerHTML;
      })
      .join("") +
    `<button class="pri" data-act="next" style="margin-top:8px">Next question</button>`;
}

const usable = (x) => x.a.length > 3 && x.a.length < 130 && x.n > 15 && x.a !== "Show answer key";

function game(h) {
  pool = items(all()).filter(usable);
  deck = mix(items(h).filter(usable)).slice(0, 8);
  total = deck.length;
  score = 0;
  ask();
  $("#dg").showModal();
}

const setAll = (on) => {
  $$("#body section").forEach((s) => fold(s, on));
  $$("#body .kv").forEach((k) => k.classList.toggle("show", on));
  $$("#body details").forEach((d) => (d.open = on));
};

const A = {
  openAll: () => setAll(true),
  shutAll: () => setAll(false),
  pdf: () => {
    const filename = `Grade9-${T.id}-notes.pdf`;
    const a = document.createElement("a");
    a.href = `pdfs/${filename}`;
    a.download = filename;
    B.append(a);
    a.click();
    a.remove();
  },
  close: () => $("#dg").close(),
  fold: (b) => {
    const s = b.closest("section");
    fold(s, !s.classList.contains("open"));
  },
  top: () => scrollTo({ top: 0, behavior: "smooth" }),
  mark: (b) => {
    const k = T.id + b.dataset.j;
    const on = (done[k] = !done[k]);
    save("done", done);
    b.classList.toggle("on", on);
    b.textContent = on ? "Memorised ✓" : "Mark as memorised";
  },
  cards: () => {
    deck = mix(items(all()));
    back = 0;
    card();
    $("#dg").showModal();
  },
  flip: () => {
    back ^= 1;
    card();
  },
  got: () => {
    deck.shift();
    back = 0;
    card();
  },
  again: () => {
    deck.push(deck.shift());
    back = 0;
    card();
  },
  game: () => game(all()),
  next: () => {
    deck.shift();
    ask();
  }
};

document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-go]");
  const b = e.target.closest("[data-act]");
  const p = e.target.closest("[data-jump]");
  const o = e.target.closest(".opt");
  const k = e.target.closest(".recall #body .k");

  if (g) location.hash = g.dataset.go;
  if (b && A[b.dataset.act]) A[b.dataset.act](b);
  if (p) jump(p.dataset.jump);
  if (k) k.parentNode.classList.toggle("show");
  if (o) {
    const box = o.parentNode;
    const first = !box.querySelector(".opt.ok");
    box.querySelectorAll(".opt").forEach((x) => {
      if (x.dataset.ok === "1") x.classList.add("ok");
    });
    if (o.dataset.ok !== "1") o.classList.add("no");
    else if (first && box.id === "dc") score++;
  }
});

document.addEventListener("change", (e) => {
  if (e.target.matches('#body .ck input[type="checkbox"]') && e.target.dataset.ck) {
    checks[e.target.dataset.ck] = e.target.checked;
    save("checks", checks);
  }
});

$("#rc").onclick = (e) => {
  const on = e.target.classList.toggle("on");
  B.classList.toggle("recall", on);
  e.target.setAttribute("aria-pressed", on);
  e.target.textContent = "Key points only: " + (on ? "on" : "off");
};

$("#th").onclick = () => {
  const dark = R.dataset.theme
    ? R.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  R.dataset.theme = dark ? "light" : "dark";
  save("theme", R.dataset.theme);
};

addEventListener("hashchange", render);
render();
