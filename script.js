// متجر فودي — نسخة العرض الثابتة (GitHub Pages)
// كل المنطق في المتصفح: لا سيرفر، لا PHP، لا قاعدة بيانات.
// السلة والمفضلة والكوبون والتقييمات محفوظة في localStorage فقط.

var CURRENCY = 'ج.م';
var DELIVERY_FEE = 30;
var FREE_DELIVERY_OVER = 500;
var CART_KEY = 'foody_cart';
var FAV_KEY = 'foody_favs';
var COUPON_KEY = 'foody_coupon';
// رقم الواتساب مؤقت من نسخة Hostinger ويحتاج الرقم الحقيقي لاحقاً
var WHATSAPP_NUMBER = '201000000000';

var COUPONS = { 'FOODY20': 0.20, 'FOODY10': 0.10 };

var CATEGORIES = [
  { id: 1, name: 'معلبات', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'زيوت وسمن', img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'أرز ومكرونة وبقوليات', img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'مشروبات', img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'ألبان وأجبان', img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'حلويات وسناكس', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80' }
];

var BEST_IDS = [1, 8, 16, 17, 23, 28];
var NEW_IDS = [18, 27];

function ratingOf(p) { return (4.3 + (p.id % 8) * 0.1).toFixed(1); }
function reviewsOf(p) { return 24 + p.id * 13; }
function discountPct(p) { return p.old ? Math.round((1 - p.price / p.old) * 100) : 0; }
function badgeOf(p) {
  if (BEST_IDS.indexOf(p.id) !== -1) return { cls: 'best', text: 'الأكثر مبيعاً' };
  if (NEW_IDS.indexOf(p.id) !== -1) return { cls: 'new', text: 'جديد' };
  if (p.old) return { cls: 'discount', text: 'خصم ' + discountPct(p) + '٪' };
  return null;
}
function starsHtml(p) {
  var r = parseFloat(ratingOf(p));
  var full = Math.round(r);
  var stars = '';
  for (var i = 0; i < 5; i++) stars += (i < full ? '★' : '☆');
  return '<div class="stars"><span class="star-icons">' + stars + '</span><span>' + ratingOf(p) + '</span><span class="reviews">(' + reviewsOf(p) + ' تقييم)</span></div>';
}
function starsOnly(rating) {
  var full = Math.round(rating), s = '';
  for (var i = 0; i < 5; i++) s += (i < full ? '★' : '☆');
  return s;
}

var PRODUCTS = [
  { id: 1, cat: 1, name: 'تونة قطع في الزيت 185 جم', price: 68, old: 78, stock: 120, img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', desc: 'تونة قطع فاخرة في زيت نباتي، جاهزة للسلطات والسندوتشات.', brand: 'صن شاين', size: '185 جم', sizeVal: 185, gallery: ['https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80'] },
  { id: 2, cat: 1, name: 'فول مدمس معلب 400 جم', price: 22, old: null, stock: 200, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', desc: 'فول مدمس جاهز على الأكل، بطعم بلدي أصيل.', brand: 'حدائق كاليفورنيا', size: '400 جم', sizeVal: 400, gallery: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80'] },
  { id: 3, cat: 1, name: 'ذرة حلوة معلبة 400 جم', price: 38, old: null, stock: 150, img: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80', desc: 'ذرة حلوة ذهبية للسلطات والبيتزا.', brand: 'جرين جاينت', size: '400 جم', sizeVal: 400, gallery: ['https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'] },
  { id: 4, cat: 1, name: 'صلصة طماطم 400 جم', price: 28, old: 32, stock: 180, img: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=800&q=80', desc: 'صلصة طماطم مركزة بطعم طبيعي للطبخ اليومي.', brand: 'هاينز', size: '400 جم', sizeVal: 400, gallery: ['https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'] },
  { id: 5, cat: 1, name: 'حمص معلب 400 جم', price: 32, old: null, stock: 140, img: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80', desc: 'حمص جاهز للسلطات والفتة والحمص بالطحينة.', brand: 'حدائق كاليفورنيا', size: '400 جم', sizeVal: 400, gallery: ['https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'] },
  { id: 6, cat: 2, name: 'زيت عباد الشمس 1 لتر', price: 95, old: 110, stock: 100, img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', desc: 'زيت عباد شمس نقي للقلي والطبخ.', brand: 'عافية', size: '1 لتر', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'] },
  { id: 7, cat: 2, name: 'زيت ذرة 1 لتر', price: 110, old: null, stock: 90, img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', desc: 'زيت ذرة خفيف وصحي للطبخ والقلي.', brand: 'كريستال', size: '1 لتر', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'] },
  { id: 8, cat: 2, name: 'سمن بلدي 700 جم', price: 285, old: 320, stock: 60, img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', desc: 'سمن بلدي أصلي بطعم وريحة زمان.', brand: 'فودي', size: '700 جم', sizeVal: 700, gallery: ['https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'] },
  { id: 9, cat: 2, name: 'زيت زيتون بكر 500 مل', price: 240, old: null, stock: 70, img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', desc: 'زيت زيتون بكر ممتاز، عصر أول على البارد.', brand: 'بورجيس', size: '500 مل', sizeVal: 500, gallery: ['https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'] },
  { id: 10, cat: 2, name: 'سمن نباتي 1 كجم', price: 125, old: null, stock: 80, img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', desc: 'سمن نباتي للطبخ والحلويات.', brand: 'روابي', size: '1 كجم', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'] },
  { id: 11, cat: 3, name: 'أرز أبيض 1 كجم', price: 42, old: null, stock: 250, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', desc: 'أرز أبيض حبة متوسطة، نضيف ومفروز.', brand: 'الضحى', size: '1 كجم', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80'] },
  { id: 12, cat: 3, name: 'أرز بسمتي 1 كجم', price: 95, old: 110, stock: 120, img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', desc: 'أرز بسمتي طويل الحبة للكبسة والمندي.', brand: 'الضحى', size: '1 كجم', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80'] },
  { id: 13, cat: 3, name: 'مكرونة سباجيتي 400 جم', price: 28, old: null, stock: 200, img: 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80', desc: 'مكرونة سباجيتي من قمح فاخر، لا تلتصق.', brand: 'الملكة', size: '400 جم', sizeVal: 400, gallery: ['https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80'] },
  { id: 14, cat: 3, name: 'عدس أصفر 1 كجم', price: 58, old: null, stock: 160, img: 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80', desc: 'عدس أصفر مفروز لشوربة العدس والكشري.', brand: 'الضحى', size: '1 كجم', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80'] },
  { id: 15, cat: 3, name: 'فول بلدي 1 كجم', price: 48, old: null, stock: 170, img: 'https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80', desc: 'فول بلدي حبة كبيرة للتدميس.', brand: 'الضحى', size: '1 كجم', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1610725664285-7c57e6eeac3f?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80'] },
  { id: 16, cat: 4, name: 'شاي أسود 100 كيس', price: 85, old: 95, stock: 130, img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', desc: 'شاي أسود فاخر بطعم قوي ولون ذهبي.', brand: 'ليبتون', size: '100 كيس', sizeVal: 200, gallery: ['https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80'] },
  { id: 17, cat: 4, name: 'قهوة تركي 200 جم', price: 120, old: null, stock: 110, img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80', desc: 'قهوة تركي مطحونة طازة بوش مظبوط.', brand: 'عبد المعبود', size: '200 جم', sizeVal: 200, gallery: ['https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80'] },
  { id: 18, cat: 4, name: 'عصير برتقال 1 لتر', price: 45, old: null, stock: 90, img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80', desc: 'عصير برتقال طبيعي بدون مواد حافظة.', brand: 'جهينة', size: '1 لتر', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80'] },
  { id: 19, cat: 4, name: 'مياه معدنية 1.5 لتر × 6', price: 55, old: null, stock: 200, img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80', desc: 'كرتونة مياه معدنية طبيعية 6 زجاجات.', brand: 'نستله بيور لايف', size: '1.5 لتر × 6', sizeVal: 9000, gallery: ['https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80'] },
  { id: 20, cat: 4, name: 'مشروب غازي 2.25 لتر', price: 35, old: null, stock: 150, img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80', desc: 'مشروب غازي بطعم الكولا، ساقع ومنعش.', brand: 'كوكاكولا', size: '2.25 لتر', sizeVal: 2250, gallery: ['https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80'] },
  { id: 21, cat: 5, name: 'لبن كامل الدسم 1 لتر', price: 42, old: null, stock: 100, img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', desc: 'لبن طازج كامل الدسم مبستر.', brand: 'جهينة', size: '1 لتر', sizeVal: 1000, gallery: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'] },
  { id: 22, cat: 5, name: 'جبنة قريش 500 جم', price: 65, old: null, stock: 80, img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', desc: 'جبنة قريش بلدي طازة، خفيفة وصحية.', brand: 'فودي', size: '500 جم', sizeVal: 500, gallery: ['https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'] },
  { id: 23, cat: 5, name: 'جبنة رومي 500 جم', price: 145, old: 160, stock: 70, img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', desc: 'جبنة رومي قديمة بطعم قوي أصيل.', brand: 'دومتي', size: '500 جم', sizeVal: 500, gallery: ['https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'] },
  { id: 24, cat: 5, name: 'زبادي طبيعي 170 جم × 4', price: 48, old: null, stock: 120, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80', desc: 'زبادي طبيعي كريمي، عبوة 4 قطع.', brand: 'دانون', size: '170 جم × 4', sizeVal: 680, gallery: ['https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80'] },
  { id: 25, cat: 5, name: 'جبنة موزاريلا 400 جم', price: 95, old: null, stock: 90, img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', desc: 'موزاريلا مبشورة تسيح للبيتزا والمعجنات.', brand: 'دومتي', size: '400 جم', sizeVal: 400, gallery: ['https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80'] },
  { id: 26, cat: 6, name: 'بسكويت شوكولاتة 200 جم', price: 30, old: null, stock: 180, img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80', desc: 'بسكويت بالشوكولاتة، مقرمش ولذيذ مع الشاي.', brand: 'أولكر', size: '200 جم', sizeVal: 200, gallery: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80'] },
  { id: 27, cat: 6, name: 'شيبس بطاطس 150 جم', price: 25, old: null, stock: 220, img: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80', desc: 'شيبس بطاطس مقرمش بطعم الجبنة.', brand: 'شيبسي', size: '150 جم', sizeVal: 150, gallery: ['https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80'] },
  { id: 28, cat: 6, name: 'شوكولاتة بالحليب 100 جم', price: 45, old: 55, stock: 160, img: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80', desc: 'شوكولاتة بالحليب بطعم غني وناعم.', brand: 'كادبوري', size: '100 جم', sizeVal: 100, gallery: ['https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=800&q=80'] }
];

function catName(id) {
  for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i].name;
  return '';
}
function productById(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}
function productGallery(p) {
  if (p.gallery && p.gallery.length) return p.gallery;
  return [p.img];
}
var SIZE_BUCKETS = [
  { id: 's1', label: 'حتى 250 جم', min: 0, max: 250 },
  { id: 's2', label: '251 - 500 جم', min: 251, max: 500 },
  { id: 's3', label: '501 جم - 1 كجم', min: 501, max: 1000 },
  { id: 's4', label: 'أكثر من 1 كجم', min: 1001, max: Infinity }
];
function sizeBucketOf(p) {
  var v = (typeof p.sizeVal === 'number') ? p.sizeVal : 0;
  for (var i = 0; i < SIZE_BUCKETS.length; i++) if (v >= SIZE_BUCKETS[i].min && v <= SIZE_BUCKETS[i].max) return SIZE_BUCKETS[i].id;
  return 's1';
}
function brandList() {
  var seen = {}, out = [];
  PRODUCTS.forEach(function (p) { if (p.brand && !seen[p.brand]) { seen[p.brand] = true; out.push(p.brand); } });
  return out.sort();
}
function brandCount(b) { return PRODUCTS.filter(function (p) { return p.brand === b; }).length; }
function sizeBucketCount(id) { return PRODUCTS.filter(function (p) { return sizeBucketOf(p) === id; }).length; }
function fmt(n) { return Number(n).toLocaleString('en-US') + ' ' + CURRENCY; }
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function queryParam(name) {
  var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
  return m ? decodeURIComponent(m[1]) : null;
}

/* ---------- السلة ---------- */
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

/* ---------- الكوبون ---------- */
function getCoupon() { return (localStorage.getItem(COUPON_KEY) || '').toUpperCase(); }
function couponRate(code) { return COUPONS[code] || 0; }
function cartTotals() {
  var subtotal = cartSubtotal();
  var code = getCoupon();
  var rate = couponRate(code);
  var discount = Math.round(subtotal * rate);
  var discounted = subtotal - discount;
  var fee = 0;
  if (subtotal > 0) fee = discounted >= FREE_DELIVERY_OVER ? 0 : DELIVERY_FEE;
  return { subtotal: subtotal, code: code, rate: rate, discount: discount, discounted: discounted, fee: fee, total: discounted + fee };
}
function applyCoupon(code) {
  code = (code || '').trim().toUpperCase();
  var msg = document.getElementById('coupon-msg');
  if (!code) { if (msg) { msg.textContent = 'اكتب كود الخصم أولاً.'; msg.className = 'coupon-msg error'; } return false; }
  if (!COUPONS[code]) {
    if (msg) { msg.textContent = 'الكود غير صحيح. جرّب FOODY20 أو FOODY10.'; msg.className = 'coupon-msg error'; }
    showToast('كود الخصم غير صحيح');
    return false;
  }
  localStorage.setItem(COUPON_KEY, code);
  if (msg) { msg.textContent = 'تم تطبيق الكود ' + code + ' — خصم ' + Math.round(COUPONS[code] * 100) + '٪'; msg.className = 'coupon-msg ok'; }
  showToast('تم تطبيق خصم ' + Math.round(COUPONS[code] * 100) + '٪');
  refreshTotals();
  return true;
}
function applyCouponFromInput() {
  var inp = document.getElementById('coupon-input');
  if (inp) applyCoupon(inp.value);
}
function removeCoupon() {
  localStorage.removeItem(COUPON_KEY);
  showToast('تم إزالة كود الخصم');
  refreshTotals();
}
function couponBoxHtml() {
  var t = cartTotals();
  if (t.code && t.rate) {
    return '<div class="coupon-box applied"><span>كود الخصم: <strong>' + esc(t.code) + '</strong> — خصم ' + Math.round(t.rate * 100) + '٪</span>' +
      '<button type="button" class="btn btn-secondary btn-small" onclick="removeCoupon()">إزالة</button></div>' +
      '<p class="coupon-msg ok" id="coupon-msg"></p>';
  }
  return '<div class="coupon-box"><input type="text" id="coupon-input" placeholder="كود الخصم — جرّب FOODY20" dir="ltr" style="text-align:right">' +
    '<button type="button" class="btn btn-small" onclick="applyCouponFromInput()">تطبيق</button></div>' +
    '<p class="coupon-msg" id="coupon-msg"></p>';
}
function refreshTotals() {
  renderCartDrawer();
  if (typeof renderCartPage === 'function') renderCartPage();
  if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
}
function deliveryFee(subtotal) { // توافق خلفي: يستخدم الإجمالي بعد الخصم
  var t = cartTotals();
  return t.fee;
}
function freeDeliveryBarHtml(t) {
  if (!t || t.subtotal <= 0) return '';
  if (t.discounted >= FREE_DELIVERY_OVER) {
    return '<div class="delivery-progress"><p class="free-delivery">🎉 مبروك! طلبك يستحق توصيل مجاني</p><div class="progress-track"><div class="progress-fill" style="width:100%"></div></div></div>';
  }
  var remain = FREE_DELIVERY_OVER - t.discounted;
  var pct = Math.min(100, Math.round(t.discounted / FREE_DELIVERY_OVER * 100));
  return '<div class="delivery-progress"><p>أضف منتجات بقيمة <strong>' + fmt(remain) + '</strong> للحصول على توصيل مجاني</p><div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div></div>';
}
function totalsRowsHtml(t) {
  var h = '<div class="summary-row"><span>المجموع الفرعي</span><span>' + fmt(t.subtotal) + '</span></div>';
  if (t.discount > 0) h += '<div class="summary-row discount-row"><span>خصم الكوبون (' + esc(t.code) + ')</span><span>− ' + fmt(t.discount) + '</span></div>';
  h += '<div class="summary-row"><span>التوصيل</span><span>' + (t.fee === 0 ? '<span class="free-delivery">مجاني</span>' : fmt(t.fee)) + '</span></div>';
  h += '<div class="summary-row total"><span>الإجمالي</span><span>' + fmt(t.total) + '</span></div>';
  return h;
}

/* ---------- المفضلة ---------- */
function getFavs() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (e) { return []; }
}
function saveFavs(f) { localStorage.setItem(FAV_KEY, JSON.stringify(f)); }
function isFav(id) { return getFavs().indexOf(id) !== -1; }
function toggleFav(id, btn) {
  var f = getFavs();
  var i = f.indexOf(id);
  var p = productById(id);
  if (i === -1) { f.push(id); showToast('أُضيف "' + (p ? p.name : '') + '" إلى المفضلة'); }
  else { f.splice(i, 1); showToast('أُزيل من المفضلة'); }
  saveFavs(f);
  updateFavBadge();
  var btns = document.querySelectorAll('[data-fav="' + id + '"]');
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.toggle('active', isFav(id));
    btns[j].innerHTML = isFav(id) ? '♥' : '♡';
    btns[j].setAttribute('aria-label', isFav(id) ? 'إزالة من المفضلة' : 'إضافة للمفضلة');
  }
  if (typeof renderFavoritesPage === 'function' && document.getElementById('favorites-body')) renderFavoritesPage();
  if (typeof renderProducts === 'function' && document.getElementById('products-grid')) renderProducts();
}
function updateFavBadge() {
  var els = document.querySelectorAll('.fav-count');
  for (var i = 0; i < els.length; i++) els[i].textContent = getFavs().length;
}
function addAllFavsToCart() {
  var f = getFavs();
  if (!f.length) { showToast('لا توجد منتجات مفضلة'); return; }
  var c = getCart();
  f.forEach(function (id) { c[id] = (c[id] || 0) + 1; });
  saveCart(c);
  updateCartBadge(); renderCartDrawer(); shakeCartBtn();
  showToast('تمت إضافة ' + f.length + ' منتج من المفضلة إلى السلة');
}

/* ---------- واتساب ---------- */
// رقم الواتساب مؤقت من نسخة Hostinger ويحتاج الرقم الحقيقي لاحقاً
function whatsappOrderUrl() {
  var c = getCart(), keys = Object.keys(c);
  var lines = ['السلام عليكم، أريد تأكيد طلب من متجر فودي:'];
  keys.forEach(function (k) {
    var p = productById(Number(k));
    if (p) lines.push('• ' + p.name + ' × ' + c[k] + ' = ' + p.price * c[k] + ' ' + CURRENCY);
  });
  var t = cartTotals();
  lines.push('المجموع الفرعي: ' + t.subtotal + ' ' + CURRENCY);
  if (t.discount > 0) lines.push('خصم (' + t.code + '): -' + t.discount + ' ' + CURRENCY);
  lines.push('التوصيل: ' + (t.fee === 0 ? 'مجاني' : t.fee + ' ' + CURRENCY));
  lines.push('الإجمالي: ' + t.total + ' ' + CURRENCY);
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
}
function whatsappProductUrl(p, qty) {
  var text = 'السلام عليكم، أريد طلب من متجر فودي:\n• ' + p.name + ' × ' + (qty || 1) + ' = ' + (p.price * (qty || 1)) + ' ' + CURRENCY;
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
}

/* ---------- التقييمات ---------- */
var REVIEW_NAMES = ['أحمد محمد', 'سارة علي', 'محمود حسن', 'منى إبراهيم', 'كريم عبد الله', 'نورا أحمد', 'مصطفى سيد', 'هبة محمد', 'عمر خالد', 'فاطمة حسن'];
var REVIEW_TEXTS = [
  'جودة ممتازة وسعر مناسب، والمنتج وصل في نفس اليوم.',
  'اشتريته أكتر من مرة، الجودة ثابتة والتغليف نظيف.',
  'طعم ممتاز وتجربة شراء سهلة، أنصح به جداً.',
  'منتج أصلي والتوصيل سريع، هطلبه تاني أكيد.'
];
function seededReviews(p) {
  var out = [];
  for (var i = 0; i < 3; i++) {
    out.push({
      name: REVIEW_NAMES[(p.id * 2 + i * 3) % REVIEW_NAMES.length],
      rating: 5 - (i === 2 ? 1 : 0),
      text: REVIEW_TEXTS[(p.id + i) % REVIEW_TEXTS.length],
      date: 'نوفمبر 2026'
    });
  }
  return out;
}
function getUserReviews(id) {
  try { return JSON.parse(localStorage.getItem('foody_reviews_' + id) || '[]'); } catch (e) { return []; }
}
function allReviews(p) { return seededReviews(p).concat(getUserReviews(p.id)); }
function reviewCardHtml(r) {
  return '<div class="review-card"><div class="review-head"><span class="review-avatar">' + esc(r.name.charAt(0)) + '</span>' +
    '<div><strong>' + esc(r.name) + '</strong><div class="stars"><span class="star-icons">' + starsOnly(r.rating) + '</span><span>' + r.rating + '.0</span></div></div>' +
    '<span class="review-date">' + esc(r.date || '') + '</span></div><p>' + esc(r.text) + '</p></div>';
}
function submitReview(event, id) {
  event.preventDefault();
  var name = document.getElementById('review-name').value.trim();
  var rating = parseInt(document.getElementById('review-rating').value, 10) || 5;
  var text = document.getElementById('review-text').value.trim();
  if (!name || !text) { showToast('من فضلك اكتب اسمك وتقييمك'); return false; }
  var list = getUserReviews(id);
  list.unshift({ name: name, rating: rating, text: text, date: 'الآن' });
  localStorage.setItem('foody_reviews_' + id, JSON.stringify(list));
  showToast('شكراً! تم نشر تقييمك');
  renderProductPage();
  return false;
}

/* ---------- طيران للسلة ---------- */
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
    var card = btn.closest('.product-card, .product-detail, .quickview-body, .fav-row');
    var img = card ? card.querySelector('.product-media img, .slider-main, .quickview-media img, img') : null;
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
var sortBy = 'best';
var priceMin = '';
var priceMax = '';
var offersOnly = false;
var inStockOnly = false;
var ratingMin = 0; // 0 = الكل، 4 = 4 نجوم فأكثر، 4.5 = 4.5 فأكثر
var selectedBrands = [];
var selectedSizes = [];
var FILTER_SESSION_KEY = 'foody_filters_v1';

function favBtnHtml(p) {
  var fav = isFav(p.id);
  return '<button type="button" class="fav-btn' + (fav ? ' active' : '') + '" data-fav="' + p.id + '" onclick="event.stopPropagation(); toggleFav(' + p.id + ', this)" aria-label="' + (fav ? 'إزالة من المفضلة' : 'إضافة للمفضلة') + '">' + (fav ? '♥' : '♡') + '</button>';
}
function productCardHtml(p, index) {
  var badge = badgeOf(p);
  var badgeHtml = badge ? '<span class="badge ' + badge.cls + '">' + badge.text + '</span>' : '';
  var old = p.old ? '<del>' + fmt(p.old) + '</del><span class="save">وفّر ' + fmt(p.old - p.price) + '</span>' : '';
  var delay = ((index || 0) % 4) * 70;
  return '<article class="product-card reveal" style="transition-delay:' + delay + 'ms">' +
    '<div class="product-media">' + badgeHtml + favBtnHtml(p) +
    '<a href="product.html?id=' + p.id + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
    '<button type="button" class="quickview-btn" onclick="openQuickView(' + p.id + ')">👁 عرض سريع</button></div>' +
    '<div class="product-body">' +
    '<span class="product-cat">' + esc(catName(p.cat)) + '</span>' +
    '<h3><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>' +
    '<p class="product-brand-size">' + esc(p.brand || '') + ' • ' + esc(p.size || '') + '</p>' +
    starsHtml(p) +
    '<p class="product-desc">' + esc(p.desc) + '</p>' +
    '<div class="product-price"><strong>' + fmt(p.price) + '</strong>' + old + '</div>' +
    '<p class="stock">متوفر: ' + p.stock + ' قطعة</p>' +
    '<button class="btn btn-add" onclick="addToCart(' + p.id + ', 1, this)">أضف إلى السلة</button>' +
    '</div></article>';
}

function applyFilters(list) {
  var out = list.filter(function (p) {
    var okCat = activeCat === 0 || p.cat === activeCat;
    var okSearch = !searchTerm || p.name.indexOf(searchTerm) !== -1 || p.desc.indexOf(searchTerm) !== -1 || catName(p.cat).indexOf(searchTerm) !== -1 || (p.brand && p.brand.indexOf(searchTerm) !== -1);
    var okMin = priceMin === '' || p.price >= Number(priceMin);
    var okMax = priceMax === '' || p.price <= Number(priceMax);
    var okOffers = !offersOnly || !!p.old;
    var okStock = !inStockOnly || p.stock > 0;
    var okRating = ratingMin === 0 || parseFloat(ratingOf(p)) >= ratingMin;
    var okBrand = selectedBrands.length === 0 || selectedBrands.indexOf(p.brand) !== -1;
    var okSize = selectedSizes.length === 0 || selectedSizes.indexOf(sizeBucketOf(p)) !== -1;
    return okCat && okSearch && okMin && okMax && okOffers && okStock && okRating && okBrand && okSize;
  });
  var sorted = out.slice();
  if (sortBy === 'price-asc') sorted.sort(function (a, b) { return a.price - b.price; });
  else if (sortBy === 'price-desc') sorted.sort(function (a, b) { return b.price - a.price; });
  else if (sortBy === 'rating') sorted.sort(function (a, b) { return parseFloat(ratingOf(b)) - parseFloat(ratingOf(a)); });
  else if (sortBy === 'discount') sorted.sort(function (a, b) { return discountPct(b) - discountPct(a); });
  else if (sortBy === 'newest') sorted.sort(function (a, b) { return b.id - a.id; });
  else sorted.sort(function (a, b) { return reviewsOf(b) - reviewsOf(a); }); // الأكثر مبيعاً
  return sorted;
}

function renderProducts() {
  var grid = document.getElementById('products-grid');
  if (!grid) return;
  var list = applyFilters(PRODUCTS);
  var countEl = document.getElementById('results-count');
  if (countEl) countEl.innerHTML = 'عرض <strong>' + list.length + ' منتج</strong> من ' + PRODUCTS.length;
  if (!list.length) {
    grid.innerHTML = '<div class="empty">لا توجد منتجات مطابقة لبحثك. جرّب كلمة أخرى أو غيّر الفلاتر.</div>';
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
  saveFiltersToSession();
  renderCategories();
  renderSidebarFilters();
  renderProducts();
  var grid = document.getElementById('products-grid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function setSort(v) { sortBy = v; saveFiltersToSession(); renderProducts(); }
function setPriceFilter() {
  var mn = document.getElementById('price-min');
  var mx = document.getElementById('price-max');
  priceMin = mn ? mn.value.trim() : '';
  priceMax = mx ? mx.value.trim() : '';
  saveFiltersToSession();
  renderProducts();
}
function setPriceMaxFromRange(v) {
  priceMax = String(v);
  var mx = document.getElementById('price-max');
  if (mx) mx.value = v;
  var lbl = document.querySelector('.price-range-label');
  if (lbl) lbl.textContent = 'حتى ' + v + ' ج.م';
  saveFiltersToSession();
  renderProducts();
}
function toggleOffersOnly(el) { offersOnly = !!(el && el.checked); saveFiltersToSession(); renderProducts(); }
function toggleInStockOnly(el) { inStockOnly = !!(el && el.checked); saveFiltersToSession(); renderProducts(); }
function clearFilters() {
  activeCat = 0; searchTerm = ''; sortBy = 'best'; priceMin = ''; priceMax = ''; offersOnly = false; inStockOnly = false;
  ratingMin = 0; selectedBrands = []; selectedSizes = [];
  try { sessionStorage.removeItem(FILTER_SESSION_KEY); } catch (e) {}
  var s = document.getElementById('search-input'); if (s) s.value = '';
  var so = document.getElementById('sort-select'); if (so) so.value = 'best';
  renderCategories(); renderSidebarFilters(); renderProducts();
}


/* ---------- لوحة الفلاتر الجانبية ---------- */
function renderSidebarFilters() {
  var wrap = document.getElementById('filters-sidebar');
  if (!wrap) return;
  var h = '<div class="filters-card">';
  h += '<div class="filters-head"><h3>فلترة المنتجات</h3><button type="button" class="btn btn-secondary btn-small" onclick="clearFilters()">مسح الكل ✕</button></div>';
  h += '<div class="filter-group"><h4>التصنيف</h4>';
  h += '<label class="filter-option"><input type="radio" name="f-cat" value="0"' + (activeCat === 0 ? ' checked' : '') + ' onchange="setCategory(0)"> الكل <span class="filter-count">' + PRODUCTS.length + '</span></label>';
  CATEGORIES.forEach(function (c) {
    var n = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
    h += '<label class="filter-option"><input type="radio" name="f-cat" value="' + c.id + '"' + (activeCat === c.id ? ' checked' : '') + ' onchange="setCategory(' + c.id + ')"> ' + esc(c.name) + ' <span class="filter-count">' + n + '</span></label>';
  });
  h += '</div>';
  h += '<div class="filter-group"><h4>السعر (ج.م)</h4><div class="price-range"><label>من <input type="number" id="price-min" min="0" placeholder="0" value="' + esc(priceMin) + '" onchange="setPriceFilter()"></label><label>إلى <input type="number" id="price-max" min="0" placeholder="500" value="' + esc(priceMax) + '" onchange="setPriceFilter()"></label></div><input type="range" id="price-range" min="0" max="300" step="5" value="' + (priceMax === '' ? 300 : Number(priceMax)) + '" oninput="setPriceMaxFromRange(this.value)"><div class="price-range-label">حتى ' + (priceMax === '' ? 300 : Number(priceMax)) + ' ج.م</div></div>';
  h += '<div class="filter-group"><h4>التقييم</h4>';
  h += '<label class="filter-option"><input type="radio" name="f-rating" value="0"' + (ratingMin === 0 ? ' checked' : '') + ' onchange="setRatingFilter(0)"> الكل</label>';
  h += '<label class="filter-option"><input type="radio" name="f-rating" value="4"' + (ratingMin === 4 ? ' checked' : '') + ' onchange="setRatingFilter(4)"> ★ 4 نجوم فأكثر</label>';
  h += '<label class="filter-option"><input type="radio" name="f-rating" value="4.5"' + (ratingMin === 4.5 ? ' checked' : '') + ' onchange="setRatingFilter(4.5)"> ★ 4.5 فأكثر</label>';
  h += '</div>';
  h += '<div class="filter-group"><h4>الماركة</h4>';
  brandList().forEach(function (b) {
    var checked = selectedBrands.indexOf(b) !== -1 ? ' checked' : '';
    h += '<label class="filter-option"><input type="checkbox" data-brand="' + esc(b) + '"' + checked + ' onchange="toggleBrandFilter(this)"> ' + esc(b) + ' <span class="filter-count">' + brandCount(b) + '</span></label>';
  });
  h += '</div>';
  h += '<div class="filter-group"><h4>الحجم</h4>';
  SIZE_BUCKETS.forEach(function (b) {
    var checked = selectedSizes.indexOf(b.id) !== -1 ? ' checked' : '';
    h += '<label class="filter-option"><input type="checkbox" data-size="' + b.id + '"' + checked + ' onchange="toggleSizeFilter(this)"> ' + b.label + ' <span class="filter-count">' + sizeBucketCount(b.id) + '</span></label>';
  });
  h += '</div>';
  h += '<div class="filter-group"><h4>خيارات أخرى</h4>';
  h += '<label class="filter-option"><input type="checkbox" id="offers-only"' + (offersOnly ? ' checked' : '') + ' onchange="toggleOffersOnly(this)"> العروض فقط</label>';
  h += '<label class="filter-option"><input type="checkbox" id="in-stock-only"' + (inStockOnly ? ' checked' : '') + ' onchange="toggleInStockOnly(this)"> متوفر فقط</label>';
  h += '</div></div>';
  wrap.innerHTML = h;
}
function setRatingFilter(v) { ratingMin = Number(v); saveFiltersToSession(); renderProducts(); }
function toggleBrandFilter(el) {
  var b = el.getAttribute('data-brand');
  var i = selectedBrands.indexOf(b);
  if (el.checked && i === -1) selectedBrands.push(b);
  if (!el.checked && i !== -1) selectedBrands.splice(i, 1);
  saveFiltersToSession(); renderProducts();
}
function toggleSizeFilter(el) {
  var s = el.getAttribute('data-size');
  var i = selectedSizes.indexOf(s);
  if (el.checked && i === -1) selectedSizes.push(s);
  if (!el.checked && i !== -1) selectedSizes.splice(i, 1);
  saveFiltersToSession(); renderProducts();
}
function saveFiltersToSession() {
  try { sessionStorage.setItem(FILTER_SESSION_KEY, JSON.stringify({ activeCat: activeCat, sortBy: sortBy, priceMin: priceMin, priceMax: priceMax, offersOnly: offersOnly, inStockOnly: inStockOnly, ratingMin: ratingMin, brands: selectedBrands, sizes: selectedSizes, search: searchTerm })); } catch (e) {}
}
function restoreFiltersFromSession() {
  try {
    var raw = sessionStorage.getItem(FILTER_SESSION_KEY);
    if (!raw) return;
    var s = JSON.parse(raw);
    if (typeof s.activeCat === 'number') activeCat = s.activeCat;
    if (s.sortBy) sortBy = s.sortBy;
    if (typeof s.priceMin !== 'undefined') priceMin = s.priceMin;
    if (typeof s.priceMax !== 'undefined') priceMax = s.priceMax;
    if (typeof s.offersOnly === 'boolean') offersOnly = s.offersOnly;
    if (typeof s.inStockOnly === 'boolean') inStockOnly = s.inStockOnly;
    if (typeof s.ratingMin === 'number') ratingMin = s.ratingMin;
    if (s.brands) selectedBrands = s.brands;
    if (s.sizes) selectedSizes = s.sizes;
    if (s.search) searchTerm = s.search;
  } catch (e) {}
}
function toggleFiltersSidebar() {
  var sb = document.getElementById('filters-sidebar');
  if (sb) sb.classList.toggle('open');
}

/* ---------- اقتراحات البحث ---------- */
function renderSuggestions(term) {
  var box = document.getElementById('search-suggestions');
  if (!box) return;
  if (!term || term.length < 1) { box.innerHTML = ''; box.classList.remove('show'); return; }
  var matches = PRODUCTS.filter(function (p) {
    return p.name.indexOf(term) !== -1 || catName(p.cat).indexOf(term) !== -1;
  }).slice(0, 6);
  if (!matches.length) { box.innerHTML = ''; box.classList.remove('show'); return; }
  box.innerHTML = matches.map(function (p) {
    return '<button type="button" onclick="pickSuggestion(' + p.id + ')"><img src="' + p.img + '" alt=""><span>' + esc(p.name) + '</span><strong>' + fmt(p.price) + '</strong></button>';
  }).join('');
  box.classList.add('show');
}
function pickSuggestion(id) {
  var p = productById(id);
  if (!p) return;
  searchTerm = p.name;
  var s = document.getElementById('search-input');
  if (s) s.value = p.name;
  var box = document.getElementById('search-suggestions');
  if (box) { box.innerHTML = ''; box.classList.remove('show'); }
  renderProducts();
  var grid = document.getElementById('products-grid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- عرض سريع ---------- */
function openQuickView(id) {
  var p = productById(id);
  if (!p) return;
  var modal = document.getElementById('quickview-modal');
  var body = document.getElementById('quickview-body');
  if (!modal || !body) return;
  var badge = badgeOf(p);
  body.innerHTML = '<div class="quickview-body"><div class="quickview-media"><img src="' + p.img + '" alt="' + esc(p.name) + '">' +
    (badge ? '<span class="badge ' + badge.cls + '">' + badge.text + '</span>' : '') + '</div>' +
    '<div class="quickview-info"><span class="product-cat">' + esc(catName(p.cat)) + '</span>' +
    '<h3>' + esc(p.name) + '</h3>' +
    '<p class="detail-brand-size">الماركة: <strong>' + esc(p.brand || '') + '</strong> • الحجم: <strong>' + esc(p.size || '') + '</strong></p>' + starsHtml(p) +
    '<p class="product-desc">' + esc(p.desc) + '</p>' +
    '<div class="product-price"><strong>' + fmt(p.price) + '</strong>' + (p.old ? '<del>' + fmt(p.old) + '</del>' : '') + '</div>' +
    '<p class="stock">متوفر: ' + p.stock + ' قطعة</p>' +
    '<div class="detail-actions"><button class="btn btn-add" style="flex:1" onclick="addToCart(' + p.id + ', 1, this)">أضف إلى السلة</button>' +
    '<a class="btn btn-whatsapp" href="' + whatsappProductUrl(p, 1) + '" target="_blank" rel="noopener">واتساب</a></div>' +
    '<p><a href="product.html?id=' + p.id + '">عرض التفاصيل الكاملة ←</a></p></div></div>';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeQuickView() {
  var modal = document.getElementById('quickview-modal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}


/* ---------- سلايدر صور تفاصيل المنتج ---------- */
var sliderIndex = 0;
var sliderProductId = 0;
function sliderImages() {
  var p = productById(sliderProductId);
  return p ? productGallery(p) : [];
}
function sliderGo(i) {
  var imgs = sliderImages();
  if (!imgs.length) return;
  sliderIndex = ((i % imgs.length) + imgs.length) % imgs.length;
  var main = document.getElementById('slider-main');
  if (main) main.src = imgs[sliderIndex];
  var dots = document.querySelectorAll('.slider-dot');
  for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('active', d === sliderIndex);
  var thumbs = document.querySelectorAll('.slider-thumb');
  for (var t = 0; t < thumbs.length; t++) thumbs[t].classList.toggle('active', t === sliderIndex);
}
function sliderNext() { sliderGo(sliderIndex + 1); }
function sliderPrev() { sliderGo(sliderIndex - 1); }
function sliderHtml(p) {
  var imgs = productGallery(p);
  sliderIndex = 0; sliderProductId = p.id;
  var badge = badgeOf(p);
  var h = '<div class="detail-slider" id="detail-slider" tabindex="0" aria-label="صور المنتج">';
  h += '<div class="slider-main-wrap"><img id="slider-main" class="slider-main" src="' + imgs[0] + '" alt="' + esc(p.name) + '">';
  h += '<button type="button" class="slider-arrow prev" onclick="sliderPrev()" aria-label="الصورة السابقة">›</button>';
  h += '<button type="button" class="slider-arrow next" onclick="sliderNext()" aria-label="الصورة التالية">‹</button>';
  h += (badge ? '<span class="badge ' + badge.cls + '">' + badge.text + '</span>' : '') + '</div>';
  h += '<div class="slider-dots">' + imgs.map(function (src, i) { return '<button type="button" class="slider-dot' + (i === 0 ? ' active' : '') + '" onclick="sliderGo(' + i + ')" aria-label="صورة ' + (i + 1) + '"></button>'; }).join('') + '</div>';
  h += '<div class="slider-thumbs">' + imgs.map(function (src, i) { return '<button type="button" class="slider-thumb' + (i === 0 ? ' active' : '') + '" onclick="sliderGo(' + i + ')"><img src="' + src + '" alt="صورة ' + (i + 1) + ' من ' + esc(p.name) + '"></button>'; }).join('') + '</div></div>';
  return h;
}
function initDetailSlider() {
  var s = document.getElementById('detail-slider');
  if (!s) return;
  var startX = null;
  s.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  s.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { if (dx < 0) sliderNext(); else sliderPrev(); }
    startX = null;
  }, { passive: true });
  s.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); sliderNext(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); sliderPrev(); }
  });
}

/* ---------- صفحة تفاصيل المنتج ---------- */
var detailQty = 1;
function renderProductPage() {
  var wrap = document.getElementById('product-detail');
  if (!wrap) return;
  var id = Number(queryParam('id'));
  var p = productById(id);
  if (!p) {
    wrap.innerHTML = '<div class="empty">المنتج غير موجود. <a href="index.html">العودة للمتجر</a></div>';
    return;
  }
  document.title = p.name + ' — متجر فودي';
  var badge = badgeOf(p);
  var reviews = allReviews(p);
  var avg = reviews.length ? (reviews.reduce(function (s, r) { return s + r.rating; }, 0) / reviews.length).toFixed(1) : ratingOf(p);
  var related = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 4);
  wrap.innerHTML =
    '<div class="product-detail">' + sliderHtml(p) +
    '<div class="detail-info"><span class="product-cat">' + esc(catName(p.cat)) + '</span>' +
    '<h1>' + esc(p.name) + '</h1>' +
    '<p class="detail-brand-size">الماركة: <strong>' + esc(p.brand || '') + '</strong> • الحجم: <strong>' + esc(p.size || '') + '</strong></p>' + starsHtml(p) +
    '<p class="product-desc">' + esc(p.desc) + '</p>' +
    '<div class="product-price"><strong>' + fmt(p.price) + '</strong>' + (p.old ? '<del>' + fmt(p.old) + '</del><span class="save">وفّر ' + fmt(p.old - p.price) + '</span>' : '') + '</div>' +
    '<p class="stock">متوفر: ' + p.stock + ' قطعة — التوصيل لحد باب البيت</p>' +
    '<div class="qty-row"><label>الكمية:</label><div class="qty-controls"><button type="button" onclick="changeDetailQty(1)">+</button><span id="detail-qty">1</span><button type="button" onclick="changeDetailQty(-1)">−</button></div></div>' +
    '<div class="detail-actions"><button class="btn btn-gold" style="flex:1" onclick="addToCart(' + p.id + ', detailQty, this)">أضف إلى السلة</button>' +
    '<a class="btn btn-whatsapp" href="' + whatsappProductUrl(p, 1) + '" target="_blank" rel="noopener" id="detail-whatsapp">اطلب عبر واتساب</a>' +
    favBtnHtml(p) + '</div>' +
    '<div class="detail-meta"><span>الدفع عند الاستلام</span><span>توصيل مجاني فوق 500 ج.م</span><span>إرجاع مجاني خلال 7 أيام</span></div>' +
    '</div></div>' +
    '<section class="section"><div class="section-head"><h2 class="section-title">تقييمات العملاء (' + reviews.length + ') — متوسط ' + avg + ' ★</h2><div class="gold-line"></div></div>' +
    '<div class="reviews-list">' + reviews.map(reviewCardHtml).join('') + '</div>' +
    '<form class="review-form" onsubmit="return submitReview(event, ' + p.id + ')"><h3>أضف تقييمك</h3>' +
    '<label>اسمك<input type="text" id="review-name" required placeholder="مثال: أحمد محمد"></label>' +
    '<label>التقييم<select id="review-rating"><option value="5">5 — ممتاز</option><option value="4">4 — جيد جداً</option><option value="3">3 — جيد</option><option value="2">2 — مقبول</option><option value="1">1 — ضعيف</option></select></label>' +
    '<label>رأيك<textarea id="review-text" rows="3" required placeholder="اكتب تجربتك مع المنتج..."></textarea></label>' +
    '<button class="btn" type="submit">نشر التقييم</button></form></section>' +
    (related.length ? '<section class="section"><div class="section-head"><h2 class="section-title">منتجات مشابهة</h2><div class="gold-line"></div></div><div class="products-grid">' + related.map(productCardHtml).join('') + '</div></section>' : '');
  detailQty = 1;
  initDetailSlider();
  observeReveals();
}
function changeDetailQty(d) {
  detailQty = Math.max(1, detailQty + d);
  var el = document.getElementById('detail-qty');
  if (el) el.textContent = detailQty;
  var p = productById(Number(queryParam('id')));
  var wa = document.getElementById('detail-whatsapp');
  if (p && wa) wa.href = whatsappProductUrl(p, detailQty);
}

/* ---------- صفحة المفضلة ---------- */
function renderFavoritesPage() {
  var wrap = document.getElementById('favorites-body');
  if (!wrap) return;
  var f = getFavs();
  var countEl = document.getElementById('favorites-count');
  if (countEl) countEl.textContent = f.length + ' منتج في المفضلة';
  var actions = document.getElementById('favorites-actions');
  if (!f.length) {
    wrap.innerHTML = '<div class="empty">لا توجد منتجات مفضلة بعد. اضغط على ♥ في أي منتج لحفظه هنا. <a href="index.html">تصفح المنتجات</a></div>';
    if (actions) actions.style.display = 'none';
    return;
  }
  if (actions) actions.style.display = 'flex';
  wrap.innerHTML = f.map(function (id) {
    var p = productById(id);
    if (!p) return '';
    return '<div class="fav-row reveal visible"><img src="' + p.img + '" alt="' + esc(p.name) + '">' +
      '<div class="fav-info"><h3><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>' + starsHtml(p) +
      '<div class="product-price"><strong>' + fmt(p.price) + '</strong>' + (p.old ? '<del>' + fmt(p.old) + '</del>' : '') + '</div></div>' +
      '<div class="fav-actions"><button class="btn btn-small" onclick="addToCart(' + p.id + ', 1, this)">أضف إلى السلة</button>' +
      '<button class="btn btn-secondary btn-small" onclick="toggleFav(' + p.id + ', this)">إزالة ♥</button></div></div>';
  }).join('');
}

/* ---------- عد تنازلي لعرض اليوم ---------- */
function initCountdown() {
  var els = { h: document.getElementById('cd-h'), m: document.getElementById('cd-m'), s: document.getElementById('cd-s') };
  if (!els.h) return;
  function tick() {
    var now = new Date();
    var end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    var diff = Math.max(0, end - now);
    var h = Math.floor(diff / 3600000), m = Math.floor(diff % 3600000 / 60000), s = Math.floor(diff % 60000 / 1000);
    els.h.textContent = String(h).padStart(2, '0');
    els.m.textContent = String(m).padStart(2, '0');
    els.s.textContent = String(s).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- درج السلة ---------- */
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
  var t = cartTotals();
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
  }).join('') + freeDeliveryBarHtml(t);
  if (foot) {
    foot.innerHTML = totalsRowsHtml(t) +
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

/* ---------- صفحة السلة ---------- */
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
  var t = cartTotals();
  wrap.innerHTML = '<table class="cart-table"><thead><tr><th>المنتج</th><th>السعر</th><th>الكمية</th><th>الإجمالي</th><th></th></tr></thead><tbody>' +
    keys.map(function (k) {
      var p = productById(Number(k));
      if (!p) return '';
      return '<tr><td><img class="cart-thumb" src="' + p.img + '" alt="' + esc(p.name) + '">' + esc(p.name) + '</td>' +
        '<td>' + fmt(p.price) + '</td>' +
        '<td><div class="qty-controls"><button onclick="setQty(' + p.id + ',' + (c[k] + 1) + ')">+</button><span>' + c[k] + '</span><button onclick="setQty(' + p.id + ',' + (c[k] - 1) + ')">−</button></div></td>' +
        '<td>' + fmt(p.price * c[k]) + '</td>' +
        '<td><button class="btn btn-danger btn-small" onclick="removeFromCart(' + p.id + ')">حذف</button></td></tr>';
    }).join('') + '</tbody></table>' + freeDeliveryBarHtml(t);
  if (summary) {
    summary.innerHTML = '<h3>ملخص الطلب</h3>' + couponBoxHtml() + totalsRowsHtml(t) +
      '<p><a class="btn" href="checkout.html">إتمام الطلب</a> <a class="btn btn-secondary" href="index.html">متابعة التسوق</a></p>' +
      '<p><a class="btn btn-whatsapp" href="' + whatsappOrderUrl() + '" target="_blank" rel="noopener">اطلب عبر واتساب</a></p>';
  }
}

/* ---------- صفحة إتمام الطلب ---------- */
function renderCheckoutSummary() {
  var wrap = document.getElementById('checkout-summary');
  if (!wrap) return;
  var c = getCart();
  var keys = Object.keys(c);
  if (!keys.length) {
    wrap.innerHTML = '<p class="empty">سلتك فارغة. <a href="index.html">تصفح المنتجات</a></p>';
    return;
  }
  var t = cartTotals();
  wrap.innerHTML = '<h3>ملخص طلبك</h3>' +
    keys.map(function (k) {
      var p = productById(Number(k));
      return p ? '<div class="summary-row"><span>' + esc(p.name) + ' × ' + c[k] + '</span><span>' + fmt(p.price * c[k]) + '</span></div>' : '';
    }).join('') + couponBoxHtml() + totalsRowsHtml(t) +
    '<p><a class="btn btn-whatsapp" href="' + whatsappOrderUrl() + '" target="_blank" rel="noopener">اطلب عبر واتساب بدلاً من النموذج</a></p>';
}
function submitDemoOrder(event) {
  event.preventDefault();
  if (cartCount() === 0) { showToast('سلتك فارغة'); return false; }
  var name = document.getElementById('customer_name').value.trim();
  var phone = document.getElementById('phone').value.trim();
  var address = document.getElementById('address').value.trim();
  if (!name || !phone || !address) { showToast('من فضلك أكمل الاسم والهاتف والعنوان'); return false; }
  var orderNo = 'FD-' + Math.floor(100000 + Math.random() * 900000);
  var total = cartTotals().total;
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

/* ---------- الظهور التدريجي + الهيدر ---------- */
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
  restoreFiltersFromSession();
  updateCartBadge();
  updateFavBadge();
  initHeaderScroll();
  initCountdown();
  renderCategories();
  renderBestSellers();
  renderProducts();
  renderSidebarFilters();
  var s0 = document.getElementById('search-input'); if (s0 && searchTerm) s0.value = searchTerm;
  var so0 = document.getElementById('sort-select'); if (so0) so0.value = sortBy;
  renderCartDrawer();
  renderCartPage();
  renderCheckoutSummary();
  renderProductPage();
  renderFavoritesPage();
  observeReveals();
  var search = document.getElementById('search-input');
  if (search) {
    search.addEventListener('input', function () {
      searchTerm = search.value.trim();
      renderSuggestions(searchTerm);
      renderProducts();
    });
    search.addEventListener('focus', function () { renderSuggestions(search.value.trim()); });
  }
  document.addEventListener('click', function (e) {
    var box = document.getElementById('search-suggestions');
    var wrap = document.querySelector('.search-wrap');
    if (box && wrap && !wrap.contains(e.target)) { box.innerHTML = ''; box.classList.remove('show'); }
    var modal = document.getElementById('quickview-modal');
    if (modal && e.target === modal) closeQuickView();
  });
  var sort = document.getElementById('sort-select');
  if (sort) sort.addEventListener('change', function () { setSort(sort.value); });
  var overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeQuickView(); closeCart(); } });
});
