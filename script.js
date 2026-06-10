/* ============================================================
   TicketLao — script.js  (index.html · event-detail.html)
   ============================================================ */


/* ════════════════════════════════════════════════════════════
   0.  ຂໍ້ມູນ ແລະ ຟັງຊັ່ນໃຊ້ຮ່ວມກັນທຸກໜ້າ
   ════════════════════════════════════════════════════════════ */

const fmt = n => n === 0 ? "ຟຣີ" : n.toLocaleString() + " ກີບ";

const products = [
  { id:1,  name:"Pakse Half Marathon 2026",      cat:"sport",       emoji:"🏃", image:"picture/Pakse%20Haft%20marathon.jpg", date:"08 Nov 2026", time:"5:00 AM – 10:00 AM",  venue:"Champasak Grand Hotel yard, Pakse city",                           price:230000, org:"Green Step Laos"                  },
  { id:2,  name:"ROCK X RAP Music Festival",     cat:"concert",     emoji:"🎵", image:"picture/Roc%20x%20rap.jpg",           date:"12 jun 2026", time:"5:30 PM – 11:59 PM",  venue:"Champasak Grand Hotel, ປາກເຊ, ແຂວງຈໍາປາສັກ, ສປປ ລາວ",             price:249000, org:"Suly Sound System"                },
  { id:3,  name:"Luang Prabang Trail 2026",      cat:"sport",       emoji:"🏅", image:"picture/lpb%20h%20marathon.jpg",      date:"Oct 10, 2026", time:"6:00 - 18:00",        venue:"Luang Prabang",                                                    price:480000, org:"Green Step"                       },
  { id:4,  name:"Mekong Half Marathon 2026",     cat:"sport",       emoji:"🚴", image:"picture/mekong%20h%20marathon.jpg",   date:"27 SEP 2026",  time:"05:00-10:00",         venue:"Xaysetha economy develoment zone, Vientiane Capital, Laos",        price:220000, org:"Green Step"                       },
  { id:5,  name:"Web3 Dev tour",                 cat:"tech",        emoji:"₿",  image:"picture/bitcoin%20web3.jpg",          date:"27 may 2026",  time:"13:00 - 16:00",       venue:"ສະຖາບັນການທະນາຄານ",                                                price:0,      org:"lao it dev"                       },
  { id:6,  name:"R&B Hiphop SPACE RED CUP MINI", cat:"concert",    emoji:"🎤", image:"picture/retro%20camp.jpg",            date:"03 Apr 2026",  time:"7:00 PM – 11:00 PM",  venue:"Comedy Cafe & Bar",                                                price:60000,  org:"SPACE RED CUP"                    },
  { id:7,  name:"BIKE TO THE ROCK SS4",          cat:"sport",       emoji:"🚵", image:"picture/bike%20to%20the%20rock.jpg", date:"19 sep 2026",  time:"6:00-18:00",           venue:"khammouane Province",                                              price:900000, org:"Green Step"                       },
  { id:9,  name:"ASEAN QUIZ ການແຂ່ງຂັນຖາມ-ຕອບ ຄວາມຮູ້ກ່ຽວກັບອາຊຽນ ຄັ້ງທີ13", cat:"competition", emoji:"🏆", image:"picture/asean%20quiz.jpg", date:"26 jun 2026", time:"8:30 - 17:00", venue:"ສະໂມສອນໃຫຍ່ ມະຫາວິທະຍາໄລແຫ່ງຊາດ", price:50000,  org:"ມະຫາວິທະຍາໄລແຫ່ງຊາດ"            },
  { id:10, name:"Get together music festival",   cat:"concert",     emoji:"🎸", image:"picture/get%20together.jpg",          date:"16 jun 2026",  time:"18:00 - 23:59",       venue:"ຕະຫຼາດວັດວັງແດງ ຂ້າງໂຊຣູມນິສສັນ (ປະເທດໄທ)",                      price:150000, org:"Get Together"                     },
  { id:11, name:"Thailand National Book fair",   cat:"education",   emoji:"📚", image:"picture/book%20event.jpg",            date:"26 jun 2026",  time:"10:00 - 21:00",       venue:"Hall 5 – 8 Level LG Queen Sirikit National Convention Center",     price:0,      org:"PUBAT"                            },
  { id:12, name:"ລຳມ່ວນຊວນຊື່ນ",                 cat:"concert",     emoji:"🎶", image:"picture/lum%20muan.jpg",              date:"31 jun 2026",  time:"18:00 - 23:59",       venue:"ລານກິດຈະກໍາ ເຊັນທຣັນ ພິດສະນຸໂລກ (Central Phitsanulok), ປະເທດໄທ", price:120000, org:"Singha Life, Central Phitsanulok" },
];


/* ════════════════════════════════════════════════════════════
   1.  ໜ້າຫຼັກ  (index.html)
   ════════════════════════════════════════════════════════════ */

if (document.getElementById("productsGrid")) {

  let cart         = JSON.parse(sessionStorage.getItem("tl_main_cart") || "[]");
  let discount     = 0;
  let activeFilter = "all";
   const COUPONS    = { "6767": 0.05, "LAO2026": 0.10 };

  function getSubtotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }
  function getTotal()    { return Math.round(getSubtotal() * (1 - discount)); }

  function mergeExternalCart() {
    const ext = JSON.parse(sessionStorage.getItem("tl_cart") || "[]");
    ext.forEach(item => {
      const ex = cart.find(c => c.id === item.id && c.name === item.name);
      if (ex) { ex.qty += item.qty; }
      else    { cart.push({ ...item }); }
    });
    sessionStorage.removeItem("tl_cart");
    renderCart();
  }

  function catLabel(cat) {
    return {
      concert: "ດົນຕີ", sport: "ກິລາ", food: "ອາຫານ",
      tech: "ເທັກ", culture: "ວັດທະນະທຳ", education: "ການສຶກສາ", competition: "ການແຂ່ງຂັນ",
    }[cat] || cat;
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = "";
    products.forEach(p => {
      const visible = activeFilter === "all" || p.cat === activeFilter;
      const card = document.createElement("div");
      card.className = "product-card" + (visible ? "" : " hidden");
      card.dataset.cat = p.cat;
      card.innerHTML = `
        <a href="event-detail.html?id=${p.id}" class="card-link-area" style="text-decoration:none;color:inherit;display:block">
          <div class="card-img-placeholder" style="position:relative;cursor:pointer">
            ${p.image ? `<img src="${p.image}" class="card-img" alt="${p.name}">` : p.emoji}
            <span class="card-cat-badge">${catLabel(p.cat)}</span>
            <span class="card-detail-hint">ກົດເພື່ອເບິ່ງລາຍລະອຽດ →</span>
          </div>
          <div class="card-body">
            <div class="card-title">${p.name}</div>
            <div class="card-meta">
              <span>📅 ${p.date}</span>
              <span>📍 ${p.venue}</span>
            </div>
            <div class="card-price">${fmt(p.price)} <small>${p.price === 0 ? "" : "/ ຄົນ"}</small></div>
          </div>
        </a>
        <button class="add-btn" data-id="${p.id}">🛒 ເພີ່ມລົງກະຕ່າ</button>
      `;
      grid.appendChild(card);
    });
    grid.querySelectorAll(".add-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        addToCartIndex(+btn.dataset.id);
      });
    });
  }

  /* ── ການຈັດການກະຕ່າ ──────────────────────────────────────── */
  function addToCartIndex(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const existing = cart.find(x => x.id === id && x.name === p.name);
    if (existing) { existing.qty++; }
    else          { cart.push({ ...p, qty: 1 }); }
    renderCart();
    openCart();
    animateBadge();
  }

  function changeQtyIndex(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
    renderCart();
  }

  function removeItem(id) {
    cart = cart.filter(x => x.id !== id);
    renderCart();
  }

  function renderCart() {
    sessionStorage.setItem("tl_main_cart", JSON.stringify(cart));
    const container  = document.getElementById("cartItems");
    const badge      = document.getElementById("cartBadge");
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    badge.textContent = totalItems;

    if (cart.length === 0) {
      container.innerHTML = '<div class="cart-empty">ຍັງບໍ່ມີລາຍການ 🛒</div>';
    } else {
      container.innerHTML = cart.map(item => `
        <div class="cart-item">
          <div class="cart-item-emoji">${item.emoji}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${fmt(item.price * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQtyIndex(${item.id},-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQtyIndex(${item.id},1)">+</button>
            <button class="remove-btn" onclick="removeItem(${item.id})" title="ລຶບ">🗑</button>
          </div>
        </div>
      `).join("");
    }

    const sub = getSubtotal();
    const dis = Math.round(sub * discount);
    const tot = getTotal();
    document.getElementById("subtotalLabel").textContent = fmt(sub);
    document.getElementById("totalLabel").textContent    = fmt(tot);
    const discRow = document.getElementById("discountRow");
    if (discount > 0) {
      discRow.style.display = "flex";
      document.getElementById("discountLabel").textContent = "-" + fmt(dis) + " (" + (discount * 100) + "%)";
    } else {
      discRow.style.display = "none";
    }
  }

  /* ── Coupon ────────────────────────────────────────────────── */
  document.getElementById("applyCoupon").addEventListener("click", () => {
    const code = document.getElementById("couponInput").value.trim().toUpperCase();
    const msg  = document.getElementById("couponMsg");
    if (COUPONS[code] !== undefined) {
      discount = COUPONS[code];
      msg.textContent = `✅ ໃຊ້ໄດ້! ຫຼຸດ ${discount * 100}%`;
      msg.className   = "coupon-msg ok";
    } else {
      discount = 0;
      msg.textContent = "❌ ລະຫັດບໍ່ຖືກຕ້ອງ";
      msg.className   = "coupon-msg err";
    }
    renderCart();
  });

  /* ── Checkout ──────────────────────────────────────────────── */
  document.getElementById("customerForm").addEventListener("submit", e => {
    e.preventDefault();
    if (cart.length === 0) { alert("ກະລຸນາເລືອກສິນຄ້າກ່ອນ"); return; }
    const name  = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const orderData = {
      orderId:       "TK" + Date.now().toString().slice(-8).toUpperCase(),
      date:          new Date().toLocaleString("lo-LA"),
      customerName:  name,
      customerPhone: phone,
      items:         cart,
      subtotal:      getSubtotal(),
      discount,
      total:         getTotal(),
      couponCode:    discount > 0 ? document.getElementById("couponInput").value.trim().toUpperCase() : null,
    };
    localStorage.setItem("ticketlao_order", JSON.stringify(orderData));
    window.location.href = "receip.html";
  });

  /* ── ເປີດ / ປິດ ກະຕ່າ ─────────────────────────────────────── */
  function openCart() {
    document.getElementById("cartSidebar").classList.add("open");
    document.getElementById("cartOverlay").classList.add("open");
  }
  function closeCartFn() {
    document.getElementById("cartSidebar").classList.remove("open");
    document.getElementById("cartOverlay").classList.remove("open");
  }
  document.getElementById("cartToggle").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCartFn);
  document.getElementById("cartOverlay").addEventListener("click", closeCartFn);

  /* ── Filter ────────────────────────────────────────────────── */
  document.querySelectorAll(".filter-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.cat;
      document.querySelectorAll(".product-card").forEach(card => {
        card.classList.toggle("hidden", activeFilter !== "all" && card.dataset.cat !== activeFilter);
      });
    });
  });

  function animateBadge() {
    const b = document.getElementById("cartBadge");
    b.style.transform = "scale(1.5)";
    setTimeout(() => { b.style.transform = "scale(1)"; b.style.transition = "transform .2s"; }, 200);
  }

  window.changeQtyIndex = changeQtyIndex;
  window.removeItem     = removeItem;

  /* ── ເລີ່ມລະບົບ ─────────────────────────────────────────────── */
  renderProducts();
  mergeExternalCart();
  renderCart();

  const _nameEl  = document.getElementById("custName");
  const _phoneEl = document.getElementById("custPhone");
  _nameEl.value  = sessionStorage.getItem("tl_cust_name")  || "";
  _phoneEl.value = sessionStorage.getItem("tl_cust_phone") || "";
  _nameEl.addEventListener("input",  () => sessionStorage.setItem("tl_cust_name",  _nameEl.value));
  _phoneEl.addEventListener("input", () => sessionStorage.setItem("tl_cust_phone", _phoneEl.value));

  if (new URLSearchParams(location.search).get("opencart") === "1") {
    openCart();
    history.replaceState(null, "", location.pathname);
  }

}


/* ════════════════════════════════════════════════════════════
   2.  ໜ້າລາຍລະອຽດງານ  (event-detail.html)
   ════════════════════════════════════════════════════════════ */

if (document.getElementById("eventBanner")) {

  const catLabel = c => ({
    concert:     "🎵 ດົນຕີ",
    sport:       "🏃 ກິລາ",
    food:        "🍕 ອາຫານ",
    tech:        "💻 ເທັກໂນໂລຊີ",
    culture:     "🎎 ວັດທະນະທຳ",
    education:   "📚 ການສຶກສາ",
    competition: "🏆 ການແຂ່ງຂັນ",
  }[c] || c);

  const descriptions = {
    1:  "ງານແລ່ນ Pakse Half Marathon 2026 ແມ່ນການແຂ່ງຂັນແລ່ນທີ່ຍິ່ງໃຫຍ່ທີ່ສຸດໃນພາກໃຕ້ຂອງລາວ ຈັດຂຶ້ນທີ່ເຂດ ນະຄອນປາກເຊ ແຂວງຈຳປາສັກ.\n\nນັກແລ່ນຈາກທົ່ວລາວ ແລະ ຕ່າງປະເທດ ຈະໄດ້ສຳຜັດກັບທຳມະຊາດທີ່ງົດງາມ ບ້ານເຮືອນທີ່ຕິດລິມຝັ່ງແມ່ນ້ຳໂຂງ ພ້ອມດ້ວຍການບໍລິການທີ່ດີ.\n\nລາຍລະອຽດ Race Kit Collection:\n• ວັນທີ: 8 ພະຈິກ 2026\n• ເວລາ: 5:00 AM – 10:00 AM\n• ສະຖານທີ: Champasak Grand Hotel Yard, ປາກເຊ\n• ນັກແລ່ນທຸກຄົນຕ້ອງມາຮັບ Race Kit ໃນວັນ Expo",
    2:  "ງານຄອນເສີຣ໌ດສຸດມັນສ໌ ທີ່ເປັນການປະທະກັນລະຫວ່າງສິລະປິນສາຍ Rock ແລະ ສາຍ Rap ຊື່ດັງຂອງໄທ\n\nສຳລັບຄົນທີ່ຮັກດົນຕີ Rock ແລະ Rap ງານນີ້ບໍ່ຄວນພາດ!",
    3:  "ງານແລ່ນວິບາກ/ຜະຈົນໄພ (Trail Running) ທີ່ເມືອງມໍລະດົກໂລກ ຫຼວງພະບາງ ເຊິ່ງໄດ້ຮັບຮອງມາດຕະຖານຈາກ ITRA ແລະ UTMB Index ມີໄລຍະທາງ 10K, 16K, 30K, ແລະ 75K.",
    4:  "ງານແລ່ນມາຣາທອນລຽບແຄມຂອງ ເພື່ອສົ່ງເສີມການທ່ອງທ່ຽວ ແລະ ສຸຂະພາບ ມີ 3 ໄລຍະທາງໃຫ້ເລືອກຄື: 5 KM, 10 KM, ແລະ 21 KM.",
    5:  "ງານສໍາມະນາໃຫ້ຄວາມຮູ້ເພື່ອເຂົ້າໃຈພື້ນຖານ ແລະ ສ້າງສະມາດທາງການເງິນໃນໂລກດິຈິຕອນ ເຊັ່ນ: ຄວາມເຂົ້າໃຈກ່ຽວກັບ Bitcoin, WEB3.0 ແລະ ຄວາມປອດໄພໃນສະກຸນເງິນດິຈິຕອນ ບັນຍາຍໂດຍ ທ່ານ ອຸໄທ ໄຊອຸດົມ (CEO ບໍລິສັດ ລາວໄອທີ ພັດທະນາ).",
    6:  "R&B Hiphop SPACE RED CUP MINI CONCERT ງານຄອນເສີດນ້ອຍສຳລັບສຸດສໍາ ທີ່ Comedy Cafe.\n\nເຕັມໄປດ້ວຍ Vibe ດີ Music ເດັດ ແລະ ເຄື່ອງດື່ມສ່ວນຫຼຸດ.",
    7:  "ງານປັ່ນລົດຖີບທາງໄກເພື່ອທ່ອງທ່ຽວ ແລະ ຮ່ວມສົມທົບທຶນເຂົ້າໃນການອະນຸລັກສັດປ່າ (Support Wildlife Conservation).",
    9:  "ງານແຂ່ງຂັນຖາມ-ຕອບ ຄວາມຮູ້ກ່ຽວກັບອາຊຽນ ຄັ້ງທີ 13 ພາຍໃຕ້ຫົວຂໍ້ \"ການເສີມສ້າງປະຊາຄົມອາຊຽນດ້ວຍພື້ນຖານເສດຖະກິດສີຂຽວ ເພື່ອບັນລຸເປົ້າໝາຍການພັດທະນາແບບຍືນຍົງ\". ພາຍໃນງານມີການບັນຍາຍພິເສດຈາກແຂກຜູ້ຊົງຄຸນນະວຸດ, ການແຂ່ງຂັນ ແລະ ມີລາງວັນ/ຂອງແຈກແຖມຫຼາກຫຼາຍ.",
    10: "ງານຄອນເສີຣ໌ດຮວມຕົວສິລະປິນຣັອກ ແລະ ວົງດົນຕີຊື່ດັງ ນໍາໂດຍວົງ BIG ASS ພ້ອມດ້ວຍ FEEL-OUT, PN.BAND, ແລະ TOSNIYOM",
    11: "ງານສັບດາໜັງສືແຫ່ງຊາດ ຄັ້ງທີ 54 ແລະ ສັບດາໜັງສືນານາຊາດ ຄັ້ງທີ 24 ພາຍໃຕ້ແນວຄິດ \"Read The Legend\".",
    12: "ງານມະຫະກໍາຄອນເສີຣ໌ດໝໍລໍາ ແລະ ເພງລູກທົ່ງສຸດມ່ວນຊ່ວນ ນໍາໂດຍສິລະປິນສາວຊື່ດັງ",
  };

  const params = new URLSearchParams(location.search);
  const evId   = parseInt(params.get("id") || "1");
  const ev     = products.find(p => p.id === evId) || products[0];

  let evQty     = 1;
  let following = false;

  function updateBuyPanel() {
    document.getElementById("buyPrice").textContent   = fmt(ev.price);
    document.getElementById("buyTotal").textContent   = fmt(ev.price * evQty);
    document.getElementById("qtyDisplay").textContent = evQty;
  }

  function changeQtyDetail(d) {
    evQty = Math.max(1, Math.min(10, evQty + d));
    updateBuyPanel();
  }

  function toggleFollow() {
    following = !following;
    const btn = document.getElementById("followBtn");
    btn.textContent = following ? "✅ ກຳລັງຕິດຕາມ" : "🔔 ຕິດຕາມງານ";
    btn.classList.toggle("following", following);
  }

  function addToCartDetail() {
    const cartData = JSON.parse(sessionStorage.getItem("tl_cart") || "[]");
    const ex       = cartData.find(c => c.id === ev.id);
    if (ex) {
      ex.qty += evQty;
    } else {
      cartData.push({ id: ev.id, name: ev.name, emoji: ev.emoji, price: ev.price, qty: evQty, cat: ev.cat });
    }
    sessionStorage.setItem("tl_cart", JSON.stringify(cartData));
    showToast("✅ ເພີ່ມ " + evQty + " ໃບ ລົງກະຕ່າສຳເລັດ!");
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2500);
  }

  /* ── Render ໜ້າ ─────────────────────────────────────────────── */
  document.title = "TicketLao — " + ev.name;
  const bannerEmojiEl = document.getElementById("bannerEmoji");
  if (ev.image) {
    bannerEmojiEl.innerHTML = `<img src="${ev.image}" style="width:100%;height:100%;object-fit:cover;border-radius:20px;" alt="${ev.name}">`;
  } else {
    bannerEmojiEl.textContent = ev.emoji;
  }
  document.getElementById("bannerCat").textContent   = catLabel(ev.cat);
  document.getElementById("bannerTitle").textContent = ev.name;
  document.getElementById("bannerDate").textContent  = ev.date;
  document.getElementById("bannerVenue").textContent = ev.venue;
  document.getElementById("bannerPrice").textContent = fmt(ev.price);
  document.getElementById("eventDesc").textContent   = descriptions[ev.id] || "ຍັງບໍ່ມີຂໍ້ມູນ";
  document.getElementById("mapVenue").textContent    = ev.venue;
  document.getElementById("orgName").textContent     = ev.org;

  const infoData = [
    { label:"ວັນທີ",   val: ev.date },
    { label:"ເວລາ",    val: ev.time },
    { label:"ສະຖານທີ", val: ev.venue },
    { label:"ໝວດ",     val: catLabel(ev.cat) },
    { label:"ລາຄາ",    val: fmt(ev.price) },
    { label:"ຜູ້ຈັດ",  val: ev.org },
  ];
  document.getElementById("infoGrid").innerHTML = infoData.map(i =>
    `<div class="info-item"><div class="info-item-label">${i.label}</div><div class="info-item-val">${i.val}</div></div>`
  ).join("");

  updateBuyPanel();

  window.changeQty    = changeQtyDetail;
  window.addToCart    = addToCartDetail;
  window.toggleFollow = toggleFollow;

}
