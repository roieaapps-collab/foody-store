// متجر فودي — نسخة العرض الثابتة (GitHub Pages)
// كل المنطق في المتصفح: لا سيرفر، لا PHP، لا قاعدة بيانات.
// السلة محفوظة في localStorage فقط.

var CURRENCY = 'ج.م';
var DELIVERY_FEE = 30;
var FREE_DELIVERY_OVER = 500;
var CART_KEY = 'foody_cart';

var CATEGORIES = [
  { id: 1, name: 'معلبات', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'زيوت وسمن', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'أرز ومكرونة وبقوليات', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'مشروبات', img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'ألبان وأجبان', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'حلويات وسناكس', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80' }
];

// الأكثر مبيعاً — تُعرض في قسم خاص أعلى المنتجات
var BEST_IDS = [1, 8, 16, 17, 23, 28];
var NEW_IDS = [18, 27];

function ratingOf(p) { return (4.3 + (p.id % 8) * 0.1).toFixed(1); }
function reviewsOf(p) { return 24 + p.id * 13; }
function badgeOf(p) {
  if (BEST_IDS.indexOf(p.id) !== -1) return { cls: 'best', text: 'الأكثر مبيعاً' };
  if (NEW_IDS.indexOf(p.id) !== -1) return { cls: 'new', text: 'جديد' };
  if (p.old) return { cls: 'discount', text: 'خصم ' + Math.round((1 - p.price / p.old) * 100) + '٪' };
  return null;
}
function starsHtml(p) {
  var r = parseFloat(ratingOf(p));
  var full = Math.round(r);
  var stars = '';
  for (var i = 0; i < 5; i++) stars += (i < full ? '★' : '☆');
  return '<div class="stars"><span class="star-icons">' + stars + '</span><span>' + ratingOf(p) + '</span><span class="reviews">(' + reviewsOf(p) + ' تقييم)</span></div>';
}

// نفس منتجات النسخة الكاملة (database.sql / demo_products.php) — 28 منتجاً
var PRODUCTS = [
  { id: 1,  cat: 1, name: 'تونة قطع في الزيت 185 جم', price: 68,  old: 78,  stock: 120, img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', desc: 'تونة قطع فاخرة في زيت نباتي، جاهزة للسلطات والسندوتشات.' },
  { id: 2,  cat: 1, name: 'فول مدمس معلب 400 جم', price: 22,  old: null, stock: 200, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', desc: 'فول مدمس جاهز على الأكل، بطعم بلدي أصيل.' },
  { id: 3,  cat: 1, name: 'ذرة حلوة معلبة 400 جم', price: 38,  old: null, stock: 150, img: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80', desc: 'ذرة حلوة ذهبية للسلطات والبيتزا.' },
  { id: 4,  cat: 1, name: 'صلصة طماطم 400 جم', price: 28,  old: 32,  stock: 180, img: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=800&q=80', desc: 'صلصة طماطم مركزة بطعم طبيعي للطبخ اليومي.' },
  { id: 5,  cat: 1, name: 'حمص معلب 400 جم', price: 32,  old: null, stock: 140, img: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80', desc: 'حمص جاهز للسلطات والفتة والحمص بالطحينة.' },
  { id: 6,  cat: 2, name: 'زيت عباد الشمس 1 لتر', price: 95,  old: 110, stock: 100, img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', desc: 'زيت عباد شمس نقي للقلي والطبخ.' },
  { id: 7,  cat: 2, name: 'زيت ذرة 1 لتر', price: 110, old: null, stock: 90,  img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', desc: 'زيت ذرة خفيف وصحي للطبخ والقلي.' },
  { id: 8,  cat: 2, name: 'سمن بلدي 700 جم', price: 285, old: 320, stock: 60,  img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', desc: 'سمن بلدي أصلي بطعم وريحة زمان.' },
  { id: 9,  cat: 2, name: 'زيت زيتون بكر 500 مل', price: 240, old: null, stock: 70,  img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', desc: 'زيت زيتون بكر ممتاز، عصر أول على البارد.' },
  { id: 10, cat: 2, name: 'سمن نباتي 1 كجم', price: 125, old: null, stock: 80,  img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', desc: 'سمن نباتي للطبخ والحلويات.' },
  { id: 11, cat: 3, name: 'أرز أبيض 1 كجم', price: 42,  old: null, stock: 250, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', desc: 'أرز أبيض حبة متوسطة، نضيف ومفروز.' },
  { id: 12, cat: 3, name: 'أرز بسمتي 1 كجم', price: 95,  old: 110, stock: 120, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', desc: 'أرز بسمتي طويل الحبة للكبسة والمندي.' },
  { id: 13, cat: 3, name: 'مكرونة سباجيتي 400 جم', price: 28,  old: null, stock: 200, img: 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80', desc: 'مكرونة سباجيتي من قمح فاخر، لا تلتصق.' },
  { id: 14, cat: 3, name: 'عدس أصفر 1 كجم', price: 58,  old: null, stock: 160, img: 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80', desc: 'عدس أصفر مفروز لشوربة العدس والكشري.' },
  { id: 15, cat: 3, name: 'فول بلدي 1 كجم', price: 48,  old: null, stock: 170, img: 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80', desc: 'فول بلدي حبة كبيرة للتدميس.' },
  { id: 16, cat: 4, name: 'شاي أسود 100 كيس', price: 85,  old: 95,  stock: 130, img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', desc: 'شاي أسود فاخر بطعم قوي ولون ذهبي.' },
  { id: 17, cat: 4, name: 'قهوة تركي 200 جم', price: 120, old: null, stock: 110, img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80', desc: 'قهوة تركي مطحونة طازة بوش مظبوط.' },
  { id: 18, cat: 4, name: 'عصير برتقال 1 لتر', price: 45,  old: null, stock: 90,  img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80', desc: 'عصير برتقال طبيعي بدون مواد حافظة.' },
  { id: 19, cat: 4, name: 'مياه معدنية 1.5 لتر × 6', price: 55,  old: null, stock: 200, img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80', desc: 'كرتونة مياه معدنية طبيعية 6 زجاجات.' },
  { id: 20, cat: 4, name: 'مشروب غازي 2.25 لتر', price: 35,  old: null, stock: 150, img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80', desc: 'مشروب غازي بطعم الكولا، ساقع ومنعش.' },
  { id: 21, cat: 5, name: 'لبن كامل الدسم 1 لتر', price: 42,  old: null, stock: 100, img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', desc: 'لبن طازج كامل الدسم مبستر.' },
  { id: 22, cat: 5, name: 'جبنة قريش 500 جم', price: 65,  old: null, stock: 80,  img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', desc: 'جبنة قريش بلدي طازة، خفيفة وصحية.' },
  { id: 23, cat: 5, name: 'جبنة رومي 500 جم', price: 145, old: 160, stock: 70,  img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', desc: 'جبنة رومي قديمة بطعم قوي أصيل.' },
  { id: 24, cat: 5, name: 'زبادي طبيعي 170 جم × 4', price: 48,  old: null, stock: 120, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80', desc: 'زبادي طبيعي كريمي، عبوة 4 قطع.' },
  { id: 25, cat: 5, name: 'جبنة موزاريلا 400 جم', price: 95,  old: null, stock: 90,  img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', desc: 'موزاريلا مبشورة تسيح للبيتزا والمعجنات.' },
  { id: 26, cat: 6, name: 'بسكويت شوكولاتة 200 جم', price: 30,  old: null, stock: 180, img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80', desc: 'بسكويت بالشوكولاتة، مقرمش ولذيذ مع الشاي.' },
  { id: 27, cat: 6, name: 'شيبس بطاطس 150 جم', price: 25,  old: null, stock: 220, img: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80', desc: 'شيبس بطاطس مقرمش بطعم الجبنة.' },
  { id: 28, cat: 6, name: 'شوكولاتة بالحليب 100 جم', price: 45,  old: 55,  stock: 160, img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80', desc: 'شوكولاتة بالحليب بطعم غني وناعم.' }
];

function catName(id) {
  for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i].name;
  return '';
}
function productById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}
function fmt(n) { return Number(n).toLocaleString('en-US') + ' ' + CURRENCY; }
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ---------- السلة (localStorage) ---------- */
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '{}'); } catch (e) { return {}; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function cartCount() {
  var c = getCart(), n = 0;
  for (var k in c) n += c[k];
  return n;
}
function cartSubtotal() {
  var c = getCart(), total = 0;
  for (var k in c) { var p = productById(Number(k)); if (p) total += p.price * c[k]; }
  return total;
}
function deliveryFee(subtotal) {
  if (subtotal <= 0) return 0;
  if (subtotal >= FREE_DELIVERY_OVER) return 0;
  return DELIVERY_FEE;
}
function flyToCart(sourceImg) {
  var target = document.querySelector('.cart-btn');
  if (!sourceImg || !target) return;
  var from = sourceImg.getBoundingClientRect();
  var to = target.getBoundingClientRect();
  var clone = sourceImg.cloneNode();
  clone.className = 'fly-img';
  clone.style.left = from.left + 'px';
  clone.style.top = from.top + 'px';
  clone.style.width = from.width + 'px';
  clone.style.height = from.height + 'px';
  document.body.appendChild(clone);
  requestAnimationFrame(function () {
    clone.style.left = (to.left + to.width / 2 - 14) + 'px';
    clone.style.top = (to.top + to.height / 2 - 14) + 'px';
    clone.style.width = '28px';
    clone.style.height = '28px';
    clone.style.opacity = '0.25';
    clone.style.borderRadius = '50%';
  });
  setTimeout(function () { clone.remove(); }, 750);
}
function shakeCartBtn() {
  var btn = document.querySelector('.cart-btn');
  if (!btn) return;
  btn.classList.remove('shake');
  void btn.offsetWidth;
  btn.classList.add('shake');
}
function addToCart(id, qty, btn) {
  var c = getCart();
  c[id] = (c[id] || 0) + (qty || 1);
  saveCart(c);
  updateCartBadge();
  renderCartDrawer();
  var p = productById(id);
  if (btn) {
    var card = btn.closest('.product-card');
    var img = card ? card.querySelector('.product-media img, img') : null;
    flyToCart(img);
    var original = btn.innerHTML;
    btn.classList.add('added');
    btn.innerHTML = '✓ تمت الإضافة';
    btn.disabled = true;
    setTimeout(function () {
      btn.classList.remove('added');
      btn.innerHTML = original;
      btn.disabled = false;
    }, 1300);
  }
  shakeCartBtn();
  showToast('تمت إضافة "' + (p ? p.name : '') + '" إلى السلة');
}
function setQty(id, qty) {
  var c = getCart();
  if (qty <= 0) delete c[id]; else c[id] = qty;
  saveCart(c);
  updateCartBadge();
  renderCartDrawer();
  if (typeof renderCartPage === 'function') renderCartPage();
  if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
}
function removeFromCart(id) { setQty(id, 0); }
function clearCart() {
  saveCart({});
  updateCartBadge();
  renderCartDrawer();
  if (typeof renderCartPage === 'function') renderCartPage();
  if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
}
function updateCartBadge() {
  var els = document.querySelectorAll('.cart-count');
  for (var i = 0; i < els.length; i++) els[i].textContent = cartCount();
}

/* ---------- تنبيه ---------- */
var toastTimer = null;
function showToast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2000);
}

/* ---------- عرض المنتجات (index.html) ---------- */
var activeCat = 0;
var searchTerm = '';

function productCardHtml(p, index) {
  var badge = badgeOf(p);
  var badgeHtml = badge ? '<span class="badge ' + badge.cls + '">' + badge.text + '</span>' : '';
  var old = p.old ? '<del>' + fmt(p.old) + '</del><span class="save">وفّر ' + fmt(p.old - p.price) + '</span>' : '';
  var delay = ((index || 0) % 4) * 70;
  return '<article class="product-card reveal" style="transition-delay:' + delay + 'ms">' +
    '<div class="product-media">' + badgeHtml +
    '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
    '<div class="product-body">' +
    '<span class="product-cat">' + esc(catName(p.cat)) + '</span>' +
    '<h3>' + esc(p.name) + '</h3>' +
    starsHtml(p) +
    '<p class="product-desc">' + esc(p.desc) + '</p>' +
    '<div class="product-price"><strong>' + fmt(p.price) + '</strong>' + old + '</div>' +
    '<p class="stock">متوفر: ' + p.stock + ' قطعة</p>' +
    '<button class="btn btn-add" onclick="addToCart(' + p.id + ', 1, this)">أضف إلى السلة</button>' +
    '</div></article>';
}

function renderProducts() {
  var grid = document.getElementById('products-grid');
  if (!grid) return;
  var list = PRODUCTS.filter(function (p) {
    var okCat = activeCat === 0 || p.cat === activeCat;
    var okSearch = !searchTerm || p.name.indexOf(searchTerm) !== -1 || p.desc.indexOf(searchTerm) !== -1 || catName(p.cat).indexOf(searchTerm) !== -1;
    return okCat && okSearch;
  });
  var countEl = document.getElementById('results-count');
  if (countEl) countEl.innerHTML = 'عرض <strong>' + list.length + ' منتج</strong> من ' + PRODUCTS.length;
  if (!list.length) {
    grid.innerHTML = '<div class="empty">لا توجد منتجات مطابقة لبحثك. جرّب كلمة أخرى أو تصنيفاً آخر.</div>';
    return;
  }
  grid.innerHTML = list.map(productCardHtml).join('');
  observeReveals();
}

function renderBestSellers() {
  var grid = document.getElementById('best-grid');
  if (!grid) return;
  var list = PRODUCTS.filter(function (p) { return BEST_IDS.indexOf(p.id) !== -1; });
  grid.innerHTML = list.map(productCardHtml).join('');
  observeReveals();
}

function renderCategories() {
  var wrap = document.getElementById('categories');
  if (!wrap) return;
  var html = CATEGORIES.map(function (c) {
    var count = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
    return '<button type="button" class="cat-card reveal' + (activeCat === c.id ? ' active' : '') + '" onclick="setCategory(' + c.id + ')">' +
      '<img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy">' +
      '<span class="cat-arrow">↙</span>' +
      '<span class="cat-card-body"><span class="cat-name">' + esc(c.name) + '</span><span>' + count + ' منتج</span></span>' +
      '</button>';
  }).join('');
  wrap.innerHTML = html;
  observeReveals();
}
function setCategory(id) {
  activeCat = id;
  renderCategories();
  renderProducts();
  var grid = document.getElementById('products-grid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- درج السلة (index.html) ---------- */
function renderCartDrawer() {
  var body = document.getElementById('cart-drawer-body');
  var foot = document.getElementById('cart-drawer-foot');
  if (!body) return;
  var c = getCart();
  var keys = Object.keys(c);
  if (!keys.length) {
    body.innerHTML = '<p class="empty">سلتك فارغة. أضف منتجات من المتجر.</p>';
    if (foot) foot.innerHTML = '';
    return;
  }
  var subtotal = cartSubtotal();
  var fee = deliveryFee(subtotal);
  body.innerHTML = keys.map(function (k) {
    var p = productById(Number(k));
    if (!p) return '';
    return '<div class="cart-item">' +
      '<img src="' + p.img + '" alt="' + esc(p.name) + '">' +
      '<div class="cart-item-info"><h4>' + esc(p.name) + '</h4>' +
      '<p>' + fmt(p.price) + ' × ' + c[k] + ' = <strong>' + fmt(p.price * c[k]) + '</strong></p></div>' +
      '<div class="qty-controls">' +
      '<button onclick="setQty(' + p.id + ',' + (c[k] + 1) + ')" aria-label="زيادة">+</button>' +
      '<span>' + c[k] + '</span>' +
      '<button onclick="setQty(' + p.id + ',' + (c[k] - 1) + ')" aria-label="تقليل">−</button>' +
      '</div></div>';
  }).join('');
  if (foot) {
    foot.innerHTML =
      '<div class="summary-row"><span>المجموع الفرعي</span><span>' + fmt(subtotal) + '</span></div>' +
      '<div class="summary-row"><span>التوصيل</span><span>' + (fee === 0 ? '<span class="free-delivery">مجاني</span>' : fmt(fee)) + '</span></div>' +
      '<div class="summary-row total"><span>الإجمالي</span><span>' + fmt(subtotal + fee) + '</span></div>' +
      '<a class="btn" style="width:100%;margin-top:12px" href="checkout.html">إتمام الطلب</a>' +
      '<a class="btn btn-secondary" style="width:100%;margin-top:8px" href="cart.html">عرض السلة كاملة</a>';
  }
}
function openCart() {
  var d = document.getElementById('cart-drawer');
  var o = document.getElementById('cart-overlay');
  if (d) d.classList.add('open');
  if (o) o.classList.add('show');
  renderCartDrawer();
}
function closeCart() {
  var d = document.getElementById('cart-drawer');
  var o = document.getElementById('cart-overlay');
  if (d) d.classList.remove('open');
  if (o) o.classList.remove('show');
}

/* ---------- صفحة السلة (cart.html) ---------- */
function renderCartPage() {
  var wrap = document.getElementById('cart-page-body');
  if (!wrap) return;
  var c = getCart();
  var keys = Object.keys(c);
  var summary = document.getElementById('cart-summary');
  if (!keys.length) {
    wrap.innerHTML = '<div class="empty">سلتك فارغة. <a href="index.html">تصفح المنتجات</a></div>';
    if (summary) summary.innerHTML = '';
    return;
  }
  var subtotal = cartSubtotal();
  var fee = deliveryFee(subtotal);
  wrap.innerHTML = '<table class="cart-table"><thead><tr><th>المنتج</th><th>السعر</th><th>الكمية</th><th>الإجمالي</th><th></th></tr></thead><tbody>' +
    keys.map(function (k) {
      var p = productById(Number(k));
      if (!p) return '';
      return '<tr><td><img class="cart-thumb" src="' + p.img + '" alt="' + esc(p.name) + '">' + esc(p.name) + '</td>' +
        '<td>' + fmt(p.price) + '</td>' +
        '<td><div class="qty-controls"><button onclick="setQty(' + p.id + ',' + (c[k] + 1) + ')">+</button><span>' + c[k] + '</span><button onclick="setQty(' + p.id + ',' + (c[k] - 1) + ')">−</button></div></td>' +
        '<td>' + fmt(p.price * c[k]) + '</td>' +
        '<td><button class="btn btn-danger btn-small" onclick="removeFromCart(' + p.id + ')">حذف</button></td></tr>';
    }).join('') + '</tbody></table>';
  if (summary) {
    summary.innerHTML =
      '<div class="summary-row"><span>المجموع الفرعي</span><span>' + fmt(subtotal) + '</span></div>' +
      '<div class="summary-row"><span>التوصيل</span><span>' + (fee === 0 ? '<span class="free-delivery">مجاني (طلب فوق ' + FREE_DELIVERY_OVER + ' ' + CURRENCY + ')</span>' : fmt(fee)) + '</span></div>' +
      '<div class="summary-row total"><span>الإجمالي</span><span>' + fmt(subtotal + fee) + '</span></div>' +
      '<p><a class="btn" href="checkout.html">إتمام الطلب</a> <a class="btn btn-secondary" href="index.html">متابعة التسوق</a></p>';
  }
}

/* ---------- صفحة إتمام الطلب (checkout.html) ---------- */
function renderCheckoutSummary() {
  var wrap = document.getElementById('checkout-summary');
  if (!wrap) return;
  var c = getCart();
  var keys = Object.keys(c);
  if (!keys.length) {
    wrap.innerHTML = '<p class="empty">سلتك فارغة. <a href="index.html">تصفح المنتجات</a></p>';
    return;
  }
  var subtotal = cartSubtotal();
  var fee = deliveryFee(subtotal);
  wrap.innerHTML = '<h3>ملخص طلبك</h3>' +
    keys.map(function (k) {
      var p = productById(Number(k));
      return p ? '<div class="summary-row"><span>' + esc(p.name) + ' × ' + c[k] + '</span><span>' + fmt(p.price * c[k]) + '</span></div>' : '';
    }).join('') +
    '<div class="summary-row"><span>المجموع الفرعي</span><span>' + fmt(subtotal) + '</span></div>' +
    '<div class="summary-row"><span>التوصيل</span><span>' + (fee === 0 ? '<span class="free-delivery">مجاني</span>' : fmt(fee)) + '</span></div>' +
    '<div class="summary-row total"><span>الإجمالي</span><span>' + fmt(subtotal + fee) + '</span></div>';
}
function submitDemoOrder(event) {
  event.preventDefault();
  if (cartCount() === 0) { showToast('سلتك فارغة'); return false; }
  var name = document.getElementById('customer_name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var address = document.getElementById('address').value.trim();
  if (!name || !phone || !address) { showToast('من فضلك أكمل الاسم والهاتف والعنوان'); return false; }
  var orderNo = 'FD-' + Math.floor(100000 + Math.random() * 900000);
  var total = cartSubtotal() + deliveryFee(cartSubtotal());
  clearCart();
  var form = document.getElementById('checkout-form');
  var success = document.getElementById('checkout-success');
  if (form) form.style.display = 'none';
  if (success) {
    success.style.display = 'block';
    var num = document.getElementById('demo-order-number');
    if (num) num.textContent = orderNo;
    var tot = document.getElementById('demo-order-total');
    if (tot) tot.textContent = fmt(total);
  }
  window.scrollTo(0, 0);
  return false;
}

/* ---------- الظهور التدريجي عند التمرير + الهيدر ---------- */
var revealObserver = null;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    var els = document.querySelectorAll('.reveal:not(.visible)');
    for (var i = 0; i < els.length; i++) els[i].classList.add('visible');
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  var items = document.querySelectorAll('.reveal:not(.visible)');
  for (var j = 0; j < items.length; j++) revealObserver.observe(items[j]);
}
function initHeaderScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

/* ---------- تهيئة ---------- */
document.addEventListener('DOMContentLoaded', function () {
  updateCartBadge();
  initHeaderScroll();
  renderCategories();
  renderBestSellers();
  renderProducts();
  renderCartDrawer();
  renderCartPage();
  renderCheckoutSummary();
  observeReveals();
  var search = document.getElementById('search-input');
  if (search) {
    search.addEventListener('input', function () { searchTerm = search.value.trim(); renderProducts(); });
  }
  var overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.addEventListener('click', closeCart);
});
