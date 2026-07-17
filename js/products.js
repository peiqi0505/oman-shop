// ===== CONFIGURATION =====
const WHATSAPP_NUMBER = '85284100059';
const PHONE_DISPLAY = '+852 8410 0059';

// ===== PRODUCT DATA =====
const PRODUCTS = [
    // ========== Masturbators ==========
    { id: 1,  sku:'V01', name:'كأس الاستمناء', nameEn:'Masturbator Cup (Bulk)', price:20.000, category:'masturbator', catName:'Masturbators', catNameEn:'Masturbators', emoji:'🥤', param:'يدوي مزدوج', paramEn:'Double-ended Manual' },
    { id: 2,  sku:'V03', name:'كأس دوار تلسكوبي', nameEn:'Telescopic Rotating Cup', price:50.000, category:'masturbator', catName:'Masturbators', catNameEn:'Masturbators', emoji:'🥤', param:'كهربائي فردي', paramEn:'Single Motorized' },
    { id: 3,  sku:'V04', name:'كأس كهربائي مزدوج', nameEn:'Masturbator Cup (Dual Motor)', price:30.000, category:'masturbator', catName:'Masturbators', catNameEn:'Masturbators', emoji:'🥤', param:'كهربائي مزدوج', paramEn:'Dual Motorized' },
    { id: 4,  sku:'V05', name:'كأس كهربائي مزدوج', nameEn:'Masturbator Cup (Double Motor)', price:30.000, category:'masturbator', catName:'Masturbators', catNameEn:'Masturbators', emoji:'🥤', param:'كهربائي مزدوج', paramEn:'Double Motorized' },

    // ========== Vibrators ==========
    { id: 5,  sku:'V07', name:'جهاز اهتزاز', nameEn:'Vibrator Wand', price:20.000, category:'vibrator', catName:'Vibrators', catNameEn:'Vibrators', emoji:'🪄', param:'بطارية', paramEn:'Battery Powered' },
    { id: 6,  sku:'V09', name:'مدلك وردي', nameEn:'Pink Massager', price:25.000, category:'vibrator', catName:'Vibrators', catNameEn:'Vibrators', emoji:'🪄', param:'قابل للشحن', paramEn:'Rechargeable' },
    { id: 7,  sku:'V10', name:'بيضة اهتزاز بتطبيق', nameEn:'APP Control Egg Vibrator', price:25.000, category:'vibrator', catName:'Vibrators', catNameEn:'Vibrators', emoji:'🥚', param:'قابل للشحن', paramEn:'Rechargeable' },

    // ========== Butt Plugs ==========
    { id: 8,  sku:'V11', name:'سدادة بذيل ثعلب', nameEn:'Fox Tail Butt Plug', price:20.000, category:'butt-plug', catName:'Butt Plugs', catNameEn:'Butt Plugs', emoji:'🦊', param:'', paramEn:'' },
    { id: 9,  sku:'V12', name:'سدادة معدنية', nameEn:'Metal Butt Plug (L/M/S)', price:20.000, category:'butt-plug', catName:'Butt Plugs', catNameEn:'Butt Plugs', emoji:'🔩', param:'3 مقاسات', paramEn:'3 Sizes Available' },
    { id:10,  sku:'V13', name:'سدادة بتحكم عن بعد', nameEn:'Remote Control Butt Plug', price:25.000, category:'butt-plug', catName:'Butt Plugs', catNameEn:'Butt Plugs', emoji:'🎮', param:'قابل للشحن', paramEn:'Rechargeable' },
    { id:11,  sku:'V14', name:'سدادة دوارة 360 درجة', nameEn:'360° Rotating Remote Butt Plug', price:30.000, category:'butt-plug', catName:'Butt Plugs', catNameEn:'Butt Plugs', emoji:'🔄', param:'قابل للشحن', paramEn:'Rechargeable' },
    { id:12,  sku:'V15', name:'سدادة اهتزاز تلسكوبي', nameEn:'Vibrating Telescopic Remote', price:30.000, category:'butt-plug', catName:'Butt Plugs', catNameEn:'Butt Plugs', emoji:'📳', param:'قابل للشحن', paramEn:'Rechargeable' },

    // ========== Dildos ==========
    { id:13,  sku:'V33', name:'قضيب يدوي', nameEn:'Manual Dildo (Skin/Black)', price:30.000, category:'dildo', catName:'Dildos', catNameEn:'Dildos', emoji:'🍆', param:'310×60mm', paramEn:'310×60mm' },
    { id:14,  sku:'V34', name:'قضيب كهربائي للارتداء', nameEn:'Electric Vibrating Strap-on', price:25.000, category:'dildo', catName:'Dildos', catNameEn:'Dildos', emoji:'🍆', param:'185×35mm', paramEn:'185×35mm' },
    { id:15,  sku:'V35', name:'قضيب لاسلكي مع تسخين', nameEn:'Wireless Heating Telescopic Dildo', price:30.000, category:'dildo', catName:'Dildos', catNameEn:'Dildos', emoji:'🍆', param:'220×40mm', paramEn:'220×40mm' },
    { id:16,  sku:'V36', name:'قضيب يدوي كبير', nameEn:'Manual Dildo Large (Skin)', price:35.000, category:'dildo', catName:'Dildos', catNameEn:'Dildos', emoji:'🍆', param:'360×46mm', paramEn:'360×46mm' },

    // ========== Wearables ==========
    { id:17,  sku:'V30', name:'سروال بقضيب صلب', nameEn:'Strap-on Pants (Solid)', price:50.000, category:'wearable', catName:'Wearables', catNameEn:'Wearables', emoji:'👖', param:'140×40mm', paramEn:'140×40mm' },
    { id:18,  sku:'V31', name:'سروال بقضيب مجوف', nameEn:'Strap-on Pants (Hollow)', price:50.000, category:'wearable', catName:'Wearables', catNameEn:'Wearables', emoji:'👖', param:'140×40mm', paramEn:'140×40mm' },
    { id:19,  sku:'V38', name:'كم ذكري', nameEn:'Male Sleeve (Vagina Type)', price:30.000, category:'wearable', catName:'Wearables', catNameEn:'Wearables', emoji:'🕳️', param:'220×50mm', paramEn:'220×50mm' },
    { id:20,  sku:'V39', name:'قضيب مجوف للارتداء', nameEn:'Hollow Strap-on (Skin)', price:20.000, category:'wearable', catName:'Wearables', catNameEn:'Wearables', emoji:'🧴', param:'180×40mm', paramEn:'180×40mm' },
    { id:21,  sku:'V51', name:'فراشة للارتداء', nameEn:'Butterfly Wearable Vibrator', price:25.000, category:'wearable', catName:'Wearables', catNameEn:'Wearables', emoji:'🦋', param:'', paramEn:'' },

    // ========== Sleeves & Rings ==========
    { id:22,  sku:'V17', name:'كم مثلث كهربائي', nameEn:'Electric Triangle Sleeve', price:25.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🔺', param:'شحن مغناطيسي', paramEn:'Magnetic Charge' },
    { id:23,  sku:'V19', name:'حلقة اهتزاز', nameEn:'Vibrating Ring', price:25.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'💍', param:'شحن مغناطيسي', paramEn:'Magnetic Charge' },
    { id:24,  sku:'V22', name:'كم سيليكون', nameEn:'Silicone Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🔵', param:'4 قطع', paramEn:'4-Pack' },
    { id:25,  sku:'V23', name:'كم محزز', nameEn:'Textured Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🌀', param:'قطعتان', paramEn:'2-Pack' },
    { id:26,  sku:'V24', name:'كم متين بني', nameEn:'Durable Sleeve (Brown)', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🟤', param:'180×45mm', paramEn:'180×45mm' },
    { id:27,  sku:'V25', name:'كم بلون البشرة/أسود', nameEn:'Skin/Black Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'⚫', param:'270×60mm', paramEn:'270×60mm' },
    { id:28,  sku:'V26', name:'كم أسنان الذئب', nameEn:'Black Wolf-Teeth Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🐺', param:'175×50mm', paramEn:'175×50mm' },
    { id:29,  sku:'V27', name:'كم عادي', nameEn:'Standard Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'⭕', param:'165×35mm', paramEn:'165×35mm' },
    { id:30,  sku:'V28', name:'كم نتوءات', nameEn:'Nubby Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🪸', param:'158×35mm', paramEn:'158×35mm' },
    { id:31,  sku:'V29', name:'كم التنين', nameEn:'Dragon Sleeve', price:20.000, category:'sleeve', catName:'Sleeves & Rings', catNameEn:'Sleeves & Rings', emoji:'🐉', param:'195×38mm', paramEn:'195×38mm' },

    // ========== Pumps ==========
    { id:32,  sku:'V20', name:'مضخة يدوية', nameEn:'Manual Pump', price:25.000, category:'pump', catName:'Pumps', catNameEn:'Pumps', emoji:'💪', param:'', paramEn:'' },
    { id:33,  sku:'V21', name:'مضخة كهربائية', nameEn:'Electric Pump', price:30.000, category:'pump', catName:'Pumps', catNameEn:'Pumps', emoji:'🔋', param:'', paramEn:'' },

    // ========== Dolls & Hips ==========
    { id:34,  sku:'V41', name:'قالب فردي', nameEn:'Single-hole Doll', price:20.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🎎', param:'650g', paramEn:'650g' },
    { id:35,  sku:'V42', name:'قالب مزدوج', nameEn:'Double-hole Doll', price:20.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🎎', param:'520g', paramEn:'520g' },
    { id:36,  sku:'V43', name:'مؤخرة صغيرة', nameEn:'Small Hip', price:30.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🍑', param:'1130g', paramEn:'1130g' },
    { id:37,  sku:'V44', name:'مؤخرة متوسطة', nameEn:'Medium Hip', price:45.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🍑', param:'2300g', paramEn:'2300g' },
    { id:38,  sku:'V45', name:'مؤخرة كبيرة', nameEn:'Large Hip', price:75.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🍑', param:'4800g', paramEn:'4800g' },
    { id:39,  sku:'V46', name:'نصف جسم صغير', nameEn:'Small Torso', price:35.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🧍', param:'1770g', paramEn:'1770g' },
    { id:40,  sku:'V47', name:'نصف جسم متوسط', nameEn:'Medium Torso', price:55.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🧍', param:'3000g', paramEn:'3000g' },
    { id:41,  sku:'V48', name:'نصف جسم كبير', nameEn:'Large Torso', price:75.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🧍', param:'4800g', paramEn:'4800g' },
    { id:42,  sku:'V49', name:'دمية فراشة 61سم', nameEn:'Butterfly Doll 61cm', price:90.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🦋', param:'7000g', paramEn:'7000g' },
    { id:43,  sku:'V66', name:'دمية فراشة اقتصادية', nameEn:'Butterfly Doll Lite', price:55.000, category:'doll', catName:'Dolls & Hips', catNameEn:'Dolls & Hips', emoji:'🦋', param:'2400g', paramEn:'2400g' },

    // ========== Bondage ==========
    { id:44,  sku:'V37', name:'قفص العفة', nameEn:'Chastity Cage', price:30.000, category:'bondage', catName:'Bondage', catNameEn:'Bondage', emoji:'🔒', param:'45mm', paramEn:'45mm' },

    // ========== SM Kit ==========
    { id:45,  sku:'V52', name:'طقم SM', nameEn:'SM Kit', price:25.000, category:'sm', catName:'SM Kit', catNameEn:'SM Kit', emoji:'⛓️', param:'12 قطعة', paramEn:'12-Piece Set' },

    // ========== Machines ==========
    { id:46,  sku:'V50', name:'جهاز تلسكوبي', nameEn:'Telescopic Machine (Remote)', price:65.000, category:'machine', catName:'Machines', catNameEn:'Machines', emoji:'🔫', param:'تحكم عن بعد', paramEn:'Remote & Rechargeable' },
    { id:47,  sku:'V53', name:'جهاز مع 3 قضبان', nameEn:'Machine (+3 Free Dildos)', price:80.000, category:'machine', catName:'Machines', catNameEn:'Machines', emoji:'🔫', param:'+3 هدايا', paramEn:'+3 Free Dildos' }
];

// Export for Node.js (ignored in browser)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PRODUCTS;
}
