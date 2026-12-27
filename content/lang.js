const CONS = {
  // תחילת שורה ביוניקוד: [עברית, לטינית]
  4608: ["ה", "h"],
  4616: ["ל", "l"],
  4624: ["ה", "h"],
  4632: ["מ", "m"],
  4640: ["ס", "s"],
  4648: ["ר", "r"],
  4656: ["ס", "s"],
  4664: ["שׁ", "sh"],
  4672: ["ק", "q"],
  4704: ["בּ", "b"],
  4712: ["ב", "v"],
  4720: ["ת", "t"],
  4728: ["צ׳", "ch"],
  4736: ["ה", "h"],
  4752: ["נ", "n"],
  4760: ["נְי", "ny"],
  4768: ["א", ""],
  4776: ["כּ", "k"],
  4792: ["ה", "h"],
  4808: ["ו", "w"],
  4816: ["א", ""],
  4824: ["ז", "z"],
  4832: ["ז׳", "zh"],
  4840: ["י", "y"],
  4848: ["ד", "d"],
  4864: ["ג׳", "j"],
  4872: ["ג", "g"],
  4896: ["ט", "t'"],
  4904: ["צ׳", "ch'"],
  4912: ["פּ", "p'"],
  4920: ["צ", "ts'"],
  4928: ["צ", "ts'"],
  4936: ["פ", "f"],
  4944: ["פּ", "p"]
};
const LABIAL = { 4680: 4672, 4744: 4736, 4784: 4776, 4880: 4872 };
const GUTTURAL = /* @__PURE__ */ new Set([4608, 4624, 4736, 4768, 4816]);
const FINAL = { "מ": "ם", "נ": "ן", "צ": "ץ", "פ": "ף" };
const HE_V = ["ֶ", "וּ", "ִי", "ַא", "ֵ", "", "וֹ"], LA_V = ["e", "u", "i", "a", "é", "", "o"];
function mark(c, v) {
  return c.endsWith("׳") ? c.slice(0, -1) + v[0] + "׳" + v.slice(1) : c + v;
}
function translitWord(word) {
  const L = [...word].map((ch) => {
    const cp = ch.codePointAt(0), row = cp & ~7, k = cp & 7;
    if (CONS[row]) return { row, k };
    if (LABIAL[row]) return { row: LABIAL[row], k: k === 0 ? 0 : k === 2 ? 2 : k === 3 ? 3 : k === 4 ? 4 : 5, w: true };
    return { ch };
  });
  let he = "", la = "", silent = false;
  L.forEach((x, i) => {
    if (x.ch) {
      he += x.ch;
      la += x.ch;
      silent = false;
      return;
    }
    let [h, l] = CONS[x.row], k = x.k;
    const last = i === L.length - 1 || L[i + 1].ch;
    if (x.w) {
      h += "ְו";
      l += "w";
    }
    if (k === 7) {
      h += "ְו";
      l += "w";
      k = 3;
    }
    if (k === 0 && GUTTURAL.has(x.row)) k = 3;
    if (k === 5) {
      const voiced = i === 0 || x.w || !last && silent || (x.row === 4768 || x.row === 4816);
      silent = !voiced;
      if (voiced && x.row === 4808) {
        he += "ווּ";
        la += "wu";
      } else if (voiced) {
        he += mark(h, "ִ");
        la += l + "i";
      } else {
        if (x.row === 4808) he += "וּ";
        else if (last) he += FINAL[h] || h;
        else he += mark(h, "ְ");
        la += l;
      }
      return;
    }
    silent = false;
    let v = HE_V[k];
    if (k === 3 && GUTTURAL.has(x.row) && h === "א") v = "ַ";
    he += v[0] === "ֶ" || v[0] === "ִ" || v[0] === "ַ" || v[0] === "ֵ" ? mark(h, v) : h + v;
    if (last && (k === 0 || k === 4)) he += "ה";
    la += l + LA_V[k];
  });
  return { he, la };
}
function translit(text) {
  const p = text.replace(/[፣፤]/g, ",").split(" ").map(translitWord);
  return { he: p.map((x) => x.he).join(" "), la: p.map((x) => x.la).join(" ") };
}
const SAME = { 4640: 4656, 4624: 4608, 4736: 4608, 4816: 4768, 4928: 4920 };
const UNFINAL = { "ם": "מ", "ן": "נ", "ץ": "צ", "ף": "פ", "ך": "כ" };
function norm(s) {
  return [...s.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase().replace(/['"׳״’`?!.,()]/g, "")].map((ch) => {
    if (UNFINAL[ch]) return UNFINAL[ch];
    const cp = ch.codePointAt(0), row = cp & ~7;
    let k = cp & 7, to = SAME[row] || row;
    if (to === 4808 && k === 1) k = 5;
    if (to === 4608 || to === 4768) {
      if (k === 3) k = 0;
    }
    if (cp >= 4608 && cp < 4992) return String.fromCodePoint(to + k);
    return ch;
  }).join("").replace(/\s+/g, " ").trim();
}
const soft = (s) => norm(s).replace(/[אהוי]/g, "");
function parseWords(text) {
  let cat = "";
  const out = [];
  for (const line of text.split("\n")) {
    if (line.startsWith("#")) cat = line.slice(1).trim();
    else if (line.includes("|")) {
      const [am, he, en = ""] = line.split("|").map((s) => s.trim()), t = translit(am);
      out.push({ id: am + "|" + cat, am, he, en, cat, tr: t.he, la: t.la, n: { am: norm(am), he: norm(he), tr: norm(t.he), la: norm(t.la), en: norm(en), soft: soft(t.he) } });
    }
  }
  return out;
}
function searchWords(list, query) {
  const q = norm(query);
  if (!q) return query.trim() ? [] : list;
  const sq = /^[א-ת ]+$/.test(q) ? soft(query) : "";
  const score = (w) => {
    const f = [w.n.am, w.n.he, w.n.tr, w.n.la, w.n.en];
    if (f.includes(q) || (w.he + "," + w.en).replace(/\(.*?\)/g, "").split(",").some((x) => norm(x) === q)) return 5;
    if (f.some((x) => x.startsWith(q))) return 4;
    if (f.some((x) => x.includes(" " + q))) return 3;
    if (f.some((x) => x.includes(q))) return 2;
    if (sq.length > 1 && w.n.soft === sq) return 1;
    return 0;
  };
  return list.map((w, i) => [score(w), i, w]).filter((x) => x[0]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map((x) => x[2]);
}
const PRE = ["እንደ", "ስለ", "እየ", "ወደ", "የ", "በ", "ለ", "ከ"], SUF = ["ዎችን", "ዎቹ", "ዎች", "ችን", "ቹን", "ቹ", "ች", "ውን", "ዋን", "ዬን", "ዬ", "ዋ", "ው", "ን", "ና", "ም", "ስ"];
const NAMES = new Set("ሳኪማ ግንጊሌ ማጎዝዌ ቶማስ ሲምበግዊሬ ካላይ ዋንጋሪ ቩዚ ኖዚቤሌ አፒዮ አበበ አበበች አኒታ ራሂም አስካለ ቦራ እምቧይባድ እንቧይባድ ንጌዴ አየለ ብርቃ ጥላሁን ንያር ኦዶንጎ ቶም አንዲስዋ ሂሃ ካንያዳ ቲንጊ ክንዴ አበራ ዛማ ሐና ዳንኤል ሰላማዊት ዮናስ ታደሰ አልማዝ ማርታ ኤደን አቤል በቀለ ካሳ ደስታ".split(" "));
function lookupWord(index, word) {
  const clean = word.replace(/[^\u1200-\u135f]/g, ""), last6 = (s) => {
    const cp = s.codePointAt(s.length - 1);
    return s.slice(0, -1) + String.fromCodePoint((cp & ~7) + 5);
  };
  if (!clean) return null;
  const hit = (s) => index.get(norm(s));
  if (hit(clean)) return { w: hit(clean), exact: true };
  const heads = [clean, ...PRE.filter((p) => clean.startsWith(p)).map((p) => clean.slice(p.length))];
  const stems = heads.map((h) => [h, ...SUF.filter((x) => h.endsWith(x)).map((x) => h.slice(0, -x.length))].filter((s) => s.length > 1));
  for (const list of stems) for (const s of list) if (hit(s)) return { w: hit(s) };
  for (const list of stems) for (const s of list) if (hit(last6(s))) return { w: hit(last6(s)) };
  for (const list of stems) for (const s of list) if (NAMES.has(s)) return { name: s };
  return null;
}
