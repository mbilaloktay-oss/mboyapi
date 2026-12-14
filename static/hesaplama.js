/* MBO Yapı Sistem: hesaplama araçları (NVR disk, PoE yük ve bütçe, kompanzasyon).
   Yalnız hesap ve sayfa bağlama kodu. Dış kütüphane, analitik, çerez, tarayıcı depolaması ve ağ isteği yoktur.
   Hesap fonksiyonları saf fonksiyondur; Node ile de çağrılabilir (module.exports). */
(function (root) {
  "use strict";

  /* ---------- sayı yardımcıları ---------- */

  /** Türkçe yazımlı sayıyı okur: "2,5" ve "2.5" 2,5; "1.000" 1000. Okunamazsa NaN. */
  function parseTR(raw) {
    var s = String(raw == null ? "" : raw).replace(/\s+/g, "");
    if (s === "") return NaN;
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "");
    if (!/^\d+([.,]\d+)?$/.test(s)) return NaN;
    return Number(s.replace(",", "."));
  }

  /** Türkçe biçim: binlik nokta, ondalık virgül. */
  function fmt(n, d) {
    var s = Math.abs(n).toFixed(d);
    var parts = s.split(".");
    var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (n < 0 && Number(s) !== 0 ? "−" : "") + whole + (parts[1] ? "," + parts[1] : "");
  }

  /** Alan denetimi. rules: {min, max, xmin, optional}. Dönüş: {ok, v, empty, msg}. */
  function check(raw, rules) {
    var text = String(raw == null ? "" : raw).trim();
    rules = rules || {};
    if (text === "") {
      return rules.optional ? { ok: true, v: null, empty: true } : { ok: false, msg: "Bir değer girin." };
    }
    var v = parseTR(text);
    if (isNaN(v)) return { ok: false, msg: "Sayı girin; ondalık için virgül kullanın." };
    if (rules.xmin != null && !(v > rules.xmin)) return { ok: false, msg: fmt(rules.xmin, 0) + " değerinden büyük olmalıdır." };
    if (rules.min != null && v < rules.min) return { ok: false, msg: "En az " + fmtAuto(rules.min) + " olmalıdır." };
    if (rules.max != null && v > rules.max) return { ok: false, msg: "En çok " + fmtAuto(rules.max) + " olmalıdır." };
    return { ok: true, v: v };
  }

  function fmtAuto(n) {
    return fmt(n, 4).replace(/,?0+$/, "");
  }

  /* ---------- hesap fonksiyonları (saf) ---------- */

  /** NVR disk: kamera (adet), bit (Mbps), gun, oran (yüzde), pay (yüzde), disk (TB), raid. */
  function nvr(g) {
    var gunluk = (g.kamera * g.bit * 86400 * (g.oran / 100)) / (8 * 1e6);
    var paysiz = gunluk * g.gun;
    var payli = paysiz * (1 + g.pay / 100);
    var veri = Math.ceil(payli / g.disk - 1e-9);
    var ek = { "RAID yok": 0, "RAID 5": 1, "RAID 6": 2 }[g.raid];
    var toplam = g.raid === "RAID 10" ? 2 * veri : veri + ek;
    return { gunluk: gunluk, paysiz: paysiz, payli: payli, veri: veri, toplam: toplam };
  }

  /** PoE: satirlar [{adet, w}], pay (yüzde), butce (W ya da null), port (adet ya da null). */
  function poe(g) {
    var yuk = 0;
    var adet = 0;
    g.satirlar.forEach(function (s) { yuk += s.adet * s.w; adet += s.adet; });
    var gerekli = yuk * (1 + g.pay / 100);
    var butceYeter = g.butce == null ? null : g.butce + 1e-9 >= gerekli;
    var portYeter = g.port == null ? null : g.port >= adet;
    return {
      yuk: yuk,
      gerekli: gerekli,
      port: adet,
      butceYeter: butceYeter,
      eksik: butceYeter === false ? gerekli - g.butce : 0,
      portYeter: portYeter,
    };
  }

  /** Uygunluk metni: "Uygun", "Yetersiz: X W eksik", "Port sayısı yetersiz" ya da boşsa "—". */
  function poeSonuc(r) {
    var parts = [];
    if (r.butceYeter === false) parts.push("Yetersiz: " + fmt(r.eksik, 1) + " W eksik");
    if (r.portYeter === false) parts.push("Port sayısı yetersiz");
    if (parts.length) return parts.join(". ");
    return r.butceYeter === null && r.portYeter === null ? "—" : "Uygun";
  }

  function tanFi(c) {
    return Math.sqrt(Math.max(0, 1 - c * c)) / c;
  }

  /** Kompanzasyon: p (kW), cos1, cos2. Hedef mevcut değerden yüksek değilse hata:true, Qc yok. */
  function kvar(g) {
    var t1 = tanFi(g.cos1);
    var t2 = tanFi(g.cos2);
    if (!(g.cos2 > g.cos1)) return { tan1: t1, tan2: t2, qc: null, hata: true };
    return { tan1: t1, tan2: t2, qc: g.p * (t1 - t2), hata: false };
  }

  var K = { parseTR: parseTR, fmt: fmt, check: check, nvr: nvr, poe: poe, poeSonuc: poeSonuc, kvar: kvar };
  if (typeof module !== "undefined" && module.exports) module.exports = K;
  if (typeof document === "undefined") return;

  /* ---------- sayfa bağlama ---------- */

  var DASH = "—";

  function rulesOf(el) {
    var num = function (a) { return el.hasAttribute(a) ? Number(el.getAttribute(a)) : null; };
    return { min: num("data-min"), max: num("data-max"), xmin: num("data-xmin"), optional: el.hasAttribute("data-optional") };
  }

  function warnEl(el) {
    return document.getElementById(el.getAttribute("aria-describedby"));
  }

  function showWarn(el, msg) {
    var w = warnEl(el);
    if (!w) return;
    w.textContent = msg || "";
    w.hidden = !msg;
    if (msg) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
  }

  /** Sayı alanını okur ve uyarısını gösterir. Dönüş: check() sonucu. */
  function read(el) {
    var r = check(el.value, rulesOf(el));
    showWarn(el, r.ok ? "" : r.msg);
    return r;
  }

  /** Çıktı değerini yazar; alanın data-unit birimi varsa değerin yanına eklenir. */
  function setOut(box, key, text) {
    var o = box.querySelector('[data-out="' + key + '"]');
    if (!o) return;
    var u = o.getAttribute("data-unit");
    o.textContent = text + (u && text !== DASH ? " " + u : "");
  }

  function clearOut(box) {
    Array.prototype.forEach.call(box.querySelectorAll("[data-out]"), function (o) { o.textContent = DASH; });
  }

  function setMsg(box, text, bad) {
    var m = box.querySelector("[data-msg]");
    if (!m) return;
    m.textContent = text || "";
    m.hidden = !text;
    m.className = "calc__msg" + (bad ? " calc__msg--bad" : "");
  }

  function setMail(box, lines) {
    var a = box.querySelector("[data-quote]");
    if (!a) return;
    var href = "mailto:" + box.getAttribute("data-mail") + "?subject=" + encodeURIComponent(box.getAttribute("data-subject"));
    if (lines && lines.length) href += "&body=" + encodeURIComponent(lines.join("\r\n"));
    a.setAttribute("href", href);
  }

  /** Taslak e-posta gövdesi: yalnız girdiler ve çıktılar. */
  function mailLines(inputs, outputs) {
    return ["Girdiler:"].concat(inputs, ["", "Çıktılar:"], outputs);
  }

  function field(box, key) {
    return box.querySelector('[data-key="' + key + '"]');
  }

  function label(el) {
    var l = document.querySelector('label[for="' + el.id + '"]');
    if (!l) return "";
    var u = l.querySelector(".calc__unit");
    var t = l.cloneNode(true);
    var uu = t.querySelector(".calc__unit");
    if (uu) t.removeChild(uu);
    return { name: t.textContent.trim(), unit: u ? u.textContent.trim() : "" };
  }

  function inputLine(el) {
    var l = label(el);
    var v = el.tagName === "SELECT" ? el.value : el.value.trim();
    return l.name + ": " + v + (l.unit && l.unit !== DASH && el.tagName !== "SELECT" ? " " + l.unit : "");
  }

  /* --- NVR --- */
  function runNvr(box) {
    var keys = ["kamera", "bit", "gun", "oran", "pay", "disk"];
    var vals = {};
    var ok = true;
    keys.forEach(function (k) {
      var r = read(field(box, k));
      if (r.ok) vals[k] = r.v; else ok = false;
    });
    vals.raid = field(box, "raid").value;
    if (!ok) { clearOut(box); setMail(box, null); return; }
    var r = nvr(vals);
    setOut(box, "gunluk", fmt(r.gunluk, 2));
    setOut(box, "paysiz", fmt(r.paysiz, 2));
    setOut(box, "payli", fmt(r.payli, 2));
    setOut(box, "veri", fmt(r.veri, 0));
    setOut(box, "toplam", fmt(r.toplam, 0));
    setMail(box, mailLines(
      keys.concat(["raid"]).map(function (k) { return inputLine(field(box, k)); }),
      [
        "Günlük veri: " + fmt(r.gunluk, 2) + " TB/gün",
        "Paysız toplam: " + fmt(r.paysiz, 2) + " TB",
        "Paylı toplam: " + fmt(r.payli, 2) + " TB",
        "Veri diski sayısı: " + fmt(r.veri, 0),
        "Toplam disk sayısı (RAID dahil): " + fmt(r.toplam, 0),
      ]
    ));
  }

  /* --- PoE --- */
  function runPoe(box) {
    var ok = true;
    var satirlar = [];
    var lines = [];
    var rows = box.querySelectorAll("[data-row]");
    Array.prototype.forEach.call(rows, function (row, i) {
      var adetEl = row.querySelector("[data-adet]");
      var turEl = row.querySelector("[data-tur]");
      var ozelEl = row.querySelector("[data-ozel]");
      var ozelWrap = ozelEl.closest(".field");
      var custom = turEl.options[turEl.selectedIndex].hasAttribute("data-custom");
      ozelWrap.hidden = !custom;
      var a = read(adetEl);
      if (!a.ok) { ok = false; showWarn(ozelEl, ""); return; }
      if (!a.v) { showWarn(ozelEl, ""); return; } // boş ya da 0: satır kullanılmaz
      var w;
      if (custom) {
        var o = read(ozelEl);
        if (!o.ok) { ok = false; return; }
        w = o.v;
      } else {
        showWarn(ozelEl, "");
        w = Number(turEl.value);
      }
      satirlar.push({ adet: a.v, w: w });
      lines.push("Cihaz grubu " + (i + 1) + ": " + fmt(a.v, 0) + " adet, " + (custom ? "özel değer " + fmt(w, 1) + " W" : turEl.options[turEl.selectedIndex].text));
    });
    var pay = read(field(box, "pay"));
    var butce = read(field(box, "butce"));
    var port = read(field(box, "port"));
    if (!pay.ok || !butce.ok || !port.ok) ok = false;
    if (!ok) { clearOut(box); setMail(box, null); return; }
    var r = poe({ satirlar: satirlar, pay: pay.v, butce: butce.v, port: port.v });
    var sonuc = poeSonuc(r);
    setOut(box, "yuk", fmt(r.yuk, 1));
    setOut(box, "gerekli", fmt(r.gerekli, 1));
    setOut(box, "port", fmt(r.port, 0));
    setOut(box, "uygunluk", sonuc);
    var inputs = lines.concat([inputLine(field(box, "pay"))]);
    if (butce.v != null) inputs.push(inputLine(field(box, "butce")));
    if (port.v != null) inputs.push(inputLine(field(box, "port")));
    setMail(box, mailLines(inputs, [
      "Toplam PoE yükü: " + fmt(r.yuk, 1) + " W",
      "Gerekli PoE bütçesi: " + fmt(r.gerekli, 1) + " W",
      "Gereken PoE port sayısı: " + fmt(r.port, 0),
      "Uygunluk: " + sonuc,
    ]));
  }

  /* --- Kompanzasyon --- */
  function runKvar(box) {
    var keys = ["p", "cos1", "cos2"];
    var vals = {};
    var ok = true;
    keys.forEach(function (k) {
      var r = read(field(box, k));
      if (r.ok) vals[k] = r.v; else ok = false;
    });
    if (!ok) { clearOut(box); setMsg(box, ""); setMail(box, null); return; }
    var r = kvar(vals);
    setOut(box, "tan1", fmt(r.tan1, 4));
    setOut(box, "tan2", fmt(r.tan2, 4));
    if (r.hata) {
      setOut(box, "qc", DASH);
      setMsg(box, box.getAttribute("data-warn"), true);
      setMail(box, null);
      return;
    }
    setMsg(box, "");
    setOut(box, "qc", fmt(r.qc, 2));
    setMail(box, mailLines(
      keys.map(function (k) { return inputLine(field(box, k)); }),
      ["tan φ1: " + fmt(r.tan1, 4), "tan φ2: " + fmt(r.tan2, 4), "Gereken kompanzasyon gücü: " + fmt(r.qc, 2) + " kVAr"]
    ));
  }

  var RUN = { nvr: runNvr, poe: runPoe, kvar: runKvar };

  function bind(box) {
    var run = RUN[box.getAttribute("data-tool")];
    if (!run) return;
    var form = box.querySelector("form");
    var go = function () { run(box); };
    form.addEventListener("submit", function (e) { e.preventDefault(); go(); });
    form.addEventListener("input", go);
    form.addEventListener("change", go);
    go();
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll(".calc[data-tool]"), bind);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(typeof window !== "undefined" ? window : this);
