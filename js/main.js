/* D'ORO Pizzeria - js/main.js */
(function () {
  "use strict";
  var MENU = window.MENU, L = window.L;
  var WA = (window.CONFIG && window.CONFIG.WA_NUMBER) || "";
  var CATS = ["sig", "classic", "know", "sides", "pasta", "sweet", "drinks", "extras"];
  var lang = "ar", cart = {}, type = "del";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- الحالة والتخزين ---------- */
  try {
    var saved = JSON.parse(localStorage.getItem("doro_cart") || "{}");
    if (saved && typeof saved === "object") cart = saved;
    var sl = localStorage.getItem("doro_lang");
    if (sl === "en" || sl === "ar") lang = sl;
  } catch (e) {}
  function save() {
    try {
      localStorage.setItem("doro_cart", JSON.stringify(cart));
      localStorage.setItem("doro_lang", lang);
    } catch (e) {}
  }

  /* ---------- أدوات مساعدة ---------- */
  function t(k) { return L[lang][k]; }
  function nm(it) { return lang === "ar" ? it.ar : it.en; }
  function ds(it) { return lang === "ar" ? it.ard : it.end; }
  function byId(id) { for (var i = 0; i < MENU.length; i++) if (MENU[i].id === id) return MENU[i]; }
  function qty(id) { return cart[id] || 0; }
  function imgSrc(m) { return m.id === "dominica" ? "assets/img/dominica.jpg" : "assets/img/pizzas/" + m.img + ".webp"; }
  function count() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function total() { var s = 0; for (var k in cart) { var it = byId(k); if (it) s += it.price * cart[k]; } return s; }
  function setQ(id, n) {
    if (n <= 0) delete cart[id]; else cart[id] = n;
    save(); refreshControls(); renderCart();
  }

  /* ---------- عناصر الواجهة ---------- */
  function ctl(id) {
    var q = qty(id);
    if (!q) return '<button class="add" data-add="' + id + '">+ ' + t("add") + "</button>";
    return '<span class="q"><button data-dec="' + id + '" aria-label="-">−</button><b>' + q +
      '</b><button data-inc="' + id + '" aria-label="+">+</button></span>';
  }
  function price(p) { return '<span class="pr">' + p + " <small>" + t("sr") + "</small></span>"; }

  function renderMenu() {
    var h = "", tabs = "";
    CATS.forEach(function (c) {
      tabs += '<button class="tab" data-go="c_' + c + '">' + t("cats")[c] + "</button>";
      var its = MENU.filter(function (m) { return m.cat === c; });
      h += '<div id="c_' + c + '" class="mh"><h3>' + t("cats")[c] + "</h3><span>" + t("catsEn")[c] + "</span></div>";
      var withImg = its.filter(function (m) { return m.img; });
      var noImg = its.filter(function (m) { return !m.img; });
      if (withImg.length) {
        h += '<div class="grid">' + withImg.map(function (m) {
          var full = m.id === "dominica" ? ' class="cover"' : "";
          return '<article class="card"><div class="im">' +
            (m.tag === "best" ? '<span class="tg">' + t("best") + "</span>" : "") +
            "<img" + full + ' src="' + imgSrc(m) + '" alt="' + nm(m) + '" loading="lazy" width="560" height="560"></div>' +
            '<div class="bd"><h4>' + nm(m) + "</h4><p>" + ds(m) + '</p><div class="ft">' + price(m.price) +
            '<span data-ctl="' + m.id + '">' + ctl(m.id) + "</span></div></div></article>";
        }).join("") + "</div>";
      }
      if (noImg.length) {
        h += '<div class="rows"' + (withImg.length ? ' style="margin-top:22px"' : "") + ">" + noImg.map(function (m) {
          return '<div class="row"><div class="nm"><b>' + nm(m) +
            (m.tag === "dd" ? ' <span class="gold">· ' + t("dd") + "</span>" : "") + "</b>" +
            (ds(m) ? "<span>" + ds(m) + "</span>" : "") + "</div>" + price(m.price) +
            '<span data-ctl="' + m.id + '">' + ctl(m.id) + "</span></div>";
        }).join("") + "</div>";
      }
    });
    $("menuIn").innerHTML = h;
    $("tabsIn").innerHTML = tabs;
    lastCur = -1;
  }

  /* تحديث أزرار الإضافة فقط (بدون إعادة بناء القائمة، فلا يتحرك التمرير) */
  function refreshControls() {
    var spans = document.querySelectorAll("[data-ctl]");
    for (var i = 0; i < spans.length; i++) spans[i].innerHTML = ctl(spans[i].getAttribute("data-ctl"));
  }

  function renderCart() {
    var n = count(), s = total();
    var ks = Object.keys(cart).filter(function (k) { return byId(k); });
    $("cnt").textContent = n; $("barN").textContent = n;
    $("barT").textContent = s + " " + t("cur"); $("tot").textContent = s + " " + t("cur");
    $("bar").className = "bar" + (n ? " has" : "");
    $("lines").innerHTML = ks.length ? ks.map(function (k) {
      var it = byId(k);
      return '<div class="li"><div class="n">' + nm(it) + "<small>" + it.price + " " + t("cur") + '</small></div>' +
        '<span class="q"><button data-dec="' + k + '" aria-label="-">−</button><b>' + cart[k] +
        '</b><button data-inc="' + k + '" aria-label="+">+</button></span><b>' + it.price * cart[k] + "</b></div>";
    }).join("") : '<div class="mt">' + t("empty") + "</div>";
    $("ft").style.display = ks.length ? "flex" : "none";
  }

  function renderStatic() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var els = document.querySelectorAll("[data-i]");
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute("data-i"));
    $("lang").textContent = t("lang");
    $("tDel").textContent = t("delivery"); $("tPick").textContent = t("pickup");
    $("send").textContent = t("send");
    var d = byId("dominica");
    $("domName").textContent = nm(d); $("domDesc").textContent = ds(d);
    $("bdgName").textContent = nm(byId("doro"));
    $("barBtn").setAttribute("aria-label", t("viewCart"));
  }

  function renderAll() { renderStatic(); renderMenu(); refreshControls(); renderCart(); spy(); }

  /* ---------- الشريط المتحرك ---------- */
  (function () {
    var words = ["WOOD FIRED", "BLACK TRUFFLE", "BURRATA", "PORTOBELLO", "MOZZARELLA"], h = "";
    for (var r = 0; r < 4; r++) words.forEach(function (w) { h += "<span>" + w + "</span>✦"; });
    $("mq").innerHTML = h;
  })();

  /* ---------- السلة (فتح وإغلاق) ---------- */
  function openCart(on) {
    $("dr").classList.toggle("on", on);
    $("ov").classList.toggle("on", on);
    document.body.style.overflow = on ? "hidden" : "";
  }
  function setType(x) {
    type = x;
    $("tDel").className = x === "del" ? "on" : "";
    $("tPick").className = x === "pick" ? "on" : "";
    $("addrW").style.display = x === "del" ? "flex" : "none";
  }
  function flag(msg, id) {
    var f = $(id); f.style.borderColor = "#C0392B"; f.placeholder = msg; f.focus();
    setTimeout(function () { f.style.borderColor = ""; }, 2500);
  }

  /* ---------- إرسال الطلب عبر واتساب ---------- */
  function sendOrder() {
    var n = $("fn").value.trim(), p = $("fp").value.trim(), a = $("fa").value.trim(), o = $("fo").value.trim();
    if (!n) return flag(t("needName"), "fn");
    if (!p) return flag(t("needPhone"), "fp");
    if (type === "del" && !a) return flag(t("needAddr"), "fa");
    var ks = Object.keys(cart).filter(function (k) { return byId(k); });
    var m = t("msgHead") + "\n\n" + t("msgItems") + ":\n";
    ks.forEach(function (k) {
      var it = byId(k);
      m += "- " + cart[k] + " × " + nm(it) + " = " + it.price * cart[k] + " " + t("cur") + "\n";
    });
    m += "\n" + t("msgTotal") + ": " + total() + " " + t("cur") + "\n" +
      t("msgType") + ": " + (type === "del" ? t("delivery") : t("pickup")) + "\n" +
      t("msgName") + ": " + n + "\n" + t("msgPhone") + ": " + p + "\n";
    if (type === "del") m += t("msgAddr") + ": " + a + "\n";
    if (o) m += t("msgNotes") + ": " + o + "\n";
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(m), "_blank");
  }

  /* ---------- تتبع القسم النشط في شريط التبويبات ----------
     الإصلاح: لا نستخدم scrollIntoView هنا (كان يسحب الصفحة لأعلى أثناء التمرير).
     نحرّك شريط التبويبات الداخلي فقط، وعند تغيّر القسم النشط فقط. */
  var lastCur = -1, ticking = false;
  function spy() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var cur = 0;
      CATS.forEach(function (c, i) {
        var e = $("c_" + c);
        if (e && e.getBoundingClientRect().top < 180) cur = i;
      });
      if (cur === lastCur) return;
      lastCur = cur;
      var box = $("tabsIn"), tabs = box.children;
      for (var i = 0; i < tabs.length; i++) tabs[i].className = "tab" + (i === cur ? " on" : "");
      var el = tabs[cur];
      if (el) {
        var r = el.getBoundingClientRect(), cr = box.getBoundingClientRect();
        box.scrollLeft += (r.left + r.width / 2) - (cr.left + cr.width / 2);
      }
    });
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var a = b.getAttribute("data-add"), i = b.getAttribute("data-inc"),
        d = b.getAttribute("data-dec"), g = b.getAttribute("data-go");
    if (a) setQ(a, 1);
    else if (i) setQ(i, qty(i) + 1);
    else if (d) setQ(d, qty(d) - 1);
    else if (g) { var el = $(g); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  $("lang").onclick = function () { lang = lang === "ar" ? "en" : "ar"; save(); renderAll(); };
  $("cartBtn").onclick = function () { openCart(true); };
  $("barBtn").onclick = function () { openCart(true); };
  $("close").onclick = function () { openCart(false); };
  $("ov").onclick = function () { openCart(false); };
  $("tDel").onclick = function () { setType("del"); };
  $("tPick").onclick = function () { setType("pick"); };
  $("send").onclick = sendOrder;
  window.addEventListener("scroll", spy, { passive: true });

  setType("del");
  renderAll();
})();
