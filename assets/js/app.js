/* Bizim Mahsul — site mantığı: ortak header/footer, ürün listeleme, sepet, WhatsApp sipariş.
   Bağımlılık yok; derleme gerekmez. */
(function () {
  "use strict";
  var C = window.BM_CONFIG, P = window.BM_PRODUCTS || [], CATS = window.BM_CATEGORIES || [];
  var CART_KEY = "bm_cart_v1";

  /* ---------- yardımcılar ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function money(n) { return n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + C.currency; }
  function findProduct(id) { return P.filter(function (p) { return p.id === id; })[0]; }
  function findVariant(p, vid) { return p.variants.filter(function (v) { return v.id === vid; })[0]; }
  function waLink(text) { return "https://wa.me/" + C.whatsappNumber + (text ? "?text=" + encodeURIComponent(text) : ""); }
  var pageName = document.body.getAttribute("data-page") || "home";
  var base = document.body.getAttribute("data-base") || "";

  /* ---------- sepet (localStorage) ---------- */
  var Cart = {
    get: function () { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; } },
    set: function (items) { try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {} renderCart(); },
    add: function (pid, vid, qty) {
      var items = this.get(), hit = items.filter(function (i) { return i.pid === pid && i.vid === vid; })[0];
      if (hit) hit.qty += qty; else items.push({ pid: pid, vid: vid, qty: qty });
      this.set(items);
    },
    change: function (pid, vid, d) {
      var items = this.get();
      items.forEach(function (i) { if (i.pid === pid && i.vid === vid) i.qty += d; });
      this.set(items.filter(function (i) { return i.qty > 0; }));
    },
    remove: function (pid, vid) { this.set(this.get().filter(function (i) { return !(i.pid === pid && i.vid === vid); })); },
    clear: function () { this.set([]); },
    count: function () { return this.get().reduce(function (a, i) { return a + i.qty; }, 0); },
  };

  function resolved() {
    return Cart.get().map(function (i) {
      var p = findProduct(i.pid), v = p && findVariant(p, i.vid);
      return p && v ? { p: p, v: v, qty: i.qty } : null;
    }).filter(Boolean);
  }
  function cartTotal(lines) {
    var known = true, sum = 0;
    lines.forEach(function (l) { if (typeof l.v.price === "number") sum += l.v.price * l.qty; else known = false; });
    return { sum: sum, known: known && lines.length > 0 };
  }

  /* ---------- sipariş çıkışı (şimdi: WhatsApp / sonra: online ödeme) ---------- */
  function buildOrderText(lines) {
    var t = [C.orderGreeting, ""];
    lines.forEach(function (l) { t.push("• " + l.p.name + " (" + l.v.label + ") × " + l.qty); });
    var tot = cartTotal(lines);
    if (C.showPrices && tot.known) { t.push("", "Tahmini toplam: " + money(tot.sum)); }
    t.push("", "Teslimat adresi ve ödeme için bilgi verebilir misiniz?");
    return t.join("\n");
  }
  function checkout() {
    var lines = resolved();
    if (!lines.length) return;
    if (C.checkoutMode === "online") return checkoutOnline(lines);
    window.open(waLink(buildOrderText(lines)), "_blank", "noopener");
  }
  /* İLERİDE: e-ticaret geçişi burada yapılır.
     Seçenekler: iyzico/PayTR/Shopier ödeme sayfası, Stripe Checkout veya Shopify Buy Button.
     `lines` dizisi hazır: [{p: ürün, v: varyant, qty: adet}] */
  function checkoutOnline(lines) {
    alert("Online ödeme henüz aktif değil. WhatsApp ile sipariş verebilirsiniz.");
    window.open(waLink(buildOrderText(lines)), "_blank", "noopener");
  }

  /* ---------- bileşenler ---------- */
  var LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l17 10v22L24 45 7 35V13z" fill="#d98e04"/><path d="M24 11l10 6v14l-10 6-10-6V17z" fill="#fff4d6"/><circle cx="24" cy="24" r="4.5" fill="#d98e04"/></svg>';

  function headerHTML() {
    var nav = [
      ["index.html", "Ana Sayfa", "home"],
      ["urunler.html", "Ürünler", "catalog"],
      ["index.html#hikaye", "Hakkımızda", ""],
      ["index.html#sss", "SSS", ""],
      ["index.html#iletisim", "İletişim", ""],
    ].map(function (n) {
      return '<a href="' + base + n[0] + '"' + (n[2] && n[2] === pageName ? ' class="active"' : "") + ">" + n[1] + "</a>";
    }).join("");
    return '<a class="skip" href="#main">İçeriğe geç</a>' +
      '<div class="topbar">Siparişleriniz için WhatsApp: <a href="' + waLink() + '" target="_blank" rel="noopener">' + esc(C.phoneDisplay) + "</a></div>" +
      '<header class="site"><div class="container nav">' +
      '<a class="logo" href="' + base + 'index.html" aria-label="' + esc(C.brand) + ' ana sayfa">' + LOGO + "<span>" + esc(C.brand) + "</span></a>" +
      '<nav class="menu" id="menu" aria-label="Ana menü">' + nav + "</nav>" +
      '<div class="nav-actions"><button class="cart-btn" id="open-cart" aria-label="Sepeti aç">🛒<span class="cart-count" id="cart-count">0</span></button>' +
      '<button class="burger" id="burger" aria-label="Menüyü aç">☰</button></div></div></header>';
  }

  function footerHTML() {
    var social = C.instagram ? '<li><a href="' + esc(C.instagram) + '" target="_blank" rel="noopener">Instagram</a></li>' : "";
    var mail = C.email ? '<li><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a></li>" : "";
    return '<footer class="site"><div class="container"><div class="foot-grid">' +
      "<div><h4>" + esc(C.brand) + "</h4><p>" + esc(C.tagline) + ". Püren balı, ev yapımı mantı ve geleneksel salçalar.</p></div>" +
      "<div><h4>Bağlantılar</h4><ul>" +
      '<li><a href="' + base + 'urunler.html">Tüm ürünler</a></li>' +
      '<li><a href="' + base + 'index.html#hikaye">Hakkımızda</a></li>' +
      '<li><a href="' + base + 'index.html#sss">Sık sorulan sorular</a></li></ul></div>' +
      "<div><h4>İletişim</h4><ul>" +
      '<li><a href="tel:' + esc(C.phoneTel) + '">' + esc(C.phoneDisplay) + "</a></li>" + mail + social +
      "<li>" + esc(C.address) + "</li></ul></div></div>" +
      '<div class="foot-bottom">© ' + new Date().getFullYear() + " " + esc(C.brand) + " · bizimmahsul.com</div></div></footer>" +
      '<a class="fab" href="' + waLink("Merhaba, bilgi almak istiyorum.") + '" target="_blank" rel="noopener" aria-label="WhatsApp ile yazın">💬</a>' +
      '<div class="overlay" id="overlay"></div>' +
      '<aside class="drawer" id="drawer" aria-label="Sepet" aria-hidden="true">' +
      '<div class="drawer-head"><h3>Sepetiniz</h3><button id="close-cart" aria-label="Kapat" style="font-size:1.4rem">✕</button></div>' +
      '<div class="drawer-body" id="cart-body"></div><div class="drawer-foot" id="cart-foot"></div></aside>' +
      '<div class="toast" id="toast" role="status"></div>';
  }

  function priceHTML(p) {
    var prices = p.variants.filter(function (v) { return typeof v.price === "number"; }).map(function (v) { return v.price; });
    if (!C.showPrices || !prices.length) return '<span class="price"><small>Fiyat için WhatsApp\'tan sorun</small></span>';
    var min = Math.min.apply(null, prices);
    return '<span class="price">' + (prices.length > 1 ? "<small>başlayan</small> " : "") + money(min) + "</span>";
  }

  function mediaHTML(p, img) {
    return p.image ? '<img src="' + base + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<span role="img" aria-label="' + esc(p.name) + '">' + p.emoji + "</span>";
  }

  function cardHTML(p) {
    var anyStock = p.variants.some(function (v) { return v.inStock; });
    var opts = p.variants.map(function (v) {
      return '<option value="' + esc(v.id) + '"' + (v.inStock ? "" : " disabled") + ">" + esc(v.label) + (v.inStock ? "" : " (tükendi)") + "</option>";
    }).join("");
    return '<article class="card"><a class="card-img" href="' + base + "urun.html?id=" + esc(p.id) + '">' +
      (!anyStock ? '<span class="badge out">Tükendi</span>' : p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") + mediaHTML(p) + "</a>" +
      '<div class="card-body"><h3><a href="' + base + "urun.html?id=" + esc(p.id) + '">' + esc(p.name) + "</a></h3>" +
      '<div class="tags">' + (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
      "<p>" + esc(p.short) + "</p>" + priceHTML(p) +
      '<div class="card-actions"><select aria-label="' + esc(p.name) + ' seçenek" data-sel="' + esc(p.id) + '">' + opts + "</select>" +
      '<button class="btn btn-primary btn-sm" data-add="' + esc(p.id) + '"' + (anyStock ? "" : " disabled") + ">Sepete ekle</button></div></div></article>";
  }

  /* ---------- sepet çizimi ---------- */
  function renderCart() {
    var lines = resolved(), n = Cart.count();
    var cnt = $("#cart-count"); if (cnt) cnt.textContent = n;
    var body = $("#cart-body"), foot = $("#cart-foot");
    if (!body) return;
    if (!lines.length) {
      body.innerHTML = '<p class="empty">Sepetiniz boş.<br>Ürünlerimize göz atın 🍯</p>';
      foot.innerHTML = '<a class="btn btn-ghost" href="' + base + 'urunler.html">Ürünlere git</a>';
      return;
    }
    body.innerHTML = lines.map(function (l) {
      return '<div class="line-item"><div class="th">' + l.p.emoji + "</div><div><b>" + esc(l.p.name) + "</b><small>" + esc(l.v.label) +
        (C.showPrices && typeof l.v.price === "number" ? " · " + money(l.v.price) : "") + "</small>" +
        '<div><button class="rm" data-rm="' + esc(l.p.id) + "|" + esc(l.v.id) + '">Kaldır</button></div></div>' +
        '<div class="qty"><button data-dec="' + esc(l.p.id) + "|" + esc(l.v.id) + '" aria-label="Azalt">−</button><span>' + l.qty +
        '</span><button data-inc="' + esc(l.p.id) + "|" + esc(l.v.id) + '" aria-label="Artır">+</button></div></div>';
    }).join("");
    var tot = cartTotal(lines);
    foot.innerHTML =
      (C.showPrices && tot.known ? '<div class="total-row"><span>Tahmini toplam</span><span>' + money(tot.sum) + "</span></div>" : "") +
      '<button class="btn btn-wa" id="checkout">' + (C.checkoutMode === "online" ? "Siparişi tamamla" : "💬 WhatsApp ile sipariş ver") + "</button>" +
      '<p class="note">' + (C.checkoutMode === "online" ? "" : "Sepetiniz WhatsApp mesajına dönüşür; ödeme ve teslimat detayını birlikte netleştiririz.") + "</p>" +
      '<button class="note" id="clear-cart" style="text-decoration:underline;justify-self:start">Sepeti temizle</button>';
  }
  function openCart(on) {
    var d = $("#drawer"), o = $("#overlay"); if (!d) return;
    d.classList.toggle("on", on); o.classList.toggle("on", on); d.setAttribute("aria-hidden", on ? "false" : "true");
  }
  function toast(msg) {
    var t = $("#toast"); if (!t) return; t.textContent = msg; t.classList.add("on");
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove("on"); }, 1800);
  }

  /* ---------- sayfalar ---------- */
  function initHome() {
    var f = $("#featured"); if (f) f.innerHTML = P.filter(function (p) { return p.featured; }).map(cardHTML).join("");
    var c = $("#cats");
    if (c) c.innerHTML = CATS.map(function (k) {
      return '<a class="cat-card" href="' + base + "urunler.html?kategori=" + esc(k.id) + '"><div class="em">' + k.emoji + "</div><h3>" + esc(k.name) + "</h3><p>" + esc(k.text) + "</p></a>";
    }).join("");
    var ph = $all("[data-phone]"); ph.forEach(function (e) { e.textContent = C.phoneDisplay; e.setAttribute("href", "tel:" + C.phoneTel); });
    var ad = $all("[data-address]"); ad.forEach(function (e) { e.textContent = C.address; });
    var wa = $all("[data-wa]"); wa.forEach(function (e) { e.setAttribute("href", waLink("Merhaba, bilgi almak istiyorum.")); });
    var mp = $("[data-map]"); if (mp) mp.setAttribute("href", "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.address));
  }

  function initCatalog() {
    var params = new URLSearchParams(location.search), cat = params.get("kategori") || "all", q = "";
    var bar = $("#filters"), list = $("#list");
    function draw() {
      bar.innerHTML = '<button class="pill' + (cat === "all" ? " on" : "") + '" data-cat="all">Tümü</button>' +
        CATS.map(function (k) { return '<button class="pill' + (cat === k.id ? " on" : "") + '" data-cat="' + k.id + '">' + k.emoji + " " + esc(k.name) + "</button>"; }).join("") +
        '<input class="search" id="q" type="search" placeholder="Ürün ara…" aria-label="Ürün ara" value="' + esc(q) + '">';
      var items = P.filter(function (p) {
        return (cat === "all" || p.category === cat) && (!q || (p.name + " " + p.short).toLowerCase().indexOf(q.toLowerCase()) > -1);
      });
      list.innerHTML = items.length ? items.map(cardHTML).join("") : '<p class="empty" style="grid-column:1/-1">Aradığınız ürün bulunamadı.</p>';
      var qi = $("#q"); qi.addEventListener("input", function () {
        q = qi.value; var pos = qi.selectionStart; draw(); var n = $("#q"); n.focus(); n.setSelectionRange(pos, pos);
      });
    }
    bar.addEventListener("click", function (e) { var b = e.target.closest("[data-cat]"); if (b) { cat = b.getAttribute("data-cat"); draw(); } });
    draw();
  }

  function initProduct() {
    var id = new URLSearchParams(location.search).get("id"), p = findProduct(id), root = $("#pd");
    if (!p) { root.innerHTML = '<p class="empty">Ürün bulunamadı. <a href="' + base + 'urunler.html" style="text-decoration:underline">Tüm ürünlere dön</a></p>'; return; }
    document.title = p.name + " | " + C.brand;
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", p.short + " " + C.brand + ", Biga / Çanakkale.");
    var vid = (p.variants.filter(function (v) { return v.inStock; })[0] || p.variants[0]).id, qty = 1;
    function draw() {
      var v = findVariant(p, vid);
      root.innerHTML = '<div class="pd-img">' + mediaHTML(p) + "</div><div class=\"pd-info\">" +
        '<div class="crumbs"><a href="' + base + 'urunler.html">Ürünler</a> / ' + esc(p.name) + "</div><h1>" + esc(p.name) + "</h1>" +
        '<div class="tags">' + (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" +
        '<div class="price">' + (C.showPrices && typeof v.price === "number" ? money(v.price) : '<small>Fiyat için WhatsApp\'tan sorun</small>') + "</div>" +
        "<p>" + esc(p.description) + "</p>" +
        '<div class="opt"><label>Seçenek</label><div class="variants">' + p.variants.map(function (x) {
          return '<button class="variant' + (x.id === vid ? " on" : "") + '" data-v="' + esc(x.id) + '"' + (x.inStock ? "" : " disabled") + ">" + esc(x.label) + "</button>";
        }).join("") + "</div></div>" +
        '<div class="opt"><label>Adet</label><div class="qty"><button data-q="-1" aria-label="Azalt">−</button><span>' + qty + '</span><button data-q="1" aria-label="Artır">+</button></div></div>' +
        '<div class="pd-actions"><button class="btn btn-primary" id="pd-add"' + (v.inStock ? "" : " disabled") + ">Sepete ekle</button>" +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink("Merhaba, " + p.name + " (" + v.label + ") hakkında bilgi/sipariş vermek istiyorum.") + '">💬 Hemen sor</a></div></div>';
    }
    root.addEventListener("click", function (e) {
      var vb = e.target.closest("[data-v]"), qb = e.target.closest("[data-q]");
      if (vb) { vid = vb.getAttribute("data-v"); draw(); }
      else if (qb) { qty = Math.max(1, qty + parseInt(qb.getAttribute("data-q"), 10)); draw(); }
      else if (e.target.id === "pd-add") { Cart.add(p.id, vid, qty); toast("Sepete eklendi"); openCart(true); }
    });
    draw();
    var rel = $("#related");
    if (rel) rel.innerHTML = P.filter(function (x) { return x.id !== p.id; }).slice(0, 3).map(cardHTML).join("");
  }

  /* ---------- başlangıç ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    $("#site-header").innerHTML = headerHTML();
    $("#site-footer").innerHTML = footerHTML();
    if (pageName === "home") initHome();
    if (pageName === "catalog") initCatalog();
    if (pageName === "product") initProduct();
    renderCart();

    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("#open-cart")) return openCart(true);
      if (t.closest("#close-cart") || t.id === "overlay") return openCart(false);
      if (t.closest("#burger")) return $("#menu").classList.toggle("on");
      var add = t.closest("[data-add]");
      if (add) {
        var pid = add.getAttribute("data-add"), sel = $('[data-sel="' + pid + '"]', add.parentNode);
        Cart.add(pid, sel.value, 1); toast("Sepete eklendi"); return;
      }
      var inc = t.closest("[data-inc]"), dec = t.closest("[data-dec]"), rm = t.closest("[data-rm]");
      if (inc) { var a = inc.getAttribute("data-inc").split("|"); Cart.change(a[0], a[1], 1); }
      if (dec) { var b = dec.getAttribute("data-dec").split("|"); Cart.change(b[0], b[1], -1); }
      if (rm) { var c = rm.getAttribute("data-rm").split("|"); Cart.remove(c[0], c[1]); }
      if (t.id === "checkout") checkout();
      if (t.id === "clear-cart") Cart.clear();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") openCart(false); });
  });

  // Dışarıdan erişim (ileride entegrasyon için)
  window.BM = { Cart: Cart, checkout: checkout, buildOrderText: buildOrderText };
})();
